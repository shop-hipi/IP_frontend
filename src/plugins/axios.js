import Axios from "axios";
import router from "@/router";
import store from "@/store";
import NProgress from "nprogress";

Axios.defaults.baseURL = "http://ip-backend.com/api/v1/";
Axios.interceptors.response.use(
  function (response) {
    NProgress.done();
    // store.state.loading = false;
    return response;
  },
  function (error) {
    // store.state.loading = false;
    if (error) {
      console.log(error);
      NProgress.done();
      const originalRequest = error.config;
      if (error.response.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        store.dispatch("auth/logout");
        return router.push("/login");
      } else if (error.response.status === 404) {
        return router.push({ name: "404" });
      } else if (error.response.status === 403) {
        return router.push({ name: "403" });
      } else if (error.response.status === 422) {
        let errors = error.response.data.errors;
        for (const error in errors) {
          store.commit("addToast", {
            color: "danger",
            content: errors[error][0],
          });
        }
      } else {
        return Promise.reject(error);
      }
    }
  }
);

Axios.interceptors.request.use(
  (config) => {
    if (!config.headers.Authorization) {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    NProgress.start();
    // store.state.loading = true;
    return config;
  },
  (error) => Promise.reject(error)
);
export default Axios;
