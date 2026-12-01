<template>
  <div class="card">
    <div class="card-body">
      <form @submit.prevent="submit">
        <div class="card-header">Settings</div>
        <div class="card-body">
          <h5>General</h5>
          <div class="row">
            <div class="col-md-6">
              <div class="mb-3">
                <label for="InputName" class="form-label"
                  >Name<span class="required-field">*</span></label
                >
                <input
                  type="text"
                  class="form-control"
                  id="InputName"
                  v-model="form.name"
                />
              </div>
            </div>
            <div class="col-md-6">
              <div class="mb-3">
                <CFormSwitch
                  size="lg"
                  label="Enabled"
                  id="formSwitchCheckChecked"
                  v-model="form.enabled"
                />
                <div id="emailHelp" class="form-text">Text</div>
              </div>
            </div>
          </div>
        </div>
        <div class="card-footer">
          <button type="submit" class="btn btn-outline-primary me-1">
            Update
          </button>
          <button
            type="button"
            class="btn btn-outline-danger"
            @click="deleteWarehouse"
          >
            Delete
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "WarehouseEdit",
  props: {
    id: String,
  },
  data() {
    return {
      form: {},
    };
  },
  mounted() {
    this.getWarehouse();
  },
  methods: {
    getWarehouse() {
      this.$http.get("warehouses/" + this.id + "/edit").then((response) => {
        this.form = response.data;
      });
    },
    submit() {
      this.$http.put("/warehouses/" + this.id, this.form).then((response) => {
        this.$store.commit("addToast", {
          color: "success",
          content: response.data.message,
        });
      });
    },
    deleteWarehouse() {
      this.$http.delete("/warehouses/" + this.id).then(() => {
        this.$router.push({ path: "/warehouses" });
      });
    },
  },
};
</script>

<style scoped></style>
