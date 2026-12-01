import { Popover } from "bootstrap";
export const popover = {
  mounted: function (el, data) {
    console.log(data);
    const options = {
      title: data.value.title,
      placement: data.value.placement,
      content: `<img src='${data.value.src}' class='img-fluid'/>`,
      //'<img src='${data.value.src}' class='img-fluid'/>",
      html: data.value.html,
      trigger: "focus",
    };
    return new Popover(el, options);
  },
  methods: {
    show() {
      console.log("show");
    },
  },
};
export default {
  directives: {
    popover,
  },
};
