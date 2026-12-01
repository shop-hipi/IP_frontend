<template>
  <div
    class="loading-spinner d-flex justify-content-center align-items-center"
    v-if="this.$store.state.loading"
  >
    <div class="loading-spinner__cont">
      <img src="../../assets/images/loading.gif" style="width: 100px" />
    </div>
  </div>
</template>

<script>
export default {
  name: "ISpinner",
};
</script>

<style scoped>
.loading-spinner {
  position: absolute;
  /* top: 0; */
  left: 0;
  width: 100%;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.9);
  top: -1.5rem !important;
  z-index: 1000000;
}
</style>
