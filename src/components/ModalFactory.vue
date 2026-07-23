<template>
  <teleport class="flex w-full" to="body">
    <div
      v-if="state.isActive"
      class="fixed top-0 left-0 z-50 flex items-center justify-center w-full h-full bg-opacity-100 backdrop-blur-sm"
      @click="handleModalToggle({ status: false })"
    >
      <div class="fixed mx-10" :class="state.width" @click.stop>
        <div
          class="flex flex-col overflow-hidden bg-white rounded-lg animate__animated animate__fadeInDown animate__faster"
        >
          <div class="flex flex-col bg-white" :class="state.paddingVal">
            <component :is="state.component" />
            <ModalLogin v-if="state.component === 'ModalLogin'" />
            <ModalCreateAccount
              v-if="state.component === 'ModalCreateAccount'"
            />
            <ModalUserEdit
              v-if="state.component === 'ModalUserEdit'"
              v-bind="state.props"
            />
          </div>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup lang="ts">
  import {
    defineAsyncComponent,
    onBeforeUnmount,
    onMounted,
    reactive,
  } from "vue";
  import useModal from "../hooks/useModal";

  const ModalLogin = defineAsyncComponent(() => import("./ModalLogin.vue"));
  const ModalCreateAccount = defineAsyncComponent(
    () => import("./ModalCreateAccount.vue"),
  );
  const ModalUserEdit = defineAsyncComponent(
    () => import("./ModalUserEdit.vue"),
  );

  defineOptions({
    name: "ModalFactory",
  });

  const modal = useModal();
  const DEFAULT_WIDTH = "w-3/4 lg:w-1/3";
  const DEFAULT_PADDING = "px-6 py-6";

  const state = reactive({
    isActive: false,
    component: {},
    props: {},
    width: DEFAULT_WIDTH,
    paddingVal: DEFAULT_PADDING,
  });

  const handleModalToggle = (payload: any) => {
    if (payload.status) {
      state.component = payload.component;
      state.props = payload.props;
      state.width = payload.width ?? DEFAULT_WIDTH;
      state.paddingVal = payload.paddingVal ?? DEFAULT_PADDING;
    } else {
      state.component = {};
      state.props = {};
      state.width = DEFAULT_WIDTH;
      state.paddingVal = DEFAULT_PADDING;
    }
    state.isActive = payload.status;
  };

  onMounted(() => {
    modal.listen(handleModalToggle);
  });

  onBeforeUnmount(() => {
    modal.off(handleModalToggle);
  });
</script>

<style></style>
