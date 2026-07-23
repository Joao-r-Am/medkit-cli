<template>
  <div class="px-4 sm:px-6 md:px-12 lg:px-24 py-4">
    <div
      class="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
    >
      <div class="text-left">
        <h1 class="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
          Pacientes
        </h1>
        <p class="mt-1 text-sm text-gray-500">
          Gerencie os pacientes cadastrados no sistema
        </p>
      </div>
      <Button @click="createUser()">
        <i class="fa-solid fa-plus mr-2"></i>Criar Paciente
      </Button>
    </div>
    <Table
      :data="state.patients"
      :columns="patientColumns"
      :totalRecords="state.length"
      :loading="state.isLoading"
      :first="1"
      :rows="20"
      @page="handlePageChange"
    >
      <template #cell="{ column, data }">
        <span
          v-if="column.field === 'birthDate' || column.field === 'createdAt'"
        >
          {{ formatDate(data[column.field]) }}
        </span>
        <span v-else-if="column.field === 'observations' && data[column.field]">
          {{
            data[column.field].length > 40
              ? data[column.field].slice(0, 40) + "..."
              : data[column.field]
          }}
        </span>
        <span v-else>{{ data[column.field] }}</span>
      </template>

      <template #actions="{ data }">
        <Button text @click="viewPatient(data)">
          <i class="fa-solid fa-eye"></i>
        </Button>
        <Button text severity="danger" @click="deletePatient(data)"
          ><i class="fa-solid fa-trash"></i
        ></Button>
      </template>
    </Table>
  </div>
</template>

<script setup lang="ts">
  import Table from "../../components/Table.vue";
  import services from "../../services";
  import { onMounted, reactive } from "vue";
  import useModal from "../../hooks/useModal";
  import { useDialog } from "primevue/usedialog";
  import DeleteConfirm from "../../components/dialogs/DeleteConfirm.vue";
  import toasty from "../../utils/toast";

  const state = reactive({} as any);
  const modal = useModal();
  const dialog = useDialog();
  const toast = toasty;

  const patientColumns = [
    { field: "name", header: "Nome", style: "width: 20%" },
    { field: "email", header: "Email", style: "width: 20%" },
    { field: "document", header: "CPF/CNPJ", style: "width: 15%" },
    { field: "phone", header: "Phone", style: "width: 15%" },
    { field: "birthDate", header: "Nascimento", style: "width: 10%" },
  ];

  function formatDate(value: string) {
    if (!value) return "-";
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(value));
  }

  function handleErrors(err: unknown) {
    state.isLoading = false;
    state.hasError = !!err;
  }

  async function fetchPatients() {
    try {
      state.isLoading = true;
      const data = await services.patients.getAll({
        limit: 20,
        offset: 0,
      });
      state.patients = data;
      state.pagination = data.pagination;
      state.isLoading = false;
    } catch (err) {
      handleErrors(err);
    }
  }

  function handlePageChange(event: { first: number; rows: number }) {
    state.pagination.offset = event.first;
    state.pagination.limit = event.rows;
    fetchPatients();
  }

  function createUser() {
    modal.open({
      component: "ModalUserEdit",
      props: { title: "Cadastro de Clientes" },
    });
  }

  function viewPatient(data: any) {
    modal.open({
      component: "ModalUserEdit",
      props: { patient_id: data.id, title: "Editar Paciente" },
    });
  }

  function deletePatient(data: any) {
    const dialogRef = dialog.open(DeleteConfirm, {
      props: {
        header: "Excluir Paciente",
        modal: true,
        closable: false,
        style: { width: "26rem" },
      },
      emits: {
        patient: data,
        onCancel: () => dialogRef.close(),
        onConfirm: async (patient_id?: string) => {
          try {
            await services.patients.destroy(patient_id!);
            toast.successToasty({
              title: "Paciente excluído com sucesso!",
              msg: "Sucesso",
            });
            dialogRef.close();
            await fetchPatients();
          } catch (err) {
            toast.errorToasty(
              { title: "Erro ao excluir paciente", msg: "Erro" },
              err,
            );
          }
        },
      },
    });
  }

  onMounted(async () => {
    await fetchPatients();
  });
</script>

<style scoped>
  .p-5 {
    max-width: 1280px;
    margin: 0 auto;
    padding: 1.5rem 2rem;
  }

  @media (max-width: 768px) {
    .p-5 {
      padding: 1rem;
    }
  }
</style>
