<template>
  <div>
    <button type="button" class="btn" @click="showModal">Open Modal!</button>

    <Modal v-show="isModalVisible" @close="closeModal">
      <template v-slot:header>
        {{ slotPropsObject.propName }}
      </template>
    </Modal>
  </div>
</template>

<script>
import Modal from "@/components/tests/TestModal.vue";
//import axios from "axios";
export default {
  name: "VariantView",
  components: {
    Modal,
  },
  data() {
    return {
      isModalVisible: false,
      greetingMessage: "test",
      slotPropsObject: {
        propName: "PropTitle",
      },
      variant: null,
      errors: [],
      id: "c3727_112-77",
    };
  },

  mounted() {
    // eslint-disable-next-line no-undef
    this.$http
      .get("/variants/" + this.id)
      .then((response) => (this.variant = response.data));
  },
  methods: {
    showModal() {
      this.isModalVisible = true;
    },
    closeModal() {
      this.isModalVisible = false;
    },
  },
  /*
  created() {
    this.fetchData();
  },
  methods: {
    async fetchData() {
      this.variant = await (await fetch(url)).json();
    },
  },*/
  /*
  async created() {
    try {
      const response = await this.$http.get("/variants/" + this.id);
      this.variant = response.data;
    } catch (e) {
      this.errors.push(e);
    }
  },*/
};
</script>

<style scoped></style>
