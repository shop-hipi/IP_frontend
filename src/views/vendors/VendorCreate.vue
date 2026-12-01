<template>
  <div class="card">
    <form @submit.prevent="submit">
      <div class="card-header">Settings</div>
      <div class="card-body">
        <h5>General</h5>
        <div class="row">
          <div class="col-md-6">
            <div class="mb-3">
              <label for="InputName" class="form-label">Name</label>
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
              <div id="emailHelp" class="form-text">
                Disable vendor if you do not plan to create purchase orders for
                them and to exclude it from Calendar.
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-6">
            <div class="mb-3">
              <label for="InputEmail" class="form-label">E-mail</label>
              <input
                type="email"
                class="form-control"
                id="InputEmail"
                v-model="form.email"
                aria-describedby="emailHelp"
              />
              <div id="emailHelp" class="form-text">
                Use comma to separate multiple email addresses
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <label for="InputEmail" class="form-label">Label ??</label>
            <div>
              <button class="btn btn-light">Make variants replenishable</button>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-6">
            <div class="mb-3">
              <label for="TextareaAddress" class="form-label">Address</label>
              <textarea
                v-model="form.address"
                class="form-control"
                id="TextareaAddress"
                rows="3"
              ></textarea>
            </div>
          </div>
          <div class="col-md-6">
            <div class="mb-3">
              <label for="TextareaInternalNotes" class="form-label"
                >Internal Notes</label
              >
              <textarea
                v-model="form.internalNotes"
                class="form-control"
                id="TextareaInternalNotes"
                rows="3"
                placeholder="Note"
              ></textarea>
            </div>
          </div>
        </div>
        <hr />
        <h5>Default period</h5>
        <hr />
        <h5>Payment and shipment</h5>
        <hr />
        <h5>Purchase Orders</h5>
        <hr />
        <h5>Associated brands</h5>
        <hr />
        <h5>Custom fields</h5>
      </div>
      <div class="card-footer">
        <button type="submit" class="btn btn-primary">Create</button>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: "VendorCreate",
  data() {
    return {
      form: {
        name: "",
        email: "",
        enabled: true,
        address: "",
        internalNotes: "",
      },
    };
  },
  methods: {
    submit() {
      //let vm = this;
      this.$http.post("/vendors", this.form).then((response) => {
        console.log(response.data._id);
        this.$router.push({ path: "/vendors/" + response.data._id + "/edit" });
      });
      /*
        .catch(function (error) {
          console.log(error.response.data.errors);
          const errors = error.response.data.errors;
          for (const error in errors) {
            vm.$store.commit("addToast", {
              color: "danger",
              content: errors[error][0],
            });
          }
        });*/
    },
  },
};
</script>

<style scoped></style>
