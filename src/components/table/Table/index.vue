<template>
  <div
    class="table-container"
    style="width: 100%; height: 550px; overflow: auto"
  >
    <div>
      <!--
      <button v-tooltip title="Hello world!" content="сщтеут5е" role="tooltip">
        I am a button
      </button>-->
      <!--
      <button
        v-popover="{
          title: 'Popover title',
          placement: 'right',
          html: true,
          src: 'https://www.freepnglogos.com/uploads/google-logo-png/google-logo-png-webinar-optimizing-for-success-google-business-webinar-13.png',
        }"
      >
        I am a button
      </button>
      -->
    </div>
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
              v-model="selectAll"
              @change="checkAll()"
            />
          </th>
          <th class="sticky-Two">Image</th>
          <th class="sticky-Three">Name</th>
          <th class="sticky-Four"></th>
          <th class="sticky-Fife">Replenishment</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Brand</th>
          <th>Total Sales</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in data.data" :key="index">
          <td class="sticky-One">
            <input
              class="form-check-input"
              type="checkbox"
              v-model="item.checked"
            />
          </td>
          <td class="sticky-Two">
            <div v-if="item.image">
              <CPopover trigger="hover" v-on:show="show(this)" ref="popover">
                <template #content>
                  <img :src="item.image" alt="" class="img-fluid" />
                </template>
                <template #toggler="{ on }">
                  <img v-on="on" :src="item.image" class="img-fluid" alt="" />
                </template>
              </CPopover>
            </div>
          </td>
          <td class="sticky-Three">
            <div>
              <b>{{ item.title }}</b>
            </div>
            <span class="small text-secondary">SKU {{ item.sku }}</span>
          </td>
          <td class="sticky-Four">
            <button
              @focus="addPopover(item._id, $event)"
              @blur="removePopover()"
              class="btn btn-sm"
            >
              <i class="icon-info-circled info"></i>
            </button>
          </td>
          <td class="sticky-Fife">61</td>
          <td>{{ item.price }}</td>
          <td>{{ item.in_stock }}</td>
          <td>{{ item.brand }}</td>
          <td>{{ item.total_sales }}</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td class="sticky-One">
            <input
              class="form-check-input"
              type="checkbox"
              @change="checkAll()"
              v-model="selectAll"
            />
          </td>
          <td class="sticky-Two"></td>
          <td class="sticky-Three">
            <b>{{ data.total }}</b> variants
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
</template>

<script>
import { Popover } from "bootstrap";
// import { Popover } from "bootstrap";
// import { Tooltip } from "bootstrap";
// import "@/assets/js/index.js";
export default {
  name: "ITable",
  props: {
    data: Object,
    test: Boolean,
  },
  data() {
    return {
      selectAll: false,
      popover: null,
    };
  },
  methods: {
    checkAll() {
      let selected = this.selectAll;
      this.data.data.map(function (item) {
        return (item.checked = selected);
      });
    },
    show(event) {
      console.log(event);
      /* this.bsPopover = new Popover(event.target, {
        placement: "left",
        trigger: "click",
      });
      this.bsPopover.show();*/
    },
    addPopover(id, event) {
      const vm = this;
      vm.popover = null;
      this.$http.get("variants/" + id + "/get-html").then((response) => {
        // this.message = "Your payment was successful";
        // this.variant = response.data;
        vm.popover = new Popover(event.target, {
          // trigger: "focus",
          content: response.data.content,
          title: "title",
          html: true,
        });
        vm.popover.show();
      });

      /*const popover = new Popover(event.target, {
        trigger: "focus",
        content: "content",
        title: "title",
      });
      this.popover = popover;*/
    },
    removePopover() {
      console.log(this.popover);
      this.popover.dispose();
      this.popover = null;
      console.log(this.popover);
    },
  },
};
</script>

<style scoped>
table {
  /*
  border-collapse: separate;
  border-spacing: 0;*/
}
table i {
  font-size: 1.2rem;
  color: #39f;
}
.table-fixed thead th {
  position: sticky;
  position: -webkit-sticky;
  top: 0;
  z-index: 999;
  background-color: #c3bebe;
  color: #fff;
}
.table-fixed td {
  white-space: nowrap;
}
.sticky-One {
  position: sticky;
  width: 26px;
  background-color: white;
  left: 0px;
}
.sticky-Two {
  position: sticky;
  left: 26px;
  width: 70px;
  background-color: white;
}
.sticky-Three {
  position: sticky;
  left: 96px;
  width: 250px;
  background-color: white;
  white-space: inherit !important;
}
.sticky-Four {
  position: sticky;
  left: 346px;
  width: 34px;
  background-color: white;
}
.sticky-Fife {
  position: sticky;
  left: 380px;
  width: 100px;
  background-color: white;
}
th.sticky-Three,
th.sticky-Two,
th.sticky-One,
th.sticky-Fife,
th.sticky-Fife {
  z-index: 1000 !important;
}
.sticky-Fife:after {
  content: "";
  display: block;
  width: 6px;
  background-image: linear-gradient(90deg, #c5b1d433 0, #c5b1d400);
  height: 100%;
  position: absolute;
  top: 0;
  right: -6px;
}
tfoot td {
  position: sticky;
  bottom: 0px;
  z-index: 1000;
  background-color: #c3bebe !important;
}
</style>
