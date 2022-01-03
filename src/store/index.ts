import { createStore } from "vuex";


let blogStore = createStore({
  state: {
    blogTitles: [
      "Laplace for Circuits",
      "osu! Reference BPM Exploit",
      "SM Snapping",
      "Voltage Model",
    ].reverse(),
  },
  mutations: {
  },
  actions: {
  },
  modules: {},
});

export default blogStore;