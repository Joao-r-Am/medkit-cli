import { reactive } from "vue";

export type CurrentUser = {
  name?: string;
  apiKey?: string;
  [key: string]: unknown;
};

const state = reactive<{ currentUser: CurrentUser }>({
  currentUser: {},
});

export default state;

export function cleanCurrentUser() {
  state.currentUser = {};
}

export function setCurrentUser(user: CurrentUser) {
  state.currentUser = user;
}

export function setApiKey(apiKey: string) {
  const currentUser = { ...state.currentUser, apiKey };
  state.currentUser = currentUser;
}
