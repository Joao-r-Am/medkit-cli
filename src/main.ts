import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./assets/css/main.css";
import "./assets/css/fonts.css";
import "animate.css";
import Toast, { POSITION } from "vue-toastification";
import ToastService from "primevue/toastservice";
import "vue-toastification/dist/index.css";
import "@fortawesome/fontawesome-free/css/all.css";
import PrimeVue from "primevue/config";
import { definePreset } from "@primeuix/themes";
import Aura from "@primeuix/themes/aura";
import {
  Button,
  Select,
  IftaLabel as Label,
  InputText,
  Textarea,
  DatePicker,
  Dialog,
} from "primevue";
import DialogService from "primevue/dialogservice";
import { primefaces_preferences } from "./assets/styles/primefaces-preferences";

const MedkitPreset = definePreset(Aura, primefaces_preferences);

const app = createApp(App);

app.use(router);
app.use(Toast, { position: POSITION.TOP_RIGHT });
app.use(PrimeVue, {
  theme: {
    preset: MedkitPreset,
    option: {
      cssLayer: {
        name: "primevue",
        order: "theme, base, primevue",
      },
    },
  },
});
app.component("Button", Button);
app.component("Select", Select);
app.component("Dialog", Dialog);
app.component("Label", Label);
app.component("InputText", InputText);
app.component("Textarea", Textarea);
app.component("DatePicker", DatePicker);
app.use(ToastService);
app.use(DialogService);
app.mount("#app");
