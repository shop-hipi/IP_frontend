<template>
  <div class="row">
    <div class="col">
      <Teleport to="body">
        <!-- use the modal component, pass in the prop -->
        <modal-dialog
          :show="showModal"
          :variant="variant"
          @close="showModal = false"
        >
        </modal-dialog>
      </Teleport>
      <CButton
        color="primary"
        @click="
          () => {
            visibleLiveDemo = true;
          }
        "
        >Launch demo modal</CButton
      >
      <CModal
        :visible="visibleLiveDemo"
        fullscreen="xxl"
        @close="
          () => {
            visibleLiveDemo = false;
          }
        "
      >
        <CModalHeader>
          <CModalTitle>Modal title</CModalTitle>
        </CModalHeader>
        <CModalBody>Woohoo, you're reading this text in a modal!</CModalBody>
        <CModalFooter>
          <CButton
            color="secondary"
            @click="
              () => {
                visibleLiveDemo = false;
              }
            "
          >
            Close
          </CButton>
          <CButton color="primary">Save changes</CButton>
        </CModalFooter>
      </CModal>
      <div class="card">
        <div class="card-header">Variants list</div>
        <div class="card-body">
          <table class="table text-center">
            <thead>
              <tr>
                <th scope="col" width="100px">Image</th>
                <th scope="col">Title</th>
                <th scope="col">SKU</th>
                <th scope="col">Price</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(variant, index) in variants.data" :key="index">
                <th>
                  <!-- <img :src="variant.image" class="img-fluid" />-->
                </th>
                <td>{{ variant.title }}</td>
                <td>{{ variant.sku }}</td>
                <td>{{ variant.price }}</td>

                <td>
                  <button
                    class="btn btn-outline-info btn-sm me-1"
                    @click="openModal(variant._id)"
                  >
                    <CIcon icon="cil-chart-line" />
                  </button>
                  <button class="btn btn-outline-danger btn-sm">
                    <CIcon icon="cil-trash" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <!--
    <CPopover
      title="Popover title"
      content="And here\’s some amazing content. It’s very engaging. Right?"
      placement="bottom"
    >
      <template #content>
        <img
          src="https://www.logodesign.net/images/nature-logo.png"
          alt=""
          class="img-fluid"
        />
      </template>
      <template #toggler="{ on }">
        <img
          v-on="on"
          src="https://www.logodesign.net/images/nature-logo.png"
          width="100px"
          class="img-fluid"
        />
      </template>
    </CPopover>
    -->
  </div>
</template>
<script>
import ModalDialog from "@/components/ModalDialog";
export default {
  name: "VariantsView",
  components: {
    ModalDialog,
  },
  data() {
    return {
      message: "",
      variants: {},
      showModal: false,
      variant: {},
      visibleLiveDemo: false,
    };
  },
  mounted() {
    this.getVariants();
  },
  methods: {
    getVariants() {
      this.$http.get("variants").then((response) => {
        console.log(response);
        this.message = "Your payment was successful";
        this.variants = response.data;
      });
    },
    openModal(id) {
      this.$http.get("variants/" + id).then((response) => {
        console.log(response);
        this.message = "Your payment was successful";
        this.variant = response.data;
      });
      this.showModal = true;
    },
  },
};
</script>

<style scoped>
th,
td {
  text-align: left;
}
</style>
