<template>
  <div class="home">
    <img alt="Vue logo" src="../assets/images/ip_logo.png" />
    <HelloWorld msg="Welcome to IP App" />
    <button @click="test">test</button>
  </div>
</template>

<script>
// @ is an alias to /src
import HelloWorld from "@/components/HelloWorld.vue";
import router from "@/router";

export default {
  name: "HomeView",
  data() {
    return {
      variant: null,
    };
  },
  mounted() {
    const token = this.$store.state.auth.token;
    console.log(token);
    // eslint-disable-next-line no-undef
    this.$http.get("/user").then(function (r) {
      console.log(r.data);
    });
  },
  methods: {
    test() {
      console.log(this.$store.state.auth);
      router.push({ name: "nofound" });
    },
  },
  components: {
    HelloWorld,
  },
};
</script>
