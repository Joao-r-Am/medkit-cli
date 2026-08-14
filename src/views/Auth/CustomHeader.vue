<template>
  <header class="w-full">
    <div class="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6 lg:px-16">
      <div class="flex w-full sm:w-auto items-center justify-center">
        <router-link
          to="/login"
          class="px-6 py-2 font-bold rounded-lg bg-app-green text-white hover:bg-app-dark focus:outline-none transition-all duration-150 cursor-pointer"
        >
          Acessar
        </router-link>
      </div>

      <div class="w-40 lg:w-44">
        <img
          class="w-full"
          src="../../assets/images/logo.svg"
          alt="MedKit"
        />
      </div>
    </div>
  </header>
</template>
<script setup lang="ts">
  defineOptions({
    name: "CustomHeader",
  });
</script>