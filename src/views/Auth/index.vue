<template>
  <div class="min-h-screen bg-app-soft">
    <custom-header />
    <hero-login />
    <features />
    <contact />
    <auth-footer />
  </div>
</template>

<script setup lang="ts">
  import { onMounted } from "vue";
  import CustomHeader from "./CustomHeader.vue";
  import HeroLogin from "./HeroLogin.vue";
  import Features from "./Features.vue";
  import Contact from "./Contact.vue";
  import AuthFooter from "./AuthFooter.vue";
  import router from "../../router";
  import { cleanCurrentUser } from "../../store/user";

  defineOptions({ name: "Auth" });

  /** Verifica se o token do usuário já expirou. */
  function isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp < Date.now() / 1000;
    } catch {
      return true;
    }
  }

  // Usuário já autenticado não deve ver a página de apresentação.
  onMounted(() => {
    const token = window.localStorage.getItem("token");
    if (token) {
      if (isTokenExpired(token)) {
        window.localStorage.removeItem("token");
        window.localStorage.removeItem("user");
        cleanCurrentUser();
        return;
      }
      router.push({ name: "Home" });
    }
  });
</script>