<template>
  <section class="w-full px-6 pb-16 lg:px-16">
    <div
      class="max-w-6xl mx-auto overflow-hidden rounded-xl bg-app-dark shadow-[0_24px_80px_rgba(42,26,26,0.1)]"
    >
      <Carousel
        :value="slides"
        :numVisible="1"
        :numScroll="1"
        :circular="true"
        :autoplayInterval="6000"
        :showIndicators="true"
        :showNavigators="false"
        :pt="{
          indicatorList: {
            class: 'flex justify-center gap-2 px-6 pb-6',
          },
          indicatorButton: ({ context }) => ({
            class: [
              'rounded-full transition-all duration-200 cursor-pointer',
              context.highlighted
                ? 'w-6 bg-app-warm'
                : 'w-2 bg-app-soft/30 hover:bg-app-soft/60',
            ],
          }),
        }"
      >
        <template #item="slotProps">
          <div
            class="flex flex-col items-center max-w-2xl mx-auto px-6 py-16 lg:py-20 text-center"
          >
            <span
              class="inline-flex items-center px-4 py-1.5 text-xs font-semibold tracking-wide text-app-soft rounded-lg uppercase bg-white/10 border border-white/15"
            >
              {{ slotProps.data.eyebrow }}
            </span>

            <h2
              class="mt-6 leading-tight font-black text-white text-[clamp(1.75rem,3vw,2.75rem)]"
            >
              {{ slotProps.data.title }}
            </h2>

            <p class="mt-4 text-app-soft text-base leading-relaxed opacity-90">
              {{ slotProps.data.description }}
            </p>

            <ul class="mt-8 space-y-3">
              <li
                v-for="item in slotProps.data.points"
                :key="item"
                class="flex items-center gap-3 text-app-soft"
              >
                <i class="fa-solid fa-circle-check text-app-warm"></i>
                {{ item }}
              </li>
            </ul>
          </div>
        </template>
      </Carousel>
    </div>
  </section>
</template>
<script setup lang="ts">
  import Carousel from "primevue/carousel";

  defineOptions({
    name: "HeroLogin",
  });

  /** Apresentação da MedKit exibida como slides no card principal. */
  const slides = [
    {
      eyebrow: "Para clínicas e profissionais da saúde",
      title: "Sua clínica organizada, do agendamento ao faturamento",
      description:
        "Pacientes, agenda médica, prontuários e financeiro reunidos em uma única plataforma — simples, segura e pensada para quem cuida de gente.",
      points: [
        "Menos erros de agendamento",
        "Mais retorno de pacientes",
        "Faturamento simplificado",
      ],
    },
    {
      eyebrow: "Agendamentos",
      title: "Agendamentos conectados ao WhatsApp",
      description:
        "Confirmações e lembretes de consultas direto no WhatsApp dos seus pacientes, com menos falhas e sobreposições.",
      points: [
        "WhatsApp integrado",
        "Lembretes automáticos",
        "Menos faltas e retrabalho",
      ],
    },
    {
      eyebrow: "Pacientes",
      title: "Tudo sobre quem você atende",
      description:
        "Do cadastro ao histórico clínico, o percurso completo de cada paciente registrado e acessível em segundos.",
      points: [
        "Cadastro automatizado",
        "Fichamento e prontuários",
        "Histórico clínico completo",
      ],
    },
    {
      eyebrow: "Financeiro",
      title: "Faturamento sem complicação",
      description:
        "Cobranças, notas e recebimentos em poucos cliques, com vários meios de pagamento e relatórios claros.",
      points: [
        "Emissão de notas fiscais",
        "Pix, cartão e boleto",
        "Relatórios financeiros",
      ],
    },
  ];
</script>