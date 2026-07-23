<template>
  <Sidebar v-if="route.meta.hasAuth" />
  <Toast />
  <DynamicDialog />
  <div class="app-content" :class="{ 'with-sidebar': route.meta.hasAuth }">
    <nav v-if="route.meta.hasAuth && route.meta.title" class="breadcrumb">
      <template v-for="(item, i) in breadcrumbItems" :key="i">
        <span class="separator">&gt;</span>
        <router-link v-if="item.to" :to="item.to" class="link">{{
          item.label
        }}</router-link>
        <span v-else class="current">{{ item.label }}</span>
      </template>
    </nav>
    <RouterView />
    <modal-factory />
  </div>
</template>

<script setup lang="ts">
  import ModalFactory from "./components/ModalFactory.vue";
  import { computed, watch } from "vue";
  import { RouterView, useRoute } from "vue-router";
  import services from "./services";
  import DynamicDialog from "primevue/dynamicdialog";

  import Toast from "primevue/toast";
  import { setCurrentUser } from "./store/user";
  import router from "./router";
  import Sidebar from "./components/sidebar/Sidebar.vue";

  defineOptions({
    name: "App",
  });

  const route = useRoute();

  const breadcrumbItems = computed(() => {
    const items: { label: string; to?: string }[] = [];
    if (route.path !== "/") {
      items.push({ label: "Home", to: "/" });
    }
    if (route.meta?.title) {
      items.push({ label: route.meta.title as string });
    }
    return items;
  });

  watch(
    () => route.path,
    async () => {
      if (route.meta.hasAuth) {
        const token = window.localStorage.getItem("token");
        if (!token) {
          router.push({ name: "Auth" });
          return;
        }

        // const { data } = await services.users.getMe();
        // setCurrentUser(data);
      }
    },
  );
</script>
<style>
  #app {
    font-family: Avenir, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    color: #2c3e50;
  }

  #nav {
    padding: 30px;
  }

  #nav a {
    font-weight: bold;
    color: #2c3e50;
  }

  #nav a.router-link-exact-active {
    color: #42b983;
  }

  .app-content.with-sidebar {
    padding-left: 88px;
  }

  .breadcrumb {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.75rem 2rem;
    text-align: left;
    font-size: 1.12rem;
  }

  .breadcrumb .separator {
    color: #9ca3af;
    font-weight: 300;
  }

  .breadcrumb .link {
    color: #6b7280;
    text-decoration: none;
    transition: color 0.15s;
  }

  .breadcrumb .link:hover {
    color: #4b5563;
  }

  .breadcrumb .current {
    color: #374151;
    font-weight: 600;
  }

  @media screen and (max-width: 768px) {
    .app-content.with-sidebar {
      padding-left: 0;
      padding-bottom: 60px;
    }
  }
</style>
