<template>
  <footer class="w-full bg-app-dark">
    <div
      class="flex flex-col sm:flex-row items-center justify-between gap-6 max-w-6xl mx-auto px-6 lg:px-16 py-10"
    >
      <div class="flex flex-col items-center sm:items-start">
        <div class="flex items-center gap-2">
          <img
            src="../../assets/images/logo-small.png"
            alt="MedKit"
            class="w-7 h-auto opacity-90"
          />
          <span class="text-lg font-black text-app-soft">MedKit</span>
        </div>
        <p class="mt-1 text-sm text-app-muted">
          Gestão para clínicas e profissionais da saúde
        </p>
        <p class="mt-2 text-xs text-app-muted opacity-80">
          &copy; 2026 MedKit. Todos os direitos reservados.
        </p>
      </div>

      <div class="flex flex-col items-center sm:items-end gap-3">
        <span class="text-xs font-semibold tracking-wide uppercase text-app-muted">
          Siga a gente
        </span>
        <div class="flex items-center gap-3">
          <a
            v-for="social in socials"
            :key="social.name"
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="social.name"
            class="flex items-center justify-center w-10 h-10 text-app-soft bg-white/5 rounded-lg border border-white/10 transition-colors duration-150 hover:bg-app-green hover:border-app-green"
          >
            <i :class="social.icon"></i>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
<script setup lang="ts">
  defineOptions({
    name: "AuthFooter",
  });

  const socials = [
    { name: "Instagram", icon: "fa-brands fa-instagram", href: "#" },
    { name: "Facebook", icon: "fa-brands fa-facebook-f", href: "#" },
    { name: "WhatsApp", icon: "fa-brands fa-whatsapp", href: "#" },
    { name: "LinkedIn", icon: "fa-brands fa-linkedin-in", href: "#" },
    { name: "YouTube", icon: "fa-brands fa-youtube", href: "#" },
  ];
</script>