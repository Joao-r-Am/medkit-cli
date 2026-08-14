<template>
  <div class="flex flex-col w-full">
    <!-- HEADER -->
    <div
      class="flex items-center justify-between pb-4 border-b border-gray-200"
    >
      <h2 class="text-lg font-bold text-gray-800">{{ props.title }}</h2>
      <button
        class="text-xl text-gray-600 hover:text-gray-800 transition-colors"
        @click="modal.close()"
      >
        &times;
      </button>
    </div>

    <!-- BODY -->
    <div v-if="state.isLoadingData" class="flex justify-center py-8">
      <i class="fa-solid fa-spinner fa-spin text-2xl text-gray-400"></i>
    </div>
    <div v-else class="overflow-y-auto py-4 space-y-4">
      <div class="space-y-1">
        <Label for="name">Nome</Label>
        <InputText
          id="name"
          v-model="state.name.value"
          placeholder="Nome completo"
          class="w-full"
        />
        <small
          v-if="state.name.errorMessage"
          class="text-app-brown block text-xs font-medium"
        >
          {{ state.name.errorMessage }}
        </small>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-1">
          <Label for="document">Documento</Label>
          <InputText
            id="document"
            v-model="state.document.value"
            @input="onDocumentInput"
            placeholder="CPF ou CNPJ"
            class="w-full"
          />
          <small
            v-if="state.document.errorMessage"
            class="text-app-brown block text-xs font-medium"
          >
            {{ state.document.errorMessage }}
          </small>
        </div>
        <div class="space-y-1">
          <Label for="birth_date">Data de Nascimento</Label>
          <DatePicker
            id="birth_date"
            v-model="state.birth_date.value"
            dateFormat="dd/mm/yy"
            class="w-full"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-1">
          <Label for="phone">Telefone</Label>
          <InputText
            id="phone"
            v-model="state.phone.value"
            placeholder="(11) 99999-9999"
            class="w-full"
          />
        </div>
        <div class="space-y-1">
          <Label for="email">E-mail</Label>
          <InputText
            id="email"
            v-model="state.email.value"
            placeholder="paciente@exemplo.com"
            class="w-full"
          />
          <small
            v-if="state.email.errorMessage"
            class="text-app-brown block text-xs font-medium"
          >
            {{ state.email.errorMessage }}
          </small>
        </div>
      </div>

      <div class="space-y-1">
        <Label for="observations">Observações</Label>
        <Textarea
          id="observations"
          v-model="state.observations.value"
          rows="3"
          placeholder="Observações relevantes..."
          class="w-full"
        />
      </div>
    </div>

    <!-- FOOTER -->
    <div
      class="flex items-center justify-end gap-2 pt-4 border-t border-gray-200"
    >
      <Button severity="secondary" @click="modal.close()">Cancelar</Button>
      <Button @click="handleSubmit" :loading="state.isLoading">Salvar</Button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useField } from "vee-validate";
  import { reactive, onMounted } from "vue";
  import useModal from "../hooks/useModal";
  import {
    validateEmpty,
    validateEmptyAndLength3,
    validateEmptyAndEmail,
    validateDocument,
    formatDocument,
    stripDocumentFormatting,
  } from "../utils/validators";
  import services from "../services";
  import toasty from "../utils/toast";

  defineOptions({ name: "ModalUserEdit" });

  const modal = useModal();
  const toast = toasty;
  const props = defineProps<{ title: string; patient_id?: string }>();

  const { value: nameValue, errorMessage: nameError } = useField<string>(
    "name",
    validateEmptyAndLength3,
  );
  const { value: documentValue, errorMessage: documentError } =
    useField<string>("document", [validateEmpty, validateDocument]);
  const { value: birthDateValue, errorMessage: birthDateError } = useField<
    Date | undefined
  >("birth_date");
  const { value: phoneValue, errorMessage: phoneError } =
    useField<string>("phone");
  const { value: emailValue, errorMessage: emailError } = useField<string>(
    "email",
    validateEmptyAndEmail,
  );
  const { value: observationsValue, errorMessage: observationsError } =
    useField<string>("observations");

  const state = reactive({
    isLoading: false,
    isLoadingData: false,
    name: { value: nameValue, errorMessage: nameError },
    document: { value: documentValue, errorMessage: documentError },
    birth_date: { value: birthDateValue, errorMessage: birthDateError },
    phone: { value: phoneValue, errorMessage: phoneError },
    email: { value: emailValue, errorMessage: emailError },
    observations: { value: observationsValue, errorMessage: observationsError },
  });

  onMounted(async () => {
    if (!props.patient_id) return;

    state.isLoadingData = true;

    try {
      const { data, error } = await services.patients.getById(props.patient_id);

      if (error) {
        toast.errorToasty(
          { title: "Erro ao carregar paciente", msg: "Erro" },
          error,
        );
        return;
      }

      state.name.value = data.name;
      state.document.value = formatDocument(data.document);
      state.phone.value = data.phone ?? "";
      state.email.value = data.email ?? "";
      state.observations.value = data.observations ?? "";

      const rawDate = data.birth_date ?? data.birthDate;
      if (rawDate) {
        state.birth_date.value = new Date(rawDate);
      }
    } catch (err) {
      toast.errorToasty(
        { title: "Erro inesperado ao carregar paciente", msg: "Erro" },
        err,
      );
    } finally {
      state.isLoadingData = false;
    }
  });

  function onDocumentInput() {
    const raw = state.document.value.replace(/\D/g, "");
    const formatted = formatDocument(raw);
    if (formatted !== state.document.value) {
      state.document.value = formatted;
    }
  }

  async function handleSubmit() {
    try {
      toast.removeAll();
      state.isLoading = true;
      const payload: Record<string, unknown> = {
        name: state.name.value,
        document: stripDocumentFormatting(state.document.value),
        phone: state.phone.value || undefined,
        email: state.email.value || undefined,
        observations: state.observations.value || undefined,
      };

      if (state.birth_date.value) {
        payload.birth_date = (state.birth_date.value as Date).toISOString();
      }

      const { error } = props.patient_id
        ? await services.patients.update(props.patient_id, payload)
        : await services.patients.create(payload);

      if (!error) {
        toast.successToasty({
          title: `${
            props.patient_id
              ? "Paciente atualizado com sucesso!"
              : "Paciente cadastrado com sucesso!"
          }`,
          msg: "Sucesso",
        });

        modal.close();
        return;
      }

      toast.errorToasty(
        {
          title: "Erro ao salvar paciente",
          msg: "Erro",
        },
        error,
      );
    } catch (error) {
      toast.errorToasty(
        {
          title: "Erro inesperado ao salvar paciente",
          msg: "Erro",
        },
        error,
      );
    } finally {
      state.isLoading = false;
    }
  }
</script>
