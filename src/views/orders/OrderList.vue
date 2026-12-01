<template>
  <div class="card">
    <div class="card-header py-3">
      <p>
        <input
          type="text"
          class="form-control"
          v-model="query.reference"
          placeholder="reference ID"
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
            <th class="sticky-Two">Reference</th>
            <th class="sticky-Three sorting">
              <a
                @click="sort('_id')"
                :class="this.query.sort == 'name' ? this.query.direction : ''"
                >ID</a
              >
            </th>
            <th class="sticky-Four">Currency</th>
            <th class="sticky-Fife">#</th>
            <th class="sorting">
              <a
                @click="sort('email')"
                :class="this.query.sort == 'email' ? this.query.direction : ''"
                >#</a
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
            <td class="sticky-Two">
              <b class="success">{{ item.reference }}</b>
            </td>
            <td class="sticky-Three">
              <router-link
                :to="{ name: 'Edit Order', params: { id: item._id } }"
                ><b>{{ item._id }}</b></router-link
              >
            </td>
            <td class="sticky-Four">
              {{ item.currency }}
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
            <td class="sticky-Two"><b>Total:</b></td>
            <td class="sticky-Three">
              <b>{{ data.total }}</b>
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
            v-if="selected.length === 0"
            role="group"
            aria-label="Button group with nested dropdown"
          >
            <CButton color="primary" @click="newOrder"
              >New Purchase Order</CButton
            >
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
    <confirm-dialogue ref="confirmDialogue"></confirm-dialogue>
  </div>
</template>

<script>
import ConfirmDialogue from "@/components/confirm/ConfirmDialogue.vue";

export default {
  name: "OrderList",
  components: { ConfirmDialogue },
  data() {
    return {
      data: {},
      selected: [],
      allSelected: false,
      query: {
        reference: "",
        perPage: 15,
        sort: "name",
        direction: "asc",
      },
      options: [15, 20, 30, 50, 80, 100],
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    sort(field) {
      this.query.sort = field;
      if (this.query.direction === "asc") {
        this.query.direction = "desc";
      } else {
        this.query.direction = "asc";
      }
    },
    selectAll() {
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
    getData() {
      this.$http.get("orders", { params: this.query }).then((response) => {
        console.log(response.data);
        this.message = "Your payment was successful";
        this.data = response.data;
      });
    },
    setPage(u) {
      const params = new URL(u).searchParams;
      this.query.page = params.get("page");
    },
    newOrder() {
      return this.$router.push({ path: "/orders/create" });
    },
    async deleteSelected() {
      const ok = await this.$refs.confirmDialogue.show({
        title: "Remove orders",
        message: "Are you sure to want to remove the selected purchase orders?",
        okButton: "Delete Forever",
      });

      if (ok) {
        let selected = this.selected;
        let orders = this.data.data;

        this.$http
          .post("/orders/delete-selected", { selected: this.selected })
          .then((res) => {
            selected.forEach(function (key) {
              let index = orders.findIndex(function (order) {
                return order._id === key;
              });
              if (index !== -1) {
                orders.splice(index, 1);
              }
            });
            this.$store.commit("addToast", {
              color: "success",
              content: res.data.message,
            });
          });
      }
    },
  },
  watch: {
    query: {
      handler() {
        this.selected = [];
        this.allSelected = false;
        this.getData();
      },
      deep: true,
    },
  },
};
</script>

<style scoped></style>
