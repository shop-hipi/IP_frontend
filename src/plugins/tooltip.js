import { Tooltip } from "bootstrap";
export const tooltip = {
  mounted: (el) => new Tooltip(el),
};
/*const tooltip = {
  mounted(el) {
    const tooltip = new Tooltip(el);
  },
};*/
export default {
  directives: {
    tooltip,
  },
};
