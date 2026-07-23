<template>
  <router-link :to="to" class="sidebar-link" :class="{ active: isActive }">
    <i :class="icon" />
    <span class="tooltip">{{ label }}</span>
  </router-link>
</template>

<script setup lang="ts">
  import { computed } from "vue";
  import { useRoute } from "vue-router";

  defineOptions({ name: "SidebarLink" });

  const props = defineProps<{
    to: string;
    icon: string;
    label: string;
  }>();

  const route = useRoute();
  const isActive = computed(() => route.path === props.to);
</script>

<style scoped>
  .sidebar-link {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    color: rgba(255, 255, 255, 0.5);
    text-decoration: none;
    transition: all 0.2s ease;
    font-size: 1.1rem;
  }

  .sidebar-link:hover {
    color: white;
    background: rgba(255, 255, 255, 0.08);
    padding-bottom: 0.4rem;
  }

  .sidebar-link.active {
    color: white;
    background: rgba(255, 255, 255, 0.12);
  }

  .tooltip {
    position: absolute;
    left: calc(100% + 14px);
    top: 50%;
    transform: translateY(-50%);
    padding: 6px 12px;
    border-radius: 8px;
    background: #2a1a1a;
    color: white;
    font-size: 0.8rem;
    font-weight: 500;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.15s ease;
    z-index: 100;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  .sidebar-link:hover .tooltip {
    opacity: 1;
  }

  @media screen and (max-width: 768px) {
    .sidebar-link {
      flex: 1;
      flex-direction: column;
      width: auto;
      height: auto;
      padding-top: 6px;
      gap: 2px;
      border-radius: 0;
      background: none !important;
      position: relative;
      z-index: 1;
    }

    .sidebar-link.active {
      background: none !important;
    }

    .sidebar-link i {
      font-size: 1.1rem;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .tooltip {
      position: static;
      display: block;
      opacity: 1;
      background: none;
      color: rgba(255, 255, 255, 0.5);
      font-size: 0.6rem;
      font-weight: 400;
      padding: 0;
      margin-top: 0;
      box-shadow: none;
      white-space: nowrap;
      pointer-events: auto;
      transform: none;
      left: auto;
      top: auto;
      text-align: center;
    }

    .sidebar-link.active .tooltip {
      color: white;
    }
  }
</style>
