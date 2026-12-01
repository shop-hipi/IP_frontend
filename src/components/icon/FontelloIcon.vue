<script>
import { h } from "vue";
export default {
  name: "FIcon",
  props: {
    icon: String,
  },
  render() {
    return h("i", { class: this.icon });
  },
};
</script>
