<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <h1 class="text-2xl font-black text-gray-800">Home</h1>
      <p class="text-gray-500">Bem-vindo, {{ user_data?.name }}</p>
    </div>
    <div class="dashboard-cards">
      <router-link to="/appointments">
        <div class="card">
          <i class="fa-solid fa-book-medical text-3xl text-app-green" />
          <div class="card-info">
            <span class="card-value">{{
              appointments?.length > 0 ? appointments.length : 0
            }}</span>
            <span class="card-label">Agendamentos</span>
          </div>
        </div>
      </router-link>
      <router-link to="/appointments">
        <div class="card">
          <i class="fa-solid fa-calendar-check text-3xl text-app-green"></i>
          <div class="card-info">
            <span class="card-value">{{
              appointments.length > 0
                ? appointments[0].name
                : "Nenhum agendamento cadastrado"
            }}</span>
            <small>{{
              appointments.length > 0
                ? (appointments[0].phone ?? appointments[0].email)
                : ""
            }}</small>
            <span class="card-label">Último Agendamento</span>
          </div>
        </div>
      </router-link>
    </div>
    <div class="dashboard-cards">
      <router-link to="/patients">
        <div class="card">
          <i class="fa-solid fa-person-circle-plus text-3xl text-app-green" />
          <div class="card-info">
            <span class="card-value">{{ patients.length }}</span>
            <span class="card-label">Pacientes Cadastrados</span>
          </div>
        </div>
      </router-link>
      <router-link to="/patients">
        <div class="card">
          <i class="fa-regular fa-face-smile text-3xl text-app-green"></i>
          <div class="card-info">
            <span class="card-value">{{
              patients.length > 0
                ? patients[0].name
                : "Nenhum paciente cadastrado"
            }}</span>
            <small>{{
              patients.length > 0
                ? (patients[0].phone ?? patients[0].email)
                : ""
            }}</small>
            <span class="card-label">Cliente mais recente</span>
          </div>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref } from "vue";
  import useStore from "../../hooks/useStore";
  import { IAppointment } from "../../interfaces/appointment.interface";
  import { IPatient } from "../../interfaces/patient.interface";
  import services from "../../services";
  import toasty from "../../utils/toast";

  defineOptions({ name: "Home" });

  const store = useStore("User");
  const patients = ref<IPatient[]>([]);
  const appointments = ref<IAppointment[]>([]);

  const loadData = async () => {
    try {
      const [pData, aData] = await Promise.all([
        services.patients.getAll(),
        services.appointments.getAll(),
      ]);
      patients.value = pData;
      appointments.value = aData;
    } catch (error) {
      toasty.errorToasty(
        {
          msg: "",
          title: "Erro ao caregar dados",
        },
        error,
      );
    }
  };

  const user_data = computed(
    () => JSON.parse(localStorage.getItem("user")) || "Usuário",
  );
  const apiKey = computed(() => store || "");
  const feedbackCount = computed(() => store.currentUser.feedbackCount ?? 0);

  onMounted(async () => {
    loadData();
  });
</script>

<style scoped>
  .dashboard {
    padding: 40px;
    text-align: left;
  }

  .dashboard-header {
    margin-bottom: 32px;
  }

  .dashboard-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 24px;
  }

  .card {
    background: white;
    min-height: 13.9vh;
    margin: 0.3rem;
    border-radius: 16px;
    padding: 24px;
    display: flex;
    align-items: center;
    gap: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  }

  .card-info {
    display: flex;
    flex-direction: column;
  }

  .card-value {
    font-size: 1.5rem;
    font-weight: 800;
    color: #2d3748;
  }

  .card-label {
    font-size: 0.875rem;
    color: #718096;
  }
</style>
