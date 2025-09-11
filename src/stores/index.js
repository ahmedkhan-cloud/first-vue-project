import { createStore } from "vuex";

const savedTheme = localStorage.getItem("theme") || "light";

export default createStore({
  state: {
    theme: savedTheme,
  },
  mutations: {
    CHANGE_THEME(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("theme", state.theme);
    },
  },
  actions: {
    toggleTheme({ commit }) {
      commit("CHANGE_THEME");
    },
  },
  getters: {
    currentTheme: (state) => state.theme,
  },
});
