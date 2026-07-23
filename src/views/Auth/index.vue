<template>
  <custom-header @create-account="handleAccountCreate" @login="handleLogin" />
  <contact />
  <div class="flex justify-center py-10 bg-app-soft">
    <p class="font-medium text-center text-gray-800">Feedbacker ©️2024</p>
  </div>
</template>

<script setup lang="ts">
  import useModal from "../../hooks/useModal";
  import { onMounted } from "vue";
  import { useRouter } from "vue-router";
  import CustomHeader from "./CustomHeader.vue";
  import router from "../../router";
  import { cleanCurrentUser } from "../../store/user";

  defineOptions({ name: "Auth" });

  const modal = useModal();

  function handleLogin() {
    modal.open({ component: "ModalLogin" });
  }

  function handleAccountCreate() {
    modal.open({ component: "ModalCreateAccount" });
  }

  function isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp < Date.now() / 1000;
    } catch {
      return true;
    }
  }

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
