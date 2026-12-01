import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import Axios from "./plugins/axios";
import CoreuiVue from "@coreui/vue";
import CIcon from "@coreui/icons-vue";
import FIcon from "@/components/icon/FontelloIcon";
import { iconsSet as icons } from "@/assets/icons";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { tooltip } from "@/plugins/tooltip";
import { popover } from "@/directives/popover";
import "nprogress/nprogress.css";
import "./assets/fontello/css/fontello.css";
import "./assets/css/style.css";

import DatePicker from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";

const app = createApp(App);
app.provide("icons", icons);
app.component("CIcon", CIcon);
app.component("DatePicker", DatePicker);
// app.directive("tooltip", tooltip);
app.directive("popover", popover);
app.component("FIcon", FIcon);
app.config.globalProperties.$http = Axios;
app.use(store).use(router).use(CoreuiVue).mount("#app");
