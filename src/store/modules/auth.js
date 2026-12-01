import axios from "axios";

export default {
  namespaced: true,
  state: {
    success: "",
    token: localStorage.getItem("token") || "",
    user: {},
  },

  mutations: {
    AUTH_REQUEST(state) {
      state.status = "loading";
    },

    AUTH_SUCCESS(state, token, user) {
      state.status = "success";
      state.token = token;
      state.user = user;
    },

    AUTH_ERROR(state) {
      state.status = "error";
    },

    AUTH_LOGOUT(state) {
      state.status = "";
      state.token = "";
    },
  },

  actions: {
    login({ commit }, user) {
      return new Promise((resolve, reject) => {
        commit("AUTH_REQUEST");
        axios
          .post("login", {
            email: user.email,
            password: user.password,
          })

          .then((response) => {
            const token = response.data.accessToken;
            const user = response.data.user;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            axios.defaults.headers.common["Authorization"] = "Bearer" + token;
            commit("AUTH_SUCCESS", token, user);

            resolve(response);
          })
          .catch((err) => {
            commit("AUTH_ERROR");
            localStorage.removeItem("token");

            reject(err);
          });
      });
    },

    register({ commit }, user) {
      return new Promise((resolve, reject) => {
        commit("AUTH_REQUEST");
        axios
          .post("register", user)
          .then((response) => {
            const token = response.data.accessToken;
            const user = response.data.user;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            //axios.defaults.headers.common["Authorization"] = "Bearer" + token;
            commit("AUTH_SUCCESS", token, user);

            resolve(response);
          })
          .catch((err) => {
            console.log(err);
            commit("AUTH_ERROR");
            localStorage.removeItem("token");
            reject(err);
          });
      });
    },

    logout({ commit }) {
      return new Promise((resolve) => {
        console.log("AUTH_LOGOUT");
        commit("AUTH_LOGOUT");
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        delete axios.defaults.headers.common["Authorization"];
        resolve();
      });
    },
  },

  getters: {
    isUserLoggedIn: (state) => !!state.token,
    //isLoggedIn: (state) => !!state.token,
    authStatus: (state) => state.status,
  },
  modules: {},
};
