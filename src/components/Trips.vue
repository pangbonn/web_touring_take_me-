<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Header -->
    <div class="text-center mb-12">
      <h1 class="text-4xl font-bold mb-4">ทริปทั้งหมด</h1>
      <p class="text-lg text-gray-600">เลือกทริปที่คุณต้องการ</p>
    </div>

    <!-- Loading State with Skeleton -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div v-for="n in 9" :key="n" class="card bg-base-100 shadow-xl">
        <!-- Image Skeleton -->
        <div class="skeleton h-48 w-full"></div>
        <div class="card-body">
          <!-- Title Skeleton -->
          <div class="skeleton h-6 w-3/4 mb-2"></div>
          <!-- Description Skeleton -->
          <div class="skeleton h-4 w-full mb-1"></div>
          <div class="skeleton h-4 w-2/3 mb-4"></div>
          
          <!-- Details Skeleton -->
          <div class="space-y-2">
            <div class="flex items-center">
              <div class="skeleton h-4 w-4 mr-2"></div>
              <div class="skeleton h-4 w-20"></div>
            </div>
            <div class="flex items-center">
              <div class="skeleton h-4 w-4 mr-2"></div>
              <div class="skeleton h-4 w-16"></div>
            </div>
            <div class="flex items-center">
              <div class="skeleton h-4 w-4 mr-2"></div>
              <div class="skeleton h-4 w-24"></div>
            </div>
          </div>
          
          <!-- Price and Button Skeleton -->
          <div class="card-actions justify-between items-center mt-4">
            <div class="skeleton h-6 w-20"></div>
            <div class="skeleton h-10 w-24"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="text-center py-16">
      <div class="text-6xl mb-4">⚠️</div>
      <h3 class="text-xl font-bold mb-2" style="color: #DC2626;">เกิดข้อผิดพลาด</h3>
      <p class="text-gray-600 mb-4">{{ error }}</p>
      <button @click="loadTrips" class="btn" style="background-color: #3B82F6; color: white;">
        ลองใหม่
      </button>
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Search and Filter -->
      <div class="mb-8">
        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1">
            <input 
              v-model="searchParams.search" 
              @input="debouncedSearch"
              type="text" 
              placeholder="ค้นหาทริป..." 
              class="input input-bordered w-full"
            />
          </div>
          <div class="flex gap-2">
            <select v-model="searchParams.location" @change="loadTrips" class="select select-bordered">
              <option value="">ทุกสถานที่</option>
              <option value="เกาะสมุย">เกาะสมุย</option>
              <option value="เชียงใหม่">เชียงใหม่</option>
              <option value="ภูเก็ต">ภูเก็ต</option>
              <option value="กรุงเทพฯ">กรุงเทพฯ</option>
              <option value="เกาะช้าง">เกาะช้าง</option>
              <option value="เชียงราย">เชียงราย</option>
            </select>
            <select v-model="priceRange" @change="updatePriceFilter" class="select select-bordered">
              <option value="">ราคาทั้งหมด</option>
              <option value="0-5000">ต่ำกว่า 5,000 บาท</option>
              <option value="5000-10000">5,000 - 10,000 บาท</option>
              <option value="10000-15000">10,000 - 15,000 บาท</option>
              <option value="15000+">มากกว่า 15,000 บาท</option>
            </select>
            <select v-model="durationRange" @change="updateDurationFilter" class="select select-bordered">
              <option value="">ระยะเวลาทั้งหมด</option>
              <option value="2-3">2-3 วัน</option>
              <option value="3-4">3-4 วัน</option>
              <option value="4-5">4-5 วัน</option>
              <option value="5+">มากกว่า 5 วัน</option>
            </select>
            <select v-model="searchParams.sort_by" @change="loadTrips" class="select select-bordered">
              <option value="created_at">เรียงตามวันที่สร้าง</option>
              <option value="name">เรียงตามชื่อ</option>
              <option value="location">เรียงตามสถานที่</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Trips Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="trip in trips" :key="trip.id" class="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
          <figure>
            <img :src="trip.cover_image || trip.sample_images?.[0] || '/placeholder-trip.jpg'" :alt="trip.name" class="w-full h-48 object-cover" />
          </figure>
          <div class="card-body">
            <h2 class="card-title">{{ trip.name }}</h2>
            <p class="text-gray-600">{{ trip.description }}</p>
            
            <div class="space-y-2">
              <div class="flex items-center text-sm text-gray-500">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                {{ trip.location }}
              </div>
              
              <div class="flex items-center text-sm text-gray-500">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                {{ trip.duration_range?.formatted || 'ไม่ระบุ' }}
              </div>

              <div v-if="trip.next_departure" class="flex items-center text-sm text-gray-500">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                ออกเดินทาง: {{ formatDate(trip.next_departure) }}
              </div>

              <div v-if="trip.schedules_count" class="flex items-center text-sm text-gray-500">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                </svg>
                {{ trip.schedules_count }} รอบ
              </div>
            </div>

            <div class="card-actions justify-between items-center mt-4">
              <div class="text-2xl font-bold text-primary">
                {{ trip.price_range?.formatted || 'ไม่ระบุราคา' }}
              </div>
              <router-link :to="`/trip/${trip.id}`" class="btn btn-primary">
                ดูรายละเอียด
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="meta && meta.last_page > 1" class="flex justify-center mt-8">
        <div class="btn-group">
          <button 
            @click="changePage(meta.current_page - 1)" 
            :disabled="meta.current_page <= 1"
            class="btn btn-outline"
          >
            «
          </button>
          
          <button 
            v-for="page in visiblePages" 
            :key="page"
            @click="changePage(page)"
            :class="['btn', page === meta.current_page ? 'btn-active' : 'btn-outline']"
          >
            {{ page }}
          </button>
          
          <button 
            @click="changePage(meta.current_page + 1)" 
            :disabled="meta.current_page >= meta.last_page"
            class="btn btn-outline"
          >
            »
          </button>
        </div>
      </div>

      <!-- No Results -->
      <div v-if="trips.length === 0 && !loading" class="text-center py-16">
        <div class="text-6xl mb-4">🔍</div>
        <h3 class="text-2xl font-bold mb-2">ไม่พบทริปที่ค้นหา</h3>
        <p class="text-gray-600">ลองเปลี่ยนคำค้นหาหรือตัวกรองดูครับ</p>
        <button @click="resetFilters" class="btn btn-outline mt-4">รีเซ็ตตัวกรอง</button>
      </div>
    </div>
  </div>
</template>

<script>
import { useTripsApi } from '../composables/useTripsApi'

export default {
  name: 'Trips',
  setup() {
    const { 
      trips, 
      loading, 
      error, 
      meta, 
      searchParams, 
      searchTrips, 
      resetSearchParams, 
      changePage 
    } = useTripsApi()

    return {
      trips,
      loading,
      error,
      meta,
      searchParams,
      searchTrips,
      resetSearchParams,
      changePage
    }
  },
  data() {
    return {
      priceRange: '',
      durationRange: '',
      searchTimeout: null
    }
  },
  computed: {
    visiblePages() {
      if (!this.meta) return []
      
      const current = this.meta.current_page
      const last = this.meta.last_page
      const pages = []
      
      // แสดงหน้า 5 หน้าต่อครั้ง
      const start = Math.max(1, current - 2)
      const end = Math.min(last, current + 2)
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      
      return pages
    }
  },
  async mounted() {
    await this.loadTrips()
  },
  methods: {
    async loadTrips() {
      try {
        await this.searchTrips()
      } catch (err) {
        console.error('Error loading trips:', err)
      }
    },
    debouncedSearch() {
      // Clear existing timeout
      if (this.searchTimeout) {
        clearTimeout(this.searchTimeout)
      }
      
      // Set new timeout
      this.searchTimeout = setTimeout(() => {
        this.loadTrips()
      }, 500) // 500ms delay
    },
    updatePriceFilter() {
      if (this.priceRange) {
        const [min, max] = this.priceRange.split('-')
        this.searchParams.min_price = min
        this.searchParams.max_price = max === '+' ? '' : max
      } else {
        this.searchParams.min_price = ''
        this.searchParams.max_price = ''
      }
      this.loadTrips()
    },
    updateDurationFilter() {
      if (this.durationRange) {
        const [min, max] = this.durationRange.split('-')
        this.searchParams.min_days = min
        this.searchParams.max_days = max === '+' ? '' : max
      } else {
        this.searchParams.min_days = ''
        this.searchParams.max_days = ''
      }
      this.loadTrips()
    },
    async resetFilters() {
      this.priceRange = ''
      this.durationRange = ''
      this.resetSearchParams()
      await this.loadTrips()
    },
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }
  }
}
</script>
