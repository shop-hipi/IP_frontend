<template>
  <div class="card">
    <div class="card-header">
      <h5 class="card-title">Replenishment</h5>
      <p>
        <input
          type="text"
          class="form-control"
          v-model="query.sku"
          placeholder="SKU"
        />
      </p>
      <code>query: {{ query }}</code>
      <code>{{ selectedItems }} - {{ selectAll }}</code>
    </div>
    <div class="card-body">
      <ITable v-bind="$data" />
    </div>
    <div class="card-footer py-3">
      <div class="row">
        <div class="col-md-6">
          <CButtonGroup
            role="group"
            aria-label="Button group with nested dropdown"
          >
            <CButton color="primary">+</CButton>
            <CButton color="primary">New Purchase Order</CButton>
            <CDropdown variant="btn-group">
              <CDropdownToggle color="primary"></CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem href="#">Action</CDropdownItem>
                <CDropdownItem href="#">Another action</CDropdownItem>
                <CDropdownItem href="#">Something else here</CDropdownItem>
                <CDropdownDivider />
                <CDropdownItem href="#">Separated link</CDropdownItem>
              </CDropdownMenu>
            </CDropdown>
          </CButtonGroup>
        </div>
        <div class="col-sm-6 d-flex align-items-center">
          <select
            class="form-control input-sm -page-size-select me-2"
            v-model="query.perPage"
            style="width: initial"
          >
            <option
              v-for="(option, index) in options"
              :value="option"
              :key="index"
            >
              {{ option }}
            </option>
          </select>
          <ul
            name="Pagination"
            class="pagination pull-right ml-2"
            style="margin: 0px"
          >
            <li
              class="page-item"
              v-for="(item, index) in data.links"
              :key="index"
              :class="{ active: item.active }"
            >
              <button
                href="#"
                class="page-link"
                v-html="item.label"
                :class="{ disabled: !item.url }"
                @click="setPage(item.url)"
              ></button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
///import DataTable from "@/components/table";
import ITable from "@/components/table/Table";
export default {
  name: "ReplenishmentView",
  components: { ITable },
  data() {
    return {
      fixHeaderAndSetBodyMaxHeight: 200,
      tblStyle: "table-layout: fixed", // must
      tblClass: "table-bordered",
      columns: [
        { title: "User ID", field: "uid", sortable: true, fixed: true },
        { title: "Username", field: "name" },
        { title: "Age", field: "age", sortable: true },
        { title: "Email", field: "email" },
        { title: "Country", field: "country", fixed: "right" },
      ].map((col) => ((col.colStyle = { width: "200px" }), col)),
      data: {},
      selectAll: false,
      summary: {},
      total: 0,
      query: {
        sku: "",
        perPage: 10,
      },
      selected: 20,
      options: [10, 20, 40, 80, 100],
      books: [
        { title: "Vue 2 - Advanced Guide", checked: true },
        { title: "Vue 3 - Basic Guide", checked: false },
        { title: "Vue 4 - The Mystery" },
      ],
    };
  },
  mounted() {
    this.getVariants();
  },
  computed: {
    selectedItems() {
      //let arr = this.data.data;
      return 567;
      /*return arr.filter(function (item) {
        return item.checked;
      });*/
    },
  },
  methods: {
    getVariants() {
      this.$http.get("variants", { params: this.query }).then((response) => {
        console.log(response.data);
        this.message = "Your payment was successful";
        this.data = response.data;
      });
    },
    setPage(u) {
      this.selectAll = false;
      const params = new URL(u).searchParams;
      this.query.page = params.get("page");
    },
  },
  watch: {
    query: {
      handler() {
        this.getVariants();
      },
      deep: true,
    },
  },
};
</script>

<style scoped></style>
