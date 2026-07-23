<script lang="ts" setup>
  import { computed } from "vue";
  import { useRouter } from "vue-router";
  import SidebarLink from "./SidebarLink.vue";
  import { cleanCurrentUser } from "../../store/user";
  import useStore from "../../hooks/useStore";

  defineOptions({ name: "Sidebar" });

  const router = useRouter();
  const store = useStore("User");

  const userName = computed(() => store.currentUser.name || "...");

  function handleLogout() {
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("user");
    cleanCurrentUser();
    router.push({ name: "Auth" });
  }
</script>

<template>
  <div class="sidebar">
    <div class="sidebar-header">
      <img src="../../assets/images/logo-small.png" alt="logo" class="logo" />
    </div>

    <nav class="sidebar-nav">
      <SidebarLink to="/" icon="fas fa-home" label="Home" />
      <SidebarLink
        to="/appointments"
        icon="fa-solid fa-book-medical"
        label="Agendamentos"
      />
      <SidebarLink
        to="/patients"
        icon="fa-solid fa-person-circle-plus"
        label="Pacientes"
      />
      <SidebarLink
        to="/credentials"
        icon="fa-solid fa-cog"
        label="Configurações"
      />
    </nav>
    <div class="sidebar-footer">
      <div class="footer-item">
        <button class="footer-btn" @click="handleLogout">
          <i class="fas fa-sign-out-alt" />
        </button>
        <span class="tooltip">Sair ({{ userName }})</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .sidebar {
    position: fixed;
    left: 12px;
    top: 12px;
    bottom: 12px;
    width: 64px;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px 0;
    background: linear-gradient(
      180deg,
      rgba(42, 26, 26, 0.72),
      rgba(55, 35, 35, 0.72)
    );
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 20px;
    box-shadow:
      0 12px 48px rgba(42, 26, 26, 0.2),
      0 4px 12px rgba(42, 26, 26, 0.1);
    z-index: 50;
    transition: all 0.3s ease;
  }

  .sidebar-header {
    padding-bottom: 20px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    width: 100%;
    display: flex;
    justify-content: center;
  }

  .logo {
    width: 28px;
    height: auto;
    opacity: 0.9;
  }

  .sidebar-nav {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 20px 0;
  }

  .sidebar-footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding-top: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    max-width: 25%;
  }

  .footer-item {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .footer-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    color: rgba(255, 255, 255, 0.5);
    background: none;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 1.1rem;
  }

  .footer-btn:hover {
    padding-bottom: 0.4rem;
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

  .footer-item:hover .tooltip {
    opacity: 1;
  }

  @media screen and (max-width: 768px) {
    .sidebar {
      left: 0;
      right: 0;
      bottom: 0;
      top: auto;
      width: auto;
      height: 60px;
      flex-direction: row;
      align-items: stretch;
      justify-content: space-around;
      padding: 0;
      border-radius: 0;
      border-left: none;
      border-bottom: none;
      border-right: none;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(38, 26, 26, 0.98);
      gap: 0;
    }

    .sidebar-header {
      display: none;
    }

    .sidebar-nav {
      flex-direction: row;
      padding: 0;
      flex: 3;
      justify-content: space-around;
      align-items: stretch;
      gap: 0;
    }

    .sidebar-footer {
      flex-direction: row;
      padding: 0;
      border-top: none;
      width: auto;
      flex: 2;
      justify-content: space-around;
      align-items: stretch;
      gap: 0;
    }

    .footer-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding-top: 6px;
      position: relative;
      min-width: 0;
      z-index: 1;
    }

    .footer-btn {
      width: 48px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 14px;
      background: none;
      border: none;
      cursor: pointer;
      transition: color 0.1s ease;
    }

    .footer-btn i {
      font-size: 1.1rem;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .footer-btn:hover {
      color: white;
    }

    .footer-item .tooltip {
      position: static;
      display: block;
      opacity: 1;
      background: none;
      color: rgba(255, 255, 255, 0.5);
      font-size: 0.6rem;
      font-weight: 400;
      padding: 0;
      margin-top: 2px;
      box-shadow: none;
      white-space: nowrap;
      pointer-events: auto;
      transform: none;
      left: auto;
      top: auto;
      text-align: center;
      transition: color 0.1s ease;
    }

    .footer-item.active .tooltip {
      color: white;
    }
  }
</style>
