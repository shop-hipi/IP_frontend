<template>
  <div>
    <AppSidebar />
    <div class="wrapper d-flex flex-column min-vh-100 bg-light">
      <AppHeader />
      <div class="body flex-grow-1 px-3">
        <ISpinner />
        <CContainer fluid>
          <router-view />
        </CContainer>
      </div>
      <AppFooter />
    </div>
    <CToaster placement="top-end">
      <CToast
        v-for="(toast, index) in toasts"
        :key="index"
        :color="toast.color"
        class="text-white align-items-center"
      >
        <!--
        <CToastHeader closeButton>
          <span class="me-auto fw-bold">{{ toast.title }}</span>
          <small>7 min ago</small>
        </CToastHeader>-->
        <div class="d-flex">
          <CToastBody>
            {{ toast.content }}
          </CToastBody>
          <CToastClose class="me-2 m-auto" white />
        </div>
      </CToast>
    </CToaster>
  </div>
</template>
<script>
import { CContainer } from "@coreui/vue";
import AppFooter from "@/components/AppFooter.vue";
import AppHeader from "@/components/AppHeader.vue";
import AppSidebar from "@/components/AppSidebar.vue";
import ISpinner from "@/components/spinner/ISpinner";

export default {
  name: "DefaultLayout",
  computed: {
    toasts() {
      return this.$store.state.toasts;
    },
  },
  components: {
    AppFooter,
    AppHeader,
    AppSidebar,
    CContainer,
    ISpinner,
  },
};
</script>
