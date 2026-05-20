import Vue from 'vue';
import '@relation-graph/vue2/style.css';
import App from './App.vue';
import './style.css';

Vue.config.productionTip = false;

new Vue({
  render: h => h(App)
}).$mount('#app');

