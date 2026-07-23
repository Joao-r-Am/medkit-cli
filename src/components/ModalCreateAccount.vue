<template>
  <div class="flex justify-between" id="modal-create-account">
    <h1 class="text-xl font-black text-gray-800">Crie uma conta</h1>

    <button class="text-xl text-gray-600" @click="() => modal.close()">
      &times;
    </button>
  </div>

  <div class="mt-4">
    <form @submit.prevent="handleSubmit">
      <!-- name -->
      <label for="" class="block">
        <span class="text-sm font-medium text-gray-800">Nome</span>
        <input
          type="text"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded"
          :class="{ 'border-app-brown': !!state.name.errorMessage }"
          placeholder="Maria"
          v-model="state.name.value"
        />
        <span
          class="block text-xs font-medium text-app-brown"
          v-if="!!state.name.errorMessage"
        >
          {{ state.name.errorMessage }}
        </span>
      </label>
      <!-- lastname -->
      <label for="" class="block pt-3">
        <span class="text-sm font-medium text-gray-800">Sobrenome</span>
        <input
          type="text"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded"
          :class="{ 'border-app-brown': !!state.lastname.errorMessage }"
          placeholder="Silva"
          v-model="state.lastname.value"
        />
        <span
          class="block text-xs font-medium text-app-brown"
          v-if="!!state.lastname.errorMessage"
        >
          {{ state.lastname.errorMessage }}
        </span>
      </label>
      <!-- username -->
      <label for="" class="block pt-3">
        <span class="text-sm font-medium text-gray-800">Username</span>
        <input
          type="text"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded"
          :class="{ 'border-app-brown': !!state.username.errorMessage }"
          placeholder="maria.silva"
          v-model="state.username.value"
        />
        <span
          class="block text-xs font-medium text-app-brown"
          v-if="!!state.username.errorMessage"
        >
          {{ state.username.errorMessage }}
        </span>
      </label>
      <!-- email -->
      <label for="" class="block pt-3">
        <span class="text-sm font-medium text-gray-800">E-mail</span>
        <input
          type="email"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded"
          :class="{ 'border-app-brown': !!state.email.errorMessage }"
          placeholder="maria.silva@gmail.com"
          v-model="state.email.value"
        />
        <span
          class="block text-xs font-medium text-app-brown"
          v-if="!!state.email.errorMessage"
        >
          {{ state.email.errorMessage }}
        </span>
      </label>
      <!-- password -->
      <label for="" class="block pt-3">
        <span class="text-sm font-medium text-gray-800">Senha</span>
        <input
          type="password"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded"
          :class="{ 'border-app-brown': !!state.password.errorMessage }"
          placeholder="*********"
          v-model="state.password.value"
        />
        <span
          class="block text-xs font-medium text-app-brown"
          v-if="!!state.password.errorMessage"
        >
          {{ state.password.errorMessage }}
        </span>
      </label>
      <!-- phone -->
      <label for="" class="block pt-3">
        <span class="text-sm font-medium text-gray-800">Telefone</span>
        <input
          type="text"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded"
          :class="{ 'border-app-brown': !!state.phone.errorMessage }"
          placeholder="(11) 99999-9999"
          mask="(00)00000-0000"
          v-model="state.phone.value"
        />
        <span
          class="block text-xs font-medium text-app-brown"
          v-if="!!state.phone.errorMessage"
        >
          {{ state.phone.errorMessage }}
        </span>
      </label>
      <!-- cnpjf -->
      <label for="" class="block pt-3">
        <span class="text-sm font-medium text-gray-800">CPF/CNPJ</span>
        <input
          type="text"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded"
          :class="{ 'border-app-brown': !!state.cnpjf.errorMessage }"
          mask="000.000.000-00"
          placeholder="000.000.000-00"
          v-model="state.cnpjf.value"
        />
        <span
          class="block text-xs font-medium text-app-brown"
          v-if="!!state.cnpjf.errorMessage"
        >
          {{ state.cnpjf.errorMessage }}
        </span>
      </label>
      <!-- especialty_area -->
      <label for="" class="block pt-3">
        <span class="text-sm font-medium text-gray-800"
          >Área de especialidade</span
        >
        <Select
          v-model="state.especialty_area.value"
          :options="specialtyAreas"
          optionLabel="name"
          placeholder="Psicólogo"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded"
        >
          <template #value="slotProps">
            <div>
              <div>
                {{ slotProps?.value?.name }}
              </div>
            </div>
          </template>
        </Select>
        <span
          class="block text-xs font-medium text-app-brown"
          v-if="!!state.especialty_area.errorMessage"
        >
          {{ state.especialty_area.errorMessage }}
        </span>
      </label>
      <!-- access_type -->
      <label for="" class="block pt-3">
        <span class="text-sm font-medium text-gray-800">Tipo de acesso</span>
        <Select
          v-model="state.access_type.value"
          :options="accessTypes"
          optionLabel="name"
          placeholder="Psicólogo"
          class="block w-full px-3 py-2 mt-0.5 text-sm !bg-gray-100 border-2 border-transparent rounded"
          :pt="{
            label: { class: '!bg-transparent' },
          }"
        >
          <template #value="slotProps">
            <div>
              <div>
                {{ slotProps?.value?.name }}
              </div>
            </div>
          </template>
        </Select>
        <span
          class="block text-xs font-medium text-app-brown"
          v-if="!!state.access_type.errorMessage"
        >
          {{ state.access_type.errorMessage }}
        </span>
      </label>

      <button
        :disabled="state.isLoading"
        type="submit"
        :class="{ 'opacity-50': state.isLoading }"
        class="px-6 py-2 mt-4 text-sm font-bold text-white rounded-full bg-app-green focus:outline-none transition-all duration-150"
      >
        <icon v-if="state.isLoading" name="loading" class="animate-spin" />
        <span v-else>Entrar</span>
      </button>
    </form>
  </div>
</template>
<script setup lang="ts">
  import useModal from "../hooks/useModal";
  import { useField } from "vee-validate";
  import { reactive, computed } from "vue";
  import {
    validateEmpty,
    validateEmptyAndLength3,
    validateEmptyAndEmail,
  } from "../utils/validators";
  import services from "../services";
  import { useRouter } from "vue-router";
  import { useToast } from "vue-toastification";
  import Icon from "./Icon.vue";
  import Select from "primevue/select";
  import {
    EspecialtyAreaList as specialtyAreas,
    AccessTypeList as accessTypes,
  } from "../interfaces/users.inteface";

  defineOptions({
    name: "ModalCreateAccount",
  });
  const router = useRouter();
  const modal = useModal();
  const toast = useToast();

  const { value: emailValue, errorMessage: emailErrorMessage } =
    useField<string>("email", validateEmptyAndEmail);

  const { value: passwordValue, errorMessage: passwordErrorMessage } =
    useField<string>("password", validateEmptyAndLength3);

  const { value: nameValue, errorMessage: nameErrorMessage } = useField<string>(
    "name",
    validateEmptyAndLength3,
  );

  const { value: lastnameValue, errorMessage: lastnameErrorMessage } =
    useField<string>("lastname", validateEmptyAndLength3);

  const { value: usernameValue, errorMessage: usernameErrorMessage } =
    useField<string>("username", validateEmptyAndLength3);

  const { value: phoneValue, errorMessage: phoneErrorMessage } =
    useField<string>("phone", validateEmpty);

  const { value: cnpjfValue, errorMessage: cnpjfErrorMessage } =
    useField<string>("cnpjf", validateEmpty);

  const {
    value: especialtyAreaValue,
    errorMessage: especialtyAreaErrorMessage,
  } = useField<string>("especialty_area", validateEmptyAndLength3);

  const { value: accessTypeValue, errorMessage: accessTypeErrorMessage } =
    useField<string>("access_type", validateEmpty);

  const state = reactive({
    hasErrors: false,
    isLoading: false,
    name: {
      value: nameValue,
      errorMessage: nameErrorMessage,
    },
    lastname: {
      value: lastnameValue,
      errorMessage: lastnameErrorMessage,
    },
    username: {
      value: usernameValue,
      errorMessage: usernameErrorMessage,
    },
    email: {
      value: emailValue,
      errorMessage: emailErrorMessage,
    },
    password: {
      value: passwordValue,
      errorMessage: passwordErrorMessage,
    },
    phone: {
      value: phoneValue,
      errorMessage: phoneErrorMessage,
    },
    cnpjf: {
      value: cnpjfValue,
      errorMessage: cnpjfErrorMessage,
    },
    especialty_area: {
      value: especialtyAreaValue.value,
      errorMessage: especialtyAreaErrorMessage,
    },
    access_type: {
      value: accessTypeValue.value,
      errorMessage: accessTypeErrorMessage,
    },
  });

  async function login({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) {
    const { data, error } = await services.auth.login({
      email,
      password,
    });

    if (!error) {
      window.localStorage.setItem("token", data.data.token);
      router.push({ name: "Patients" });
      modal.close();
    }
    state.isLoading = false;
  }

  async function handleSubmit() {
    try {
      toast.clear();
      state.isLoading = true;
      const { error } = await services.auth.register({
        name: state.name.value,
        lastname: state.lastname.value,
        especialty_area: state.especialty_area.value.value,
        username: state.username.value,
        email: state.email.value,
        access_type: Number(state.access_type.value),
        password: state.password.value,
        phone: state.phone.value,
        cnpjf: state.cnpjf.value,
      });

      if (!error) {
        await login({
          email: state.email.value,
          password: state.password.value,
        });
        return;
      }

      if (error.status === 400) {
        toast.error("Ocorreu um erro ao criar a conta");
      }

      state.isLoading = false;
    } catch (err) {
      state.isLoading = false;
      state.hasErrors = !!err;
      toast.error("Ocorreu um erro ao criar a conta");
    }
  }
</script>
<style></style>
