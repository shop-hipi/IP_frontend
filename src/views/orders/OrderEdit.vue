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
                  >Currency<span class="required-field">*</span></label
                >
                <input
                  type="text"
                  class="form-control"
                  id="InputName"
                  v-model="form.currency"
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
          <h5>Items</h5>
          <div class="row">
            <div class="col-md-6">
              <p>
                <button type="button" class="btn btn-success" @click="addItem">
                  Add item
                </button>
              </p>
              <table class="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>SKU</th>
                    <th>QTY</th>
                    <th width="50">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(item, index) in form.items" :key="index">
                    <td>{{ index + 1 }}</td>
                    <td>
                      <b>{{ item.sku }}</b>
                    </td>
                    <td>
                      <input
                        type="number"
                        class="form-control"
                        v-model="item.quantity"
                      />
                    </td>
                    <td>
                      <button
                        class="btn btn-outline-danger"
                        type="button"
                        @click="deleteItem(index)"
                      >
                        <i class="icon-trash text-danger"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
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
            @click="deleteOrder"
          >
            Delete
          </button>
          <button
            type="button"
            class="btn btn-outline-danger"
            @click="downloadPDF"
          >
            PDF
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { fileDownload } from "@/lib/file-download";
export default {
  name: "OrderEdit",
  props: {
    id: String,
  },
  data() {
    return {
      form: {},
    };
  },
  mounted() {
    this.getOrder();
  },
  methods: {
    addItem() {
      this.form.items.push({ id: 2234 });
    },
    deleteItem(index) {
      this.form.items.splice(index, 1);
    },
    getOrder() {
      // console.log(this.id);
      this.$http.get("orders/" + this.id + "/edit").then((response) => {
        this.form = response.data;
      });
    },
    submit() {
      // console.log(this.form);
      this.$http.put("/orders/" + this.id, this.form).then((response) => {
        this.$store.commit("addToast", {
          color: "success",
          content: response.data.message,
        });
      });
    },
    deleteOrder() {
      this.$http.delete("/orders/" + this.id).then(() => {
        this.$router.push({ path: "/orders" });
      });
    },
    downloadPDF() {
      this.$http.get("orders/pdf", { responseType: "blob" }).then((res) => {
        fileDownload(res.data, "test.pdf");
      });
    },
  },
};
</script>

<style scoped></style>
