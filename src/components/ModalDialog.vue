<template>
  <Transition name="modal">
    <div v-if="show" class="modal-mask">
      <div class="modal-wrapper">
        <div class="modal-container">
          <div class="modal-content">
            <div class="modal-header">
              <CNav variant="pills" role="tablist">
                <CNavItem>
                  <CNavLink
                    href="javascript:void(0);"
                    :active="tabPanePillsActiveKey === 1"
                    @click="
                      () => {
                        tabPanePillsActiveKey = 1;
                      }
                    "
                  >
                    First
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink
                    href="javascript:void(0);"
                    :active="tabPanePillsActiveKey === 2"
                    @click="
                      () => {
                        tabPanePillsActiveKey = 2;
                      }
                    "
                  >
                    Second
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink
                    href="javascript:void(0);"
                    :active="tabPanePillsActiveKey === 3"
                    @click="
                      () => {
                        tabPanePillsActiveKey = 3;
                      }
                    "
                  >
                    Third
                  </CNavLink>
                </CNavItem>
                <CDropdown variant="nav-item">
                  <CDropdownToggle color="primary" href="javascript:void(0);"
                    >More</CDropdownToggle
                  >
                  <CDropdownMenu>
                    <CDropdownItem
                      href="javascript:void(0);"
                      :active="tabPanePillsActiveKey === 4"
                      @click="
                        () => {
                          tabPanePillsActiveKey = 4;
                        }
                      "
                      >Fourth</CDropdownItem
                    >
                    <CDropdownItem
                      :active="tabPanePillsActiveKey === 5"
                      href="javascript:void(0);"
                      @click="
                        () => {
                          tabPanePillsActiveKey = 5;
                        }
                      "
                      >Fifth</CDropdownItem
                    >
                  </CDropdownMenu>
                </CDropdown>
              </CNav>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                @click="$emit('close')"
              ></button>
            </div>
            <div class="modal-body">
              <CTabContent>
                <CTabPane
                  role="tabpanel"
                  aria-labelledby="home-tab"
                  :visible="tabPanePillsActiveKey === 1"
                >
                  <h3>{{ variant.title }}</h3>
                  <highcharts :options="chartOptions"></highcharts>
                </CTabPane>
                <CTabPane
                  role="tabpanel"
                  aria-labelledby="profile-tab"
                  :visible="tabPanePillsActiveKey === 2"
                >
                  Food truck fixie locavore, accusamus mcsweeney's marfa nulla
                  single-origin coffee squid. Exercitation +1 labore velit, blog
                  sartorial PBR leggings next level wes anderson artisan four
                  loko farm-to-table craft beer twee. Qui photo booth
                  letterpress, commodo enim craft beer mlkshk aliquip jean
                  shorts ullamco ad vinyl cillum PBR. Homo nostrud organic,
                  assumenda labore aesthetic magna delectus mollit. Keytar
                  helvetica VHS salvia yr, vero magna velit sapiente labore
                  stumptown. Vegan fanny pack odio cillum wes anderson 8-bit,
                  sustainable jean shorts beard ut DIY ethical culpa terry
                  richardson biodiesel. Art party scenester stumptown, tumblr
                  butcher vero sint qui sapiente accusamus tattooed echo park.
                </CTabPane>
                <CTabPane
                  role="tabpanel"
                  aria-labelledby="contact-tab"
                  :visible="tabPanePillsActiveKey === 3"
                >
                  Etsy mixtape wayfarers, ethical wes anderson tofu before they
                  sold out mcsweeney's organic lomo retro fanny pack lo-fi
                  farm-to-table readymade. Messenger bag gentrify pitchfork
                  tattooed craft beer, iphone skateboard locavore carles etsy
                  salvia banksy hoodie helvetica. DIY synth PBR banksy irony.
                  Leggings gentrify squid 8-bit cred pitchfork. Williamsburg
                  banh mi whatever gluten-free, carles pitchfork biodiesel fixie
                  etsy retro mlkshk vice blog. Scenester cred you probably
                  haven't heard of them, vinyl craft beer blog stumptown.
                  Pitchfork sustainable tofu synth chambray yr.
                </CTabPane>
                <CTabPane
                  role="tabpanel"
                  aria-labelledby="contact-tab"
                  :visible="tabPanePillsActiveKey === 4"
                >
                  4
                </CTabPane>
                <CTabPane
                  role="tabpanel"
                  aria-labelledby="contact-tab"
                  :visible="tabPanePillsActiveKey === 5"
                >
                  5
                </CTabPane>
              </CTabContent>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
                @click="$emit('close')"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script>
import { Chart } from "highcharts-vue";
export default {
  name: "ModalDialog",
  components: {
    highcharts: Chart,
    //CDropdown,
  },
  data() {
    return {
      tabPanePillsActiveKey: 1,
      chartOptions: {
        xAxis: {
          type: "datetime",
        },
        series: [
          {
            name: "stock",
            data: [1, 2, 3],
          },
          {
            name: "cost",
            data: [5, 6, 4],
          },
        ],
      },
    };
  },
  props: {
    show: Boolean,
    variant: Object,
  },
};
</script>

<style scoped>
.modal-mask {
  position: fixed;
  z-index: 9998;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: table;
  transition: opacity 0.3s ease;
}

.modal-wrapper {
  display: table-cell;
  /*vertical-align: middle;*/
}

.modal-container {
  width: 98%;
  margin: 20px auto;
  padding: 20px 30px;
  background-color: #fff;
  border-radius: 2px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.33);
  transition: all 0.3s ease;
}

.modal-header h3 {
  margin-top: 0;
  color: #42b983;
}

.modal-body {
  margin: 20px 0;
}

.modal-default-button {
  float: right;
}

.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  -webkit-transform: scale(1.1);
  transform: scale(1.1);
}
</style>
