<script>
import { RGProvider } from '@relation-graph/vue2';
import MyGraph from './MyGraph.vue';

export default {
  name: 'App',
  components: {
    RGProvider,
    MyGraph
  }
};
</script>

<template>
  <RGProvider>
    <MyGraph />
  </RGProvider>
</template>

