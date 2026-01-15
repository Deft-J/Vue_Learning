import Vue from 'vue'
import App from './App.vue'
import './styles/base.css' 
import './styles/common.css' 
import './assets/iconfont/iconfont.css' 

import BaseGoodsItem from './components/BaseGoodsItem'
import BaseBrandItem from './components/BaseBrandItem'
Vue.component('BaseGoodsItem', BaseGoodsItem)
Vue.component('BaseBrandItem', BaseBrandItem)

Vue.config.productionTip = false

new Vue({
  render: h => h(App),
}).$mount('#app')
