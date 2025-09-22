import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

// Import components
import Home from './components/Home.vue'
import Trips from './components/Trips.vue'
import TripDetail from './components/TripDetail.vue'
import BookingSuccess from './components/BookingSuccess.vue'

// Router configuration
const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/trips', name: 'Trips', component: Trips },
  { path: '/trip/:id', name: 'TripDetail', component: TripDetail },
  { path: '/booking-success', name: 'BookingSuccess', component: BookingSuccess }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
