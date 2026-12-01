import { createStore } from "vuex";
//import createPersistedState from "vuex-persistedstate";
import auth from "./modules/auth";
const state = {
  sidebarVisible: "",
  sidebarUnfoldable: false,
  toasts: [],
  loading: false,
};
const mutations = {
  toggleSidebar(state) {
    state.sidebarVisible = !state.sidebarVisible;
  },
  toggleUnfoldable(state) {
    state.sidebarUnfoldable = !state.sidebarUnfoldable;
  },
  updateSidebarVisible(state, payload) {
    state.sidebarVisible = payload.value;
  },
  addToast(state, toast) {
    state.toasts.push(toast);
  },
};
export default createStore({
  modules: {
    auth,
  },
  state,
  mutations,
  //plugins: [createPersistedState()],
});
