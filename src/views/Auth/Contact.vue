<template>
  <section class="flex justify-center w-full px-6 lg:px-16 pb-16">
    <div
      class="w-full max-w-6xl px-8 py-16 text-center rounded-xl bg-app-dark"
    >
      <h2 class="text-3xl font-black text-white text-[clamp(1.5rem,2.5vw,2.25rem)]">
        Pronto para organizar sua clínica?
      </h2>
      <p class="mt-3 text-app-soft opacity-90">
        Comece hoje mesmo e tenha pacientes, agenda e faturamento em um só
        lugar.
      </p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
        <router-link
          id="footer-create-account-button"
          to="/login"
          class="px-8 py-3 font-bold rounded-lg bg-app-green text-white hover:bg-app-brown focus:outline-none transition-all duration-150"
        >
          Criar conta grátis
        </router-link>
        <a
          href="mailto:contato@medkit.com.br"
          class="px-8 py-3 font-bold rounded-lg bg-white text-app-green border border-app-border hover:border-app-green focus:outline-none transition-all duration-150"
        >
          Falar com a gente
        </a>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
  defineOptions({
    name: "Contact",
  });
</script>