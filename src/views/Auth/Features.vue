<template>
  <div>
    <section class="relative max-w-6xl mx-auto px-6 lg:px-16 py-16">
      <div class="text-sm font-bold tracking-wide uppercase text-app-muted">
        Pacientes
      </div>
      <h2 class="mt-3 font-black text-app-dark text-[clamp(1.5rem,2.5vw,2.25rem)]">
        Tudo sobre quem você atende
      </h2>
      <p class="mt-2 text-app-muted max-w-xl">
        Do cadastro ao histórico clínico, em um só lugar.
      </p>

      <div class="grid gap-4 mt-10 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in patientFeatures"
          :key="item.title"
          class="flex flex-col gap-3 p-6 text-left bg-white rounded-xl ring-1 ring-app-border transition-shadow duration-200 hover:shadow-lg"
        >
          <div
            class="flex items-center justify-center w-11 h-11 rounded-lg text-lg"
            :class="item.tone"
          >
            <i :class="item.icon"></i>
          </div>
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-app-dark">{{ item.title }}</h3>
            <span
              v-if="item.dev"
              class="inline-flex items-center px-2 py-0.5 text-[0.65rem] font-semibold rounded-full bg-app-brown/10 text-app-brown"
            >
              Em desenvolvimento
            </span>
          </div>
          <p class="text-sm text-app-muted">{{ item.description }}</p>
        </div>
      </div>
    </section>

    <section
      class="relative max-w-6xl mx-auto px-6 lg:px-16 py-16 rounded-xl bg-app-brown overflow-hidden shadow-[0_24px_70px_rgba(86,44,44,0.25)]"
    >
      <div class="relative">
        <div class="text-sm font-bold tracking-wide uppercase text-app-soft">
          Agendamentos
        </div>
        <h2 class="mt-3 font-black text-white text-[clamp(1.5rem,2.5vw,2.25rem)]">
          Agendamentos conectados ao WhatsApp
        </h2>
        <p class="mt-2 text-app-soft opacity-90 max-w-xl">
          Agendamentos automatizados que conversam com seus pacientes — menos
          erros, mais retornos.
        </p>

        <div class="grid gap-5 mt-10 sm:grid-cols-1 lg:grid-cols-3">
          <div
            v-for="item in highlightCards"
            :key="item.title"
            class="p-7 rounded-xl bg-white text-left transition-transform duration-200 hover:-translate-y-1"
          >
            <i :class="item.icon" class="text-2xl text-app-warm"></i>
            <h3 class="mt-2 font-bold text-app-dark">{{ item.title }}</h3>
            <p class="mt-2 text-sm text-app-muted">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="relative max-w-6xl mx-auto px-6 lg:px-16 py-16">
      <div class="text-sm font-bold tracking-wide uppercase text-app-muted">
        Financeiro
      </div>
      <h2 class="mt-3 font-black text-app-dark text-[clamp(1.5rem,2.5vw,2.25rem)]">
        Faturamento sem complicação
      </h2>
      <p class="mt-2 text-app-muted max-w-xl">
        Controle de cobranças, notas e recebimentos em poucos cliques.
      </p>

      <div class="grid gap-4 mt-10 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in billingFeatures"
          :key="item.title"
          class="flex flex-col gap-3 p-6 text-left bg-white rounded-xl ring-1 ring-app-border transition-shadow duration-200 hover:shadow-lg"
        >
          <div
            class="flex items-center justify-center w-11 h-11 rounded-lg text-lg"
            :class="item.tone"
          >
            <i :class="item.icon"></i>
          </div>
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-app-dark">{{ item.title }}</h3>
            <span
              v-if="item.dev"
              class="inline-flex items-center px-2 py-0.5 text-[0.65rem] font-semibold rounded-full bg-app-brown/10 text-app-brown"
            >
              Em desenvolvimento
            </span>
          </div>
          <p class="text-sm text-app-muted">{{ item.description }}</p>
        </div>
      </div>
    </section>

    <section class="relative max-w-6xl mx-auto px-6 lg:px-16 py-16">
      <div class="text-sm font-bold tracking-wide uppercase text-app-muted">
        Cadastros gerais
      </div>
      <h2 class="mt-3 font-black text-app-dark text-[clamp(1.5rem,2.5vw,2.25rem)]">
        Base padronizada e sempre à mão
      </h2>
      <p class="mt-2 text-app-muted max-w-xl">
        Códigos e tabelas que alimentam toda a operação da clínica.
      </p>

      <div class="grid gap-4 mt-10 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="item in registryFeatures"
          :key="item.title"
          class="flex flex-col gap-3 p-6 text-left bg-white rounded-xl ring-1 ring-app-border transition-shadow duration-200 hover:shadow-lg"
        >
          <div
            class="flex items-center justify-center w-11 h-11 rounded-lg text-lg"
            :class="item.tone"
          >
            <i :class="item.icon"></i>
          </div>
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-app-dark">{{ item.title }}</h3>
            <span
              v-if="item.dev"
              class="inline-flex items-center px-2 py-0.5 text-[0.65rem] font-semibold rounded-full bg-app-brown/10 text-app-brown"
            >
              Em desenvolvimento
            </span>
          </div>
          <p class="text-sm text-app-muted">{{ item.description }}</p>
        </div>
      </div>
    </section>

    <section class="relative max-w-6xl mx-auto px-6 lg:px-16 py-16">
      <div class="text-sm font-bold tracking-wide uppercase text-app-muted">
        Agenda médica
      </div>
      <h2 class="mt-3 font-black text-app-dark text-[clamp(1.5rem,2.5vw,2.25rem)]">
        Uma agenda que se adapta à sua rotina
      </h2>
      <p class="mt-2 text-app-muted max-w-xl">
        Visualize o dia de cada profissional do jeito que fizer sentido para
        você.
      </p>

      <div class="grid gap-4 mt-10 sm:grid-cols-2 lg:grid-cols-2">
        <div
          v-for="item in agendaFeatures"
          :key="item.title"
          class="flex flex-col gap-3 p-6 text-left bg-white rounded-xl ring-1 ring-app-border transition-shadow duration-200 hover:shadow-lg"
        >
          <div
            class="flex items-center justify-center w-11 h-11 rounded-lg text-lg"
            :class="item.tone"
          >
            <i :class="item.icon"></i>
          </div>
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-app-dark">{{ item.title }}</h3>
            <span
              v-if="item.dev"
              class="inline-flex items-center px-2 py-0.5 text-[0.65rem] font-semibold rounded-full bg-app-brown/10 text-app-brown"
            >
              Em desenvolvimento
            </span>
          </div>
          <p class="text-sm text-app-muted">{{ item.description }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
<script setup lang="ts">
  defineOptions({
    name: "Features",
  });

  const patientFeatures = [
    {
      icon: "fa-solid fa-user-check",
      title: "Cadastro de clientes",
      description: "Organize todos os seus clientes e oportunidades em um único local.",
      tone: "bg-app-green/10 text-app-green",
      dev: false,
    },
    {
      icon: "fa-solid fa-user-plus",
      title: "Cadastro automatizado de pacientes",
      description: "Preenchimento rápido e sem retrabalho para acelerar o atendimento.",
      tone: "bg-app-warm/10 text-app-warm",
      dev: true,
    },
    {
      icon: "fa-solid fa-clipboard-list",
      title: "Fichamento de pacientes",
      description: "Prontuários e fichas completas, sempre ao seu alcance.",
      tone: "bg-app-brown/10 text-app-brown",
      dev: false,
    },
    {
      icon: "fa-solid fa-clock-rotate-left",
      title: "Histórico do paciente",
      description: "Todo o percurso clínico registrado e acessível em segundos.",
      tone: "bg-app-muted/10 text-app-muted",
      dev: true,
    },
  ];

  const billingFeatures = [
    {
      icon: "fa-solid fa-file-invoice-dollar",
      title: "Emissão de notas fiscais",
      description: "Integração para emissão de NF-e sem sair do sistema.",
      tone: "bg-app-green/10 text-app-green",
      dev: true,
    },
    {
      icon: "fa-solid fa-chart-pie",
      title: "Relatórios financeiros",
      description: "Visão clara do caixa da clínica com poucos cliques.",
      tone: "bg-app-warm/10 text-app-warm",
      dev: false,
    },
    {
      icon: "fa-solid fa-credit-card",
      title: "Recebimento por Pix, cartão e boleto",
      description: "Diversos meios de pagamento — cartão, Pix, boleto, dinheiro.",
      tone: "bg-app-brown/10 text-app-brown",
      dev: false,
    },
    {
      icon: "fa-solid fa-hospital-user",
      title: "Cadastro de convênios",
      description:
        "Convênios e planos de saúde organizados para facilitar seu dia.",
      tone: "bg-app-muted/10 text-app-muted",
      dev: true,
    },
  ];

  const registryFeatures = [
    {
      icon: "fa-solid fa-heart-pulse",
      title: "Cadastro de CID",
      description: "Classificações de doenças sempre atualizadas e prontas.",
      tone: "bg-app-green/10 text-app-green",
      dev: true,
    },
    {
      icon: "fa-solid fa-pills",
      title: "Cadastro de medicamentos",
      description: "Tabela de medicamentos completa para o dia a dia.",
      tone: "bg-app-warm/10 text-app-warm",
      dev: true,
    },
    {
      icon: "fa-solid fa-syringe",
      title: "Cadastro de procedimentos",
      description: "Procedimentos organizados por valores e especificidades.",
      tone: "bg-app-brown/10 text-app-brown",
      dev: true,
    },
  ];

  const agendaFeatures = [
    {
      icon: "fa-solid fa-calendar",
      title: "Agenda médica em múltiplas visões",
      description: "Navegue por tabela, calendário e modo agenda como preferir.",
      tone: "bg-app-green/10 text-app-green",
      dev: true,
    },
    {
      icon: "fa-solid fa-user-doctor",
      title: "Agendas por profissional",
      description: "Cada médico com sua própria agenda de atendimentos.",
      tone: "bg-app-warm/10 text-app-warm",
      dev: true,
    },
  ];

  /** Cards da seção escura (agendamentos/WhatsApp). */
  const highlightCards = [
    {
      icon: "fa-brands fa-whatsapp",
      title: "WhatsApp integrado",
      description: "Confirmações e lembretes de consultas direto no seu WhatsApp.",
    },
    {
      icon: "fa-solid fa-bullseye",
      title: "Menos erros de marcação",
      description: "Agendamento automatizado reduz falhas, faltas e sobreposições.",
    },
    {
      icon: "fa-solid fa-rotate-left",
      title: "Mais retornos",
      description: "Lembretes inteligentes que trazem seus pacientes de volta.",
    },
  ];
</script>