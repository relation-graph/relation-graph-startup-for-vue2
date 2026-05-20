<template>
  <div v-if="node.id === '2'" class="custom-root-node my-node-animation-01">
    <div class="custom-root-label">
      {{ node.text }}
    </div>
  </div>

  <div v-else class="custom-normal-node">
    <Icon :icon="getIconName()" :width="30" :height="30" />
    <div class="my-node-text">
      {{ node.text }}
    </div>
  </div>
</template>

<script>
import { Icon } from '@iconify/vue2';
import './node-animations.scss';

export default {
  name: 'CustomNode',
  components: {
    Icon
  },
  props: {
    node: {
      type: Object,
      required: true
    },
    checked: {
      type: Boolean,
      default: false
    },
    dragging: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    getIconName() {
      const iconName = this.node.data ? this.node.data.myicon : null;
      switch (iconName) {
        case 'desktop':
          return 'lucide:monitor';
        case 'burger':
          return 'lucide:sandwich';
        case 'delivery_truck':
          return 'lucide:truck';
        case 'fries':
          return 'lucide:utensils';
        case 'football':
          return 'lucide:trophy';
        default:
          return 'lucide:help-circle';
      }
    }
  }
};
</script>

