<template>
  <div
    :style="{
      width: computedWidth,
      height,
    }"
    class="opacity-75 content-loader"
  >
    <span :style="{ animationDuration }" class="content-loader--fx" />
    <slot />
  </div>
</template>
<script setup lang="ts">
import { computed } from "vue";

defineOptions({
  name: "ContentLoader",
});

const props = withDefaults(
  defineProps<{
    maxWidth?: number;
    minWidth?: number;
    animationDuration?: string;
    height?: string;
    width?: string;
  }>(),
  {
    maxWidth: 100,
    minWidth: 80,
    animationDuration: "1.6s",
    height: "1rem", 
    width: "1rem",
  },
);

const computedWidth = computed(() => {
  const val = Math.random() * (Number(props.width) - props.minWidth);
  return props.width ?? `${Math.floor(val + props.minWidth)}%`;
});
</script>
<style lang="postcss" scoped>
@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}

.content-loader {
  position: relative;
  vertical-align: middle;
  overflow: hidden;
  background: #f6f7f8;
}

.content-loader--fx {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  transform: translateX(-100%);
  background-image: linear-gradient(to right, #eee 8%, #ddd 18%, #eee 33%);
  background-position: 0 0;
  background-size: 1000 100;
  animation: shimmer infinite alternate ease-in-out;
}
</style>
