import { createRouter, createWebHistory } from "vue-router";
const Auth = () => import("../views/Auth/index.vue");
const Login = () => import("../views/Login/index.vue");
const Home = () => import("../views/Home/index.vue");
const Credentials = () => import("../views/Credentials/index.vue");
const Patients = () => import("../views/Patients/index.vue");
const Appointments = () => import("../views/Appointments/index.vue");

export const routes = [
  {
    path: "/auth",
    name: "Auth",
    component: Auth,
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: {
      hasAuth: true,
      title: "Home",
    },
  },
  {
    path: "/appointments",
    name: "Appointments",
    component: Appointments,
    meta: {
      hasAuth: true,
      title: "Agendamentos",
    },
  },
  {
    path: "/patients",
    name: "Patients",
    component: Patients,
    meta: {
      hasAuth: true,
      title: "Pacientes",
    },
  },
  {
    path: "/credentials",
    name: "Credentials",
    component: Credentials,
    meta: {
      hasAuth: true,
      title: "Configurações",
    },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: { name: "Auth" },
  },
];

const router = createRouter({
  history: createWebHistory("/"),
  routes,
});

// router.beforeEach((to) => {
//   if (to.meta.hasAuth) {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       return { name: "Home" };
//     }
//   }

//   return true;
// });

export default router;
