<template>
  <div id="create-account-form">
    <h1 class="text-xl font-black text-gray-800">Crie uma conta</h1>
    <p class="mt-1 text-sm text-app-muted">
      Comece a organizar sua clínica hoje.
    </p>

    <form class="mt-6" @submit.prevent="handleSubmit">
      <div class="flex gap-1">
        <label class="block">
          <span class="text-sm font-medium text-gray-800">Nome</span>
          <input
            type="text"
            class="block 1/2 px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded-lg"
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

        <label class="block">
          <span class="text-sm font-medium text-gray-800">Sobrenome</span>
          <input
            type="text"
            class="block 1/2 px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded-lg"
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
      </div>

      <label class="block pt-3">
        <span class="text-sm font-medium text-gray-800">Username</span>
        <input
          type="text"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded-lg"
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

      <label class="block pt-3">
        <span class="text-sm font-medium text-gray-800">E-mail</span>
        <input
          type="email"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded-lg"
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

      <label class="block pt-3">
        <span class="text-sm font-medium text-gray-800">Senha</span>
        <input
          type="password"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded-lg"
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

      <label class="block pt-3">
        <span class="text-sm font-medium text-gray-800">Telefone</span>
        <input
          type="text"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded-lg"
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

      <label class="block pt-3">
        <span class="text-sm font-medium text-gray-800">CPF/CNPJ</span>
        <input
          type="text"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded-lg"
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

      <div class="flex gap-1">
        <label class="block">
          <span class="text-sm font-medium text-gray-800"
            >Área de especialidade</span
          >
          <Select
            v-model="state.especialty_area.value"
            :options="specialtyAreas"
            optionLabel="name"
            placeholder="Psicólogo"
            style="padding: none !important"
            class="block w-full p-0 mt-0.5 text-sm !bg-gray-100 border-2 border-transparent rounded-lg"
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

        <label class="block">
          <span class="text-sm font-medium text-gray-800">Tipo de acesso</span>
          <Select
            v-model="state.access_type.value"
            :options="accessTypes"
            optionLabel="name"
            placeholder="Psicólogo"
            class="block w-full p-0 py-2 mt-0.5 text-sm !bg-gray-100 border-2 border-transparent rounded-lg"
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
      </div>

      <button
        id="create-account-submit"
        :disabled="state.isLoading"
        type="submit"
        :class="{ 'opacity-60': state.isLoading }"
        class="w-full mt-6 px-6 py-3 font-bold text-white rounded-lg bg-app-green focus:outline-none transition-all duration-150 hover:bg-app-dark"
      >
        <icon v-if="state.isLoading" name="loading" class="animate-spin" />
        <span v-else>Criar conta</span>
      </button>
    </form>
  </div>
</template>
<script setup lang="ts">
  import { useField } from "vee-validate";
  import { reactive } from "vue";
  import {
    validateEmpty,
    validateEmptyAndLength3,
    validateEmptyAndEmail,
  } from "../utils/validators";
  import services from "../services";
  import { useRouter } from "vue-router";
  import { useToast } from "primevue/usetoast";
  import Icon from "./Icon.vue";
  import {
    EspecialtyAreaList as specialtyAreas,
    AccessTypeList as accessTypes,
  } from "../interfaces/users.inteface";

  defineOptions({
    name: "CreateAccountForm",
  });
  const router = useRouter();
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

  /** Faz login automático logo após o cadastro. */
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
      toast.add({
        severity: "success",
        summary: "Conta criada!",
        detail: "Bem-vindo(a) ao MedKit!",
        life: 3000,
      });
      router.push({ name: "Patients" });
    }
    state.isLoading = false;
  }

  /** Extrai o valor da opção selecionada do Select (o v-model guarda o objeto). */
  function optionValue(
    v: string | { value: string | number },
  ): string | number {
    return typeof v === "object" && v !== null ? v.value : v;
  }

  /** Cadastra o usuário e, se der certo, entra automaticamente. */
  async function handleSubmit() {
    try {
      toast.removeAllGroups();
      state.isLoading = true;
      const { error } = await services.auth.register({
        name: state.name.value,
        lastname: state.lastname.value,
        especialty_area: String(optionValue(state.especialty_area.value)),
        username: state.username.value,
        email: state.email.value,
        access_type: Number(optionValue(state.access_type.value)),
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
        toast.add({
          severity: "warn",
          summary: "Ocorreu um erro ao criar a conta",
          life: 3000,
        });
      }

      state.isLoading = false;
    } catch (err) {
      state.isLoading = false;
      state.hasErrors = !!err;
      toast.add({
        severity: "error",
        summary: "Ocorreu um erro ao criar a conta",
        life: 3000,
      });
    }
  }
</script>
