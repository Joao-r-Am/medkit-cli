<template>
  <div class="flex justify-between" id="modal-login">
    <h1 class="text-xl font-black text-gray-800">Entre na sua conta</h1>

    <button class="text-xl text-gray-600" @click="() => modal.close()">
      &times;
    </button>
  </div>

  <div class="mt-4">
    <form @submit.prevent="handleSubmit">
      <label for="" class="block">
        <span class="text-sm font-medium text-gray-800">E-mail</span>
        <input
          id="email-field"
          type="email"
          class="block w-full px-3 py-2 mt-0.5 text-sm bg-gray-100 border-2 border-transparent rounded"
          :class="{ 'border-app-brown': !!state.email.errorMessage }"
          placeholder="joao.silva@gmail.com"
          v-model="state.email.value"
        />
        <span
          id="email-error"
          class="block text-xs font-medium text-app-brown"
          v-if="!!state.email.errorMessage"
        >
          {{ state.email.errorMessage }}
        </span>
      </label>

      <label for="" class="block pt-3">
        <span class="text-sm font-medium text-gray-800">Senha</span>
        <input
          id="password-field"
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

      <button
        id="submit-button"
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
  import { reactive } from "vue";
  import {
    validateEmptyAndLength3,
    validateEmptyAndEmail,
  } from "../utils/validators";
  import services from "../services";
  import { useToast } from "primevue/usetoast";
  import Icon from "./Icon.vue";
  import router from "../router";

  defineOptions({
    name: "ModalLogin",
  });

  const modal = useModal();
  const toast = useToast();

  const { value: emailValue, errorMessage: emailErrorMessage } =
    useField<string>("email", validateEmptyAndEmail);

  const { value: passwordValue, errorMessage: passwordErrorMessage } =
    useField<string>("password", validateEmptyAndLength3);

  const state = reactive({
    hasErrors: false,
    isLoading: false,
    email: {
      value: emailValue,
      errorMessage: emailErrorMessage,
    },
    password: {
      value: passwordValue,
      errorMessage: passwordErrorMessage,
    },
  });

  async function handleSubmit() {
    try {
      toast.removeAllGroups();
      state.isLoading = true;
      const { data, error } = await services.auth.login({
        email: state.email.value,
        password: state.password.value,
      });

      if (!error) {
        const token = data.data?.token;
        if (!token) {
          console.error("Token not found in response");
          state.isLoading = false;
          toast.add({
            severity: "error",
            summary: "Erro ao fazer login",
            detail: "Resposta inesperada do servidor",
            life: 3000,
          });
          return;
        }
        window.localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(data.data));

        state.isLoading = false;
        await router.push({ name: "Home" });
        toast.add({
          severity: "success",
          summary: "Login efetuado com sucesso!",
          detail: "Bem-vindo(a)!.",
          life: 3000,
        });
        modal.close();
        return;
      }
    } catch (err: any) {
      const status = err.response?.status;
      if (status === 404) {
        toast.add({
          severity: "warn",
          summary: "E-mail não encontrado!",
          detail: "",
          life: 3000,
        });
      } else if (status === 401) {
        toast.add({
          severity: "warn",
          summary: "E-mail ou senha inválidos",
          detail: "",
          life: 3000,
        });
      } else if (status === 400 || status === 500) {
        toast.add({
          severity: "warn",
          summary: "Ocorreu um erro ao fazer login",
          detail: "",
          life: 3000,
        });
        state.hasErrors = true;
      } else {
        toast.add({
          severity: "error",
          summary: "Erro inesperado",
          detail: err.message ?? "Tente novamente mais tarde",
          life: 3000,
        });
      }
    } finally {
      state.isLoading = false;
    }
  }
</script>
