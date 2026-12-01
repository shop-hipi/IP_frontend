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
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "WarehouseCreate",
  data() {
    return {
      form: {},
    };
  },
  methods: {
    submit() {
      this.$http.post("/warehouses", this.form).then((response) => {
        console.log(response.data._id);
        this.$router.push({
          path: "/warehouses/" + response.data._id + "/edit",
        });
      });
    },
  },
};
</script>

<style scoped></style>
