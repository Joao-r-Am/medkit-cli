<template>
  <div class="flex flex-col gap-4">
    <p>
      Esta ação não pode ser desfeita. O paciente
      <strong>{{ patient?.name }}</strong> e todos os seus dados serão
      removidos permanentemente.
    </p>
    <div class="flex justify-end gap-2">
      <Button severity="secondary" @click="onCancel?.()">Cancelar</Button>
      <Button severity="danger" @click="onConfirm?.(patient?.id)">Excluir</Button>
    </div>
  </div>
</template>

<script lang="ts" setup>
  const props = defineProps<{
    patient?: { id: string; name: string };
    onCancel?: () => void;
    onConfirm?: (id?: string) => void;
  }>();
</script>
