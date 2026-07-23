<template>
  <component :is="currentIcon" v-bind="props" />
</template>
<script setup lang="ts">
import { computed, type Component } from "vue";
import Loading from "./Loading.vue";
import Copy from "./Copy.vue";
import ChevronDown from "./ChevronDown.vue";

defineOptions({
  name: "Icon",
});

const props = defineProps<{
  name: string;
  size?: string | number;
  color?: string;
}>();

const icons: Record<string, Component> = {
  copy: Copy,
  "chevron-down": ChevronDown,
  loading: Loading,
};

const currentIcon = computed(() => icons[props.name] ?? Loading);
</script>
