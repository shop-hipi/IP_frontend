<template>
  <div class="card">
    <div class="card-header">
      <h5 class="card-title">
        Vendors
        <router-link to="/vendors/create" class="btn btn-sm btn-outline-info"
          >Add New</router-link
        >
      </h5>
      <p>
        <input
          type="text"
          class="form-control"
          v-model="query.name"
          placeholder="Name"
        />
      </p>
      <code>query: {{ query }}</code>
      <code>selected: {{ selected }}</code>
    </div>
    <div class="card-body">
      <table
        id="table-fixed"
        class="table stripe row-border order-column table-fixed"
        style="width: max-content; min-width: 100%"
      >
        <thead>
          <tr>
            <th class="sticky-One">
              <input
                class="form-check-input"
                type="checkbox"
                @change="selectAll()"
                v-model="allSelected"
              />
            </th>
            <th class="sticky-Two">Currency</th>
            <th class="sticky-Three sorting">
              <a
                @click="sort('name')"
                :class="this.query.sort == 'name' ? this.query.direction : ''"
                >Name</a
              >
            </th>
            <th class="sticky-Four">Products</th>
            <th class="sticky-Fife">Variants</th>
            <th class="sorting">
              <a
                @click="sort('email')"
                :class="this.query.sort == 'email' ? this.query.direction : ''"
                >Email</a
              >
            </th>
            <th>-</th>
            <th>-</th>
            <th>Address</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in data.data" :key="index">
            <td class="sticky-One">
              <input
                class="form-check-input"
                type="checkbox"
                :value="item._id"
                v-model="selected"
              />
            </td>
            <td class="sticky-Two">{{ item.currency }}</td>
            <td class="sticky-Three">
              <router-link
                :to="{ name: 'Edit Vendor', params: { id: item._id } }"
                ><b>{{ item.name }}</b></router-link
              >
            </td>
            <td class="sticky-Four">
              {{ item.existing_product_count }}
            </td>
            <td class="sticky-Fife">{{ item.variant_count }}</td>
            <td>{{ item.email }}</td>
            <td></td>
            <td></td>
            <td>
              {{ item.vendor_address }}
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td class="sticky-One">
              <input
                class="form-check-input"
                type="checkbox"
                @change="selectAll()"
                v-model="allSelected"
              />
            </td>
            <td class="sticky-Two"></td>
            <td class="sticky-Three">
              <b>{{ data.total }}</b> vendors
            </td>
            <td class="sticky-Four"></td>
            <td class="sticky-Fife"></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
    <div class="card-footer py-3">
      <div class="row">
        <div class="col-md-6">
          <CButtonGroup
            v-if="selected.length > 0"
            role="group"
            aria-label="Button group with nested dropdown"
          >
            <CButton color="primary">Bulk action</CButton>
            <CDropdown variant="btn-group">
              <CDropdownToggle color="primary"></CDropdownToggle>
              <CDropdownMenu>
                <CDropdownItem @click="deleteSelected">Delete</CDropdownItem>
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
export default {
  name: "VendorView",
  data() {
    return {
      data: {},
      selected: [],
      allSelected: false,
      query: {
        name: "",
        perPage: 15,
        sort: "name",
        direction: "asc",
      },
      options: [15, 20, 30, 50, 80, 100],
    };
  },
  mounted() {
    this.getVariants();
  },
  methods: {
    sort(field) {
      // console.log(field);
      this.query.sort = field;
      if (this.query.direction === "asc") {
        this.query.direction = "desc";
      } else {
        this.query.direction = "asc";
      }
    },
    selectAll() {
      console.log(this.allSelected);
      if (!this.allSelected) {
        this.selected = [];
      } else {
        this.data.data.forEach((item) => {
          let id = item._id;
          if (!this.selected.includes(id)) {
            this.selected.push(id);
          }
        });
      }
    },
    deleteSelected() {
      this.$http
        .post("/vendors/delete-selected", { selected: this.selected })
        .then(() => {
          // console.log(response.data.message);
          // this.$router.push({ path: "/vendors" });
          window.location.reload();
        });
    },
    getVariants() {
      this.$http.get("vendors", { params: this.query }).then((response) => {
        // console.log(response.data);
        this.message = "Your payment was successful";
        this.data = response.data;
      });
    },
    setPage(u) {
      const params = new URL(u).searchParams;
      this.query.page = params.get("page");
    },
  },
  watch: {
    query: {
      handler() {
        this.selected = [];
        this.allSelected = false;
        this.getVariants();
      },
      deep: true,
    },
  },
};
</script>
