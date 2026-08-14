<template>
  <div class="min-h-screen grid lg:grid-cols-2">
    <aside class="relative flex items-center justify-center overflow-hidden p-10 lg:p-16 bg-app-dark">
      <div class="relative z-10 flex flex-col items-center gap-6">
        <div class="w-48 lg:w-56">
          <img
            class="w-full"
            src="../../assets/images/logo.svg"
            alt="MedKit"
          />
        </div>

        <p class="text-app-soft text-sm tracking-wide opacity-80">
          Gestão para clínicas e profissionais da saúde
        </p>
      </div>

      <!-- Efeitos decorativos sólidos nas cores do sistema (sem gradientes). -->
      <span
        class="absolute top-16 -left-16 w-72 h-72 rounded-full bg-app-green/30 pointer-events-none"
        aria-hidden="true"
      ></span>
      <span
        class="absolute -bottom-20 -right-10 w-80 h-80 rounded-full bg-app-warm/25 pointer-events-none"
        aria-hidden="true"
      ></span>
      <span
        class="absolute top-1/2 -translate-y-1/2 -right-24 w-64 h-64 rounded-full bg-app-soft/10 border-[3rem] border-app-soft/10 pointer-events-none"
        aria-hidden="true"
      ></span>
    </aside>

    <main class="flex items-center justify-center p-6 lg:p-12 bg-app-soft">
      <div
        class="w-full max-w-md rounded-xl bg-white p-8 ring-1 ring-app-border text-left shadow-[0_20px_50px_rgba(42,26,26,0.08)]"
      >
        <div class="flex gap-2 p-1 mb-6 rounded-lg bg-app-soft" role="tablist">
          <button
            id="tab-login"
            type="button"
            role="tab"
            :aria-selected="!isCreating"
            class="flex-1 px-4 py-2 text-sm font-bold rounded-lg transition-colors duration-150 cursor-pointer"
            :class="
              !isCreating
                ? 'bg-white text-app-green shadow-[0_2px_8px_rgba(42,26,26,0.08)]'
                : 'text-app-muted'
            "
            @click="isCreating = false"
          >
            Entrar
          </button>
          <button
            id="tab-create"
            type="button"
            role="tab"
            :aria-selected="isCreating"
            class="flex-1 px-4 py-2 text-sm font-bold rounded-lg transition-colors duration-150 cursor-pointer"
            :class="
              isCreating
                ? 'bg-white text-app-green shadow-[0_2px_8px_rgba(42,26,26,0.08)]'
                : 'text-app-muted'
            "
            @click="isCreating = true"
          >
            Criar conta
          </button>
        </div>

        <!-- Alterna entre os formulários sem trocar de página. -->
        <login-form v-if="!isCreating" />
        <create-account-form v-else />
      </div>
    </main>
  </div>
</template>
<script setup lang="ts">
  import { ref } from "vue";
  import LoginForm from "../../components/LoginForm.vue";
  import CreateAccountForm from "../../components/CreateAccountForm.vue";

  defineOptions({
    name: "Login",
  });

  /** Define se o painel exibe o cadastro (true) ou o login (false). */
  const isCreating = ref(false);
</script>