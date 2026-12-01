import { createRouter, createWebHashHistory } from "vue-router";
import store from "../store";

const Dashboard = () => import("@/views/dashboard/DashboardView");
const DefaultLayout = () => import("@/layouts/DefaultLayout");
const Variants = () => import("@/views/VariantsView");
const Vendors = () => import("@/views/vendors/VendorView");
const VendorCreate = () => import("@/views/vendors/VendorCreate");
const VendorEdit = () => import("@/views/vendors/VendorEdit");

const WarehouseList = () => import("@/views/warehouses/WarehouseList");
const WarehouseCreate = () => import("@/views/warehouses/WarehouseCreate");
const WarehouseEdit = () => import("@/views/warehouses/WarehouseEdit");

const OrderList = () => import("@/views/orders/OrderList");
const OrderCreate = () => import("@/views/orders/OrderCreate");
const OrderEdit = () => import("@/views/orders/OrderEdit");

const Login = () => import("@/views/LoginVue");
const Register = () => import("@/views/RegisterView");
const Replenishment = () => import("@/views/ReplenishmentView");
const NoFound = () => import("@/views/404Page");
const Forbidden = () => import("@/views/403Page");

const TestModal = () => import("@/views/VariantView");
/*
const routes = [
  {
    path: "/",
    redirect: "/dashboard",
    name: "Admin",
    component: TheContainer,
    children: [
      {
        path: "dashboard",
        name: "Dashboard",
        component: Dashboard,
      },
    ],
  },
  {
    path: "/home",
    name: "home",
    component: HomeView,
  },
  {
    path: "/login",
    name: "login",
    component: () =>
      import("../views/LoginVue.vue"),
    meta: { guest: true },
  },
  {
    path: "/register",
    name: "register",
    component: () =>
      import("../views/RegisterView.vue"),
    meta: { guest: true },
  },
  {
    path: "/about",
    name: "about",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import("../views/AboutView.vue"),
  },
  {
    path: "/variants",
    name: "variants",
    component: VariantsView,
    meta: { requiresAuth: true },
  },
  {
    path: "/variant/:id",
    name: "variant",
    props: true,
    component: () =>
      import("../views/VariantView.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/404",
    name: "nofound",
    component: () => import("../views/404Page.vue"),
    //meta: { guest: true },
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (store.getters["auth/isUserLoggedIn"]) {
      next();
      return;
    }
    next("/login");
  } else {
    next();
  }
});

router.beforeEach((to, from, next) => {
  if (to.matched.some((record) => record.meta.guest)) {
    if (store.getters["auth/isUserLoggedIn"]) {
      next("/variants");
      return;
    }
    next();
  } else {
    next();
  }
});*/
const router = createRouter({
  history: createWebHashHistory(),
  routes: configRoutes(),
});

router.beforeEach((to, from, next) => {
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (store.getters["auth/isUserLoggedIn"]) {
      next();
      return;
    }
    next("/login");
  } else {
    next();
  }
});

export default router;
function configRoutes() {
  return [
    {
      path: "/",
      redirect: "/dashboard",
      name: "Home",
      component: DefaultLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: "dashboard",
          name: "Dashboard",
          component: Dashboard,
        },
        {
          path: "replenishment",
          name: "Replenishment",
          component: Replenishment,
        },
        {
          path: "/variants",
          name: "Variants",
          component: Variants,
        },
        {
          path: "/vendors",
          name: "Vendors",
          component: Vendors,
        },
        {
          path: "/vendors/create",
          name: "New Vendor",
          component: VendorCreate,
        },
        {
          path: "/vendors/:id/edit",
          name: "Edit Vendor",
          component: VendorEdit,
          props: true,
        },
        {
          path: "/warehouses/create",
          name: "New Warehouse",
          component: WarehouseCreate,
        },
        {
          path: "/warehouses/:id/edit",
          name: "Edit Warehouse",
          component: WarehouseEdit,
          props: true,
        },
        {
          path: "/warehouses",
          name: "Warehouses",
          component: WarehouseList,
        },
        {
          path: "/orders/create",
          name: "New Order",
          component: OrderCreate,
        },
        {
          path: "/orders/:id/edit",
          name: "Edit Order",
          component: OrderEdit,
          props: true,
        },
        {
          path: "/orders",
          name: "Orders",
          component: OrderList,
        },
        {
          path: "/404",
          name: "404",
          component: NoFound,
        },
        {
          path: "/403",
          name: "403",
          component: Forbidden,
        },
        {
          path: "/test",
          name: "Test Modal",
          component: TestModal,
        },
      ],
    },
    {
      path: "/login",
      name: "Login",
      component: Login,
    },
    {
      path: "/register",
      name: "Register",
      component: Register,
    },
  ];
}
