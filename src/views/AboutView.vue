<template>
  <div class="about">
    <h1>This is an about page</h1>
    <button @click="test">go</button>
    <p>{{ count }}</p>
  </div>
</template>
<script>
export default {
  name: "AboutView",
  methods: {
    test() {
      console.log(this.$store.state.token);
    },
  },
  computed: {
    count() {
      return this.$store.state.user;
    },
  },
};
</script>
