import Auth from "./index";
import { routes } from "../../router";
import { shallowMount } from "@vue/test-utils";
import { createRouter, createWebHashHistory } from "vue-router";

const router = createRouter({
  history: createWebHashHistory("/"),
  routes,
});

describe("<Auth/>", () => {
  it.skip("should render auth correctly", async () => {
    router.push("/auth");
    await router.isReady();
    const wrapper = shallowMount(Auth, {
      global: {
        plugin: [router],
      },
    });
    expect(wrapper.html()).toMatchSnapshot();
  });
});
