<template>
  <div name="Datatable">
    <div>header</div>
    <ITable class="table-hover" />
    <div>footer</div>
  </div>
</template>

<script>
import ITable from "./Table/index.vue";
export default {
  name: "DataTable",
  components: { ITable },
};
</script>

<style scoped></style>
