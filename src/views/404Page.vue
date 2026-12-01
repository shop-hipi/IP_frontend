<template>
  <div id="nofound">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="clearfix">
          <h1 class="">
            <img src="../assets/images/404.png" alt="" class="img-fluid" />
          </h1>
          <h4 class="text-center">Oops! You're lost.</h4>
          <p class="text-medium-emphasis text-center">
            The page you are looking for was not found.
          </p>
          <p class="text-center">
            <button @click="goHome" class="btn btn-outline-secondary">
              <b>GO HOME</b>
            </button>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "404Page",
  methods: {
    goHome() {
      this.$router.push("/");
    },
  },
};
</script>

<style scoped></style>
