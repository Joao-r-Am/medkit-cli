<template>
  <span :class="badgeClass" class="p-2 text-xs font-black text-white uppercase rounded-full">
    {{ label }}
  </span>
</template>
<script setup lang="ts">
import { computed } from "vue";

defineOptions({
  name: "Badge",
});

const props = defineProps<{
  type: string;
}>();

const label = computed(() => {
  if (props.type === "ISSUE") {
    return "problema";
  }

  if (props.type === "IDEA") {
    return "ideia";
  }

  return "outros";
});

const badgeClass = computed(() => {
  if (props.type === "ISSUE") {
    return "bg-app-brown";
  }

  if (props.type === "IDEA") {
    return "bg-app-warm";
  }

    return "bg-app-muted";
});
</script>
