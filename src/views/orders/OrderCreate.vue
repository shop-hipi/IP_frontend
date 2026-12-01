<template>
  <div class="card">
    <div class="card-header">
      <multiselect
        v-if="form.vendor_id"
        v-model="selectedVariants"
        :options="variants"
        label="title"
        track-by="_id"
        @search-change="findVariants"
        @select="selectVariants"
      ></multiselect>
    </div>
    <form @submit.prevent="submit">
      <div class="card-body">
        vendor: <code>{{ form }}</code>
        <div class="row mb-3">
          <div class="mb-3 col-md-2">
            <label for="expectedDateInput" class="form-label">Vendor</label>
            <multiselect
              v-model="selectedVendor"
              placeholder="Select one"
              selectLabel="+"
              deselectLabel="x"
              label="name"
              track-by="name"
              :options="countries"
              @search-change="asyncFind"
              :loading="isLoading"
            >
            </multiselect>
          </div>

          <div class="mb-3 col-md-2">
            <label for="expectedDateInput" class="form-label"
              >Destination WH</label
            >
            <multiselect
              v-model="selectedWarehouseDestination"
              placeholder="Select one"
              selectLabel="+"
              deselectLabel="x"
              label="name"
              track-by="name"
              :options="warehouses"
              @search-change="findWarehouse"
              :loading="isLoading"
            >
            </multiselect>
          </div>

          <div class="mb-3 col-md-2">
            <label for="expectedDateInput" class="form-label"
              >Expected date</label
            >
            <DatePicker
              v-model="form.expected_date"
              :enable-time-picker="false"
            ></DatePicker>
          </div>
        </div>
        <div class="table-responsive" v-if="form.vendor_id">
          <table class="table">
            <thead>
              <tr>
                <th scope="col" width="100px">Image</th>
                <th scope="col">Title</th>
                <th scope="col">SKU</th>
                <th scope="col">Price</th>
                <th scope="col">Qty</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in form.items" :key="index">
                <th>
                  <!-- <img :src="variant.image" class="img-fluid" />-->
                </th>
                <td>{{ item.title }}</td>
                <td>{{ item.sku }}</td>
                <td>{{ item.price }}</td>
                <td>
                  <input
                    type="number"
                    class="form-control"
                    v-model="item.quantity"
                  />
                </td>
                <td>
                  <button
                    type="button"
                    class="btn btn-outline-danger btn-sm"
                    @click="deleteSelectedVariant(index)"
                  >
                    <CIcon icon="cil-trash" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="card-footer">
        <button type="submit" class="btn btn-primary me-1">Save</button>
      </div>
    </form>
  </div>
</template>

<script>
import Multiselect from "vue-multiselect";
export default {
  name: "OrderCreate",
  components: {
    Multiselect,
  },
  data() {
    return {
      form: {
        items: [],
        vendor_id: "",
        warehouse: "",
      },
      selectedVendor: null,
      selectedWarehouseDestination: null,
      selectedVariants: null,
      countries: [],
      warehouses: [],
      variants: [],
      isVariantsLoading: false,
      isLoading: false,
      isWhLoading: false,
    };
  },
  methods: {
    updateValueAction(value) {
      console.log(value);
    },
    submit() {
      this.$http.post("/orders", this.form).then((response) => {
        console.log(response.data._id);
        this.$router.push({
          path: "/orders/" + response.data._id + "/edit",
        });
      });
    },
    limitText(count) {
      return `and ${count} other countries`;
    },
    asyncFind(query) {
      if (query.length > 2) {
        this.isLoading = true;
        this.$http
          .get("vendors/search", {
            params: { name: query },
          })
          .then((response) => {
            this.countries = response.data;
            this.isLoading = false;
          });
      }
    },
    findWarehouse(query) {
      if (query.length > 2) {
        this.isWhLoading = true;
        this.$http
          .get("warehouses/search", { params: { name: query } })
          .then((response) => {
            this.warehouses = response.data;
            this.isWhLoading = false;
          });
      }
    },
    findVariants(query) {
      if (query.length > 2) {
        this.isVariantsLoading = true;
        this.$http
          .get("variants/search", {
            params: { name: query, vendor_id: this.selectedVendor._id },
          })
          .then((response) => {
            this.variants = response.data;
            this.isVariantsLoading = false;
          });
      }
    },
    selectVariants(selectedOption) {
      const index = this.form.items.findIndex(
        (item) => item._id === selectedOption._id
      );
      if (index === -1) {
        this.form.items.push(selectedOption);
      }
    },
    deleteSelectedVariant(index) {
      this.form.items.splice(index, 1);
    },
  },
  watch: {
    selectedVendor(val) {
      if (!val) {
        this.form.items = [];
        this.form.vendor_id = null;
      } else {
        this.form.vendor_id = val._id;
      }
    },
    selectedWarehouseDestination(val) {
      if (!val) {
        return (this.form.warehouse = "");
      }
      return (this.form.warehouse = val._id);
    },
  },
};
</script>

<style src="vue-multiselect/dist/vue-multiselect.css"></style>
