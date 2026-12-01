<template>
  <div class="bg-light min-vh-100 d-flex flex-row align-items-center">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <div class="card-group">
            <div class="card p-4">
              <div class="card-body">
                <form @submit.prevent="login" method="POST">
                  <h1>Login</h1>
                  <p class="text-medium-emphasis">Sign In to your account</p>
                  <div class="input-group mb-3">
                    <span class="input-group-text">
                      <CIcon icon="cil-user" />
                    </span>
                    <input
                      class="form-control"
                      v-model="credentials.email"
                      type="email"
                      autocomplete="email"
                      placeholder="Email"
                    />
                  </div>
                  <div class="input-group mb-4">
                    <span class="input-group-text">
                      <CIcon icon="cil-lock-locked" />
                    </span>
                    <input
                      v-model="credentials.password"
                      class="form-control"
                      type="password"
                      placeholder="Password"
                    />
                  </div>
                  <div class="row">
                    <div class="col-6">
                      <button class="btn btn-primary px-4" type="submit">
                        Login
                      </button>
                    </div>
                    <div class="col-6 text-end">
                      <button class="btn btn-link px-0" type="button">
                        Forgot password?
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div class="card col-md-5 text-white bg-primary py-5">
              <div class="card-body text-center">
                <div>
                  <h2>Sign up</h2>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                    sed do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.
                  </p>
                  <button
                    class="btn btn-lg btn-outline-light mt-3"
                    type="button"
                    @click="goRegister"
                  >
                    Register Now!
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// import axios from "axios";
import { mapActions } from "vuex";
export default {
  name: "LoginVue",
  data() {
    return {
      credentials: {
        email: "",
        password: "",
      },
      showMessage: false,
      message: "",
    };
  },
  methods: {
    ...mapActions(["auth/login"]),
    goRegister() {
      this.$router.push({ name: "Register" });
    },
    login() {
      this["auth/login"](this.credentials).then(() => {
        this.$router.push({ name: "Variants" });
      });
    },
  },
};
</script>
