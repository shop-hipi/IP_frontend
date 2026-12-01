<template>
  <div class="card">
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
                v-model="form.vendor_address"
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
        <div class="form-row">
          <div class="col-md-3 mb-3">
            <label class="form-label"
              >Currency <span class="required-field">*</span></label
            >
            <select class="form-control" v-model="form.currency">
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBR">GBR</option>
            </select>
          </div>
        </div>
        <hr />
        <h5>Purchase Orders</h5>
        <div class="row">
          <div class="col-md-6">
            <p for="">Minimum Order Quantity (MOQ) Type</p>
            <div class="form-check mb-3">
              <input
                class="form-check-input"
                type="radio"
                name="flexRadioDefault"
                id="flexRadioDefault1"
                value="disabled"
                v-model="form.moq"
              />
              <label class="form-check-label" for="flexRadioDefault1">
                Disabled
              </label>
            </div>
            <div class="form-check mb-3">
              <input
                class="form-check-input"
                type="radio"
                name="flexRadioDefault"
                id="flexRadioDefault2"
                value="variants"
                v-model="form.moq"
              />
              <label class="form-check-label" for="flexRadioDefault2">
                For variants
              </label>
              <div class="form-text">specified in 'Variants' tab</div>
            </div>
            <div class="form-check mb-3">
              <input
                class="form-check-input"
                type="radio"
                name="flexRadioDefault"
                id="flexRadioDefault3"
                value="products"
                v-model="form.moq"
              />
              <label class="form-check-label" for="flexRadioDefault3">
                For products
              </label>
              <div class="form-text">
                specified in 'Variants' tab but will be applied to parent
                products
              </div>
            </div>
            <div class="form-check mb-3">
              <input
                class="form-check-input"
                type="radio"
                name="flexRadioDefault"
                id="flexRadioDefault4"
                value="orders"
                v-model="form.moq"
              />
              <label class="form-check-label" for="flexRadioDefault4">
                For purchase orders
              </label>
            </div>
            <div class="mb-3">
              <label for="InputName" class="form-label"
                >Minimum purchase budget</label
              >
              <input
                type="text"
                class="form-control"
                id="InputName"
                v-model="form.minimum_purchase_budget"
              />
            </div>
            <div class="mb-3">
              <label class="form-label">Default PO Notes</label>
              <textarea
                class="form-control"
                v-model="form.default_po_notes"
              ></textarea>
            </div>
          </div>
          <div class="col-md-6">
            <div class="mb-3">
              <div class="form-label">PDF Settings</div>
              <button type="button" class="btn btn-outline-dark">
                Manage Template
              </button>
            </div>
          </div>
        </div>
        <hr />
        <h5>Associated brands</h5>
        <hr />
        <h5>Custom fields</h5>
      </div>
      <div class="card-footer">
        <button type="submit" class="btn btn-outline-primary me-1">
          Update
        </button>
        <button
          type="button"
          class="btn btn-outline-danger"
          @click="deleteVendor"
        >
          Delete
        </button>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: "VendorEdit",
  props: {
    id: String,
  },
  data() {
    return {
      form: {},
    };
  },
  mounted() {
    this.getVendor();
  },
  methods: {
    getVendor() {
      this.$http.get("vendors/" + this.id + "/edit").then((response) => {
        this.form = response.data;
      });
    },
    submit() {
      this.$http.put("/vendors/" + this.id, this.form).then((response) => {
        this.$store.commit("addToast", {
          color: "success",
          content: response.data.message,
        });
      });
    },
    deleteVendor() {
      // let vm = this;
      this.$http.delete("/vendors/" + this.id).then(() => {
        this.$router.push({ path: "/vendors" });
      });
    },
  },
};
</script>

<style scoped></style>
