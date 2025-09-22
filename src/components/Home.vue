<template>
  <div>
    
    <div class="container mx-auto px-2 md:px-4 py-8 md:py-16">
     
      <!-- Search and Filter -->
      <div class="mb-4 md:mb-8">
        <div class="flex flex-col md:flex-row gap-2 md:gap-4">
          <div class="flex-1 min-w-0">
            <input 
              v-model="searchQuery" 
              @input="debouncedSearch"
              type="text" 
              placeholder="ค้นหาทริป..." 
              class="input input-bordered w-full text-sm md:text-base"
              style="background-color: #E0F2FE; border-color: #3B82F6; color: #1E3A8A;"
            />
          </div>
          <div class="flex gap-1 md:gap-2 flex-wrap min-w-0">
            <select v-model="priceFilter" @change="updatePriceFilter" class="select select-bordered text-xs md:text-sm flex-shrink-1 min-w-0" style="background-color: #E0F2FE; border-color: #3B82F6; color: #1E3A8A;">
              <option value="">ราคาทั้งหมด</option>
              <option value="0-5000">ต่ำกว่า 5,000 บาท</option>
              <option value="5000-10000">5,000 - 10,000 บาท</option>
              <option value="10000-15000">10,000 - 15,000 บาท</option>
              <option value="15000+">มากกว่า 15,000 บาท</option>
            </select>
            <select v-model="durationFilter" @change="updateDurationFilter" class="select select-bordered text-xs md:text-sm flex-shrink-1 min-w-0" style="background-color: #E0F2FE; border-color: #3B82F6; color: #1E3A8A;">
              <option value="">ระยะเวลาทั้งหมด</option>
              <option value="2-3">2-3 วัน</option>
              <option value="3-4">3-4 วัน</option>
              <option value="4-5">4-5 วัน</option>
              <option value="5+">มากกว่า 5 วัน</option>
            </select>
          </div>
        </div>
        
        <!-- Month Filter List -->
        <div class="mt-3 md:mt-4">
          <h4 class="text-xs md:text-sm font-semibold mb-2 md:mb-3" style="color: #1E3A8A;">เลือกเดือนที่ต้องการเดินทาง:</h4>
          
          <!-- Desktop: Button List -->
          <div class="hidden md:flex flex-wrap gap-2">
            <div v-if="loadingMonths" class="flex items-center text-sm" style="color: #3B82F6;">
              <div class="loading loading-spinner loading-sm mr-2"></div>
              กำลังโหลดข้อมูลเดือน...
            </div>
            <button 
              v-else
              v-for="month in availableMonths" 
              :key="month.value"
              @click="toggleMonthFilter(month.value)"
              class="btn btn-sm transition-all duration-200"
              :class="monthFilter === month.value ? 'btn-active' : ''"
              :style="monthFilter === month.value ? 
                'background-color: #93C5FD; border-color: #93C5FD; color: white;' : 
                'background-color: #E0F2FE; border-color: #3B82F6; color: #1E3A8A;'"
            >
              {{ month.label }}
            </button>
            <button 
              v-if="monthFilter && !loadingMonths"
              @click="clearMonthFilter"
              class="btn btn-sm btn-outline"
              style="border-color: #3B82F6; color: #3B82F6;"
            >
              ล้างการเลือก
            </button>
          </div>
          
          <!-- Mobile: Dropdown -->
          <div class="md:hidden">
            <div v-if="loadingMonths" class="flex items-center text-sm" style="color: #3B82F6;">
              <div class="loading loading-spinner loading-sm mr-2"></div>
              กำลังโหลดข้อมูลเดือน...
            </div>
            <select 
              v-else
              v-model="monthFilter" 
              class="select select-bordered w-full text-sm" 
              style="background-color: #E0F2FE; border-color: #3B82F6; color: #1E3A8A;"
            >
              <option value="">เดือนทั้งหมด</option>
              <option v-for="month in availableMonths" :key="month.value" :value="month.value">
                {{ month.label }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <!-- Loading State with Enhanced Skeleton -->
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        <div v-for="n in 6" :key="n" class="card shadow-xl hover:shadow-2xl transition-shadow border" style="background-color: #E0F2FE; border-color: #3B82F6;">
          <!-- Image Skeleton with shimmer effect -->
          <div class="skeleton-gradient h-40 md:h-48 w-full rounded-t-lg"></div>
          
          <div class="card-body p-3 md:p-6">
            <!-- Title Skeleton -->
            <div class="skeleton h-6 w-3/4 mb-2 rounded"></div>
            
            <!-- Description Skeleton -->
            <div class="space-y-2 mb-4">
              <div class="skeleton h-4 w-full rounded"></div>
              <div class="skeleton h-4 w-2/3 rounded"></div>
            </div>
            
            <!-- Details Skeleton with icons -->
            <div class="space-y-3">
              <div class="flex items-center">
                <div class="skeleton h-4 w-4 mr-2 rounded-full"></div>
                <div class="skeleton h-4 w-20 rounded"></div>
              </div>
              <div class="flex items-center">
                <div class="skeleton h-4 w-4 mr-2 rounded-full"></div>
                <div class="skeleton h-4 w-16 rounded"></div>
              </div>
              <div class="flex items-center">
                <div class="skeleton h-4 w-4 mr-2 rounded-full"></div>
                <div class="skeleton h-4 w-24 rounded"></div>
              </div>
            </div>
            
            <!-- Price and Button Skeleton -->
            <div class="card-actions justify-between items-center mt-6">
              <div class="skeleton h-6 w-20 rounded"></div>
              <div class="skeleton h-10 w-24 rounded-lg"></div>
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

      <!-- Trips Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        <div v-for="trip in filteredTrips" :key="trip.id" class="card shadow-xl hover:shadow-2xl transition-shadow border" style="background-color: #E0F2FE; border-color: #3B82F6;">
          <figure>
            <img :src="trip.cover_image || trip.sample_images?.[0] || '/placeholder-trip.jpg'" :alt="trip.name" class="w-full h-40 md:h-48 object-cover" />
          </figure>
          <div class="card-body p-3 md:p-6">
            <h2 class="card-title text-base md:text-lg" style="color: #1E3A8A;">{{ trip.name }}</h2>
            <p class="text-sm md:text-base" style="color: #3B82F6;">{{ trip.description }}</p>
            <div class="flex items-center text-xs md:text-sm mb-1 md:mb-2" style="color: #60A5FA;">
              <svg class="w-3 h-3 md:w-4 md:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              {{ trip.location }}
            </div>
            <div class="flex items-center text-xs md:text-sm mb-1 md:mb-2" style="color: #60A5FA;">
              <svg class="w-3 h-3 md:w-4 md:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              {{ trip.duration_range?.formatted || 'ไม่ระบุ' }}
            </div>
            <div v-if="trip.next_departure" class="flex items-center text-xs md:text-sm mb-1 md:mb-2" style="color: #60A5FA;">
              <svg class="w-3 h-3 md:w-4 md:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              ออกเดินทาง: {{ formatDate(trip.next_departure) }}
            </div>
            <div v-if="trip.schedules_count" class="flex items-center text-xs md:text-sm mb-2 md:mb-2" style="color: #60A5FA;">
              <svg class="w-3 h-3 md:w-4 md:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              {{ trip.schedules_count }} รอบ
            </div>
            <div class="card-actions justify-between items-center">
              <div class="text-lg md:text-2xl font-bold" style="color: #1E3A8A;">
                {{ trip.price_range?.formatted || 'ไม่ระบุราคา' }}
              </div>
              <router-link :to="`/trip/${trip.id}`" class="btn btn-sm md:btn-md text-white text-xs md:text-sm" style="background-color: #93C5FD; border-color: #93C5FD;">
                ดูรายละเอียด
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div v-if="!loading && !error && filteredTrips.length === 0" class="text-center py-16">
        <div class="text-6xl mb-4">🔍</div>
        <h3 class="text-2xl font-bold mb-2" style="color: #1E3A8A;">ไม่พบทริปที่ค้นหา</h3>
        <p style="color: #3B82F6;">ลองเปลี่ยนคำค้นหาหรือตัวกรองดูครับ</p>
        <button @click="resetFilters" class="btn btn-outline mt-4">รีเซ็ตตัวกรอง</button>
      </div>
    </div>

    <!-- Features Section -->
    <div class="py-8 md:py-16" style="background-color: #60A5FA;">
      <div class="container mx-auto px-2 md:px-4">
        <div class="text-center mb-8 md:mb-12">
          <h2 class="text-2xl md:text-4xl font-bold mb-2 md:mb-4" style="color: #1E3A8A;">ทำไมต้องเลือกเรา</h2>
          <p class="text-sm md:text-lg" style="color: #3B82F6;">บริการที่คุณไว้วางใจได้</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div class="text-center">
            <div class="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4" style="background-color: #93C5FD;">
              <svg class="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg md:text-xl font-bold mb-2" style="color: #1E3A8A;">ราคาดีที่สุด</h3>
            <p class="text-sm md:text-base" style="color: #3B82F6;">ราคาที่คุ้มค่าที่สุดในตลาด</p>
          </div>

          <div class="text-center">
            <div class="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4" style="background-color: #93C5FD;">
              <svg class="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg md:text-xl font-bold mb-2" style="color: #1E3A8A;">บริการ 24 ชั่วโมง</h3>
            <p class="text-sm md:text-base" style="color: #3B82F6;">พร้อมให้บริการคุณตลอด 24 ชั่วโมง</p>
          </div>

          <div class="text-center">
            <div class="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4" style="background-color: #93C5FD;">
              <svg class="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg md:text-xl font-bold mb-2" style="color: #1E3A8A;">ประสบการณ์ยอดเยี่ยม</h3>
            <p class="text-sm md:text-base" style="color: #3B82F6;">ทริปที่สร้างความประทับใจให้คุณ</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Company Info Dialog -->
  <div v-if="showCompanyDialog" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" @click="closeCompanyDialog">
    <div class="relative max-w-lg md:max-w-2xl w-full mx-4 bg-white rounded-lg shadow-xl" @click.stop>
      <!-- Close Button -->
      <button 
        @click="closeCompanyDialog"
        class="absolute -top-2 -right-2 z-10 w-10 h-10 rounded-full bg-gray-100 shadow-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
      >
        <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
      
      <!-- Dialog Content -->
      <div class="p-6">
        <!-- Logo and Company Name -->
        <div class="text-center mb-6">
          <div class="w-48 h-48 md:w-[500px] md:h-[500px] mx-auto mb-4 flex items-center justify-center rounded-lg" style="background-color: #93C5FD;">
            <img v-if="webConfig?.logo_url" :src="webConfig.logo_url" :alt="webConfig.site_name" class="w-44 h-44 md:w-[480px] md:h-[480px] object-contain" />
            <span v-else class="text-8xl md:text-[400px]">🏖️</span>
          </div>
          <h2 class="text-2xl font-bold mb-2" style="color: #1E3A8A;">{{ webConfig?.site_name || 'จองทริป' }}</h2>
          <p v-if="webConfig?.site_description" class="text-gray-600">{{ webConfig.site_description }}</p>
        </div>

        <!-- License Number -->
        <div v-if="webConfig?.license_number" class="bg-gray-50 rounded-lg p-4 mb-4">
          <div class="flex items-center">
            <svg class="w-6 h-6 mr-3" style="color: #3B82F6;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <h3 class="font-semibold text-gray-800">เลขที่ใบอนุญาต</h3>
              <p class="text-gray-600">{{ webConfig.license_number }}</p>
            </div>
          </div>
        </div>

        <!-- Contact Info -->
        <div v-if="webConfig?.contact_phone || webConfig?.contact_email" class="space-y-3">
          <div v-if="webConfig?.contact_phone" class="flex items-center">
            <svg class="w-5 h-5 mr-3" style="color: #3B82F6;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            <span class="text-gray-700">{{ webConfig.contact_phone }}</span>
          </div>
          <div v-if="webConfig?.contact_email" class="flex items-center">
            <svg class="w-5 h-5 mr-3" style="color: #3B82F6;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            <span class="text-gray-700">{{ webConfig.contact_email }}</span>
          </div>
        </div>

        <!-- Close Button -->
        <div class="mt-6 text-center">
          <button @click="closeCompanyDialog" class="btn w-full" style="background-color: #3B82F6; color: white;">
            ปิด
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useWebConfig } from '../composables/useWebConfig'
import { useTripsApi } from '../composables/useTripsApi'

export default {
  name: 'Home',
  setup() {
    const { webConfig } = useWebConfig()
    const { 
      trips, 
      loading, 
      error, 
      searchParams, 
      searchTrips, 
      resetSearchParams, 
      getFeaturedTrips 
    } = useTripsApi()
    
    return { 
      webConfig,
      trips,
      loading,
      error,
      searchParams,
      searchTrips,
      resetSearchParams,
      getFeaturedTrips
    }
  },
  data() {
    return {
      searchQuery: '',
      priceFilter: '',
      durationFilter: '',
      monthFilter: '',
      availableMonths: [],
      showCompanyDialog: false,
      availableMonthsData: null,
      loadingMonths: false,
      searchTimeout: null
    }
  },
  computed: {
    filteredTrips() {
      // ใช้ trips จาก API โดยตรง ไม่ต้อง filter อีก
      return this.trips
    }
  },
  async mounted() {
    await this.loadTrips()
    this.fetchAvailableMonths()
    // แสดง dialog ทุกครั้งที่เข้าเว็บ
    this.showCompanyDialog = true
    
    // ฟัง event จาก navbar
    window.addEventListener('openCompanyDialog', this.openCompanyDialog)
  },
  beforeUnmount() {
    // ลบ event listener
    window.removeEventListener('openCompanyDialog', this.openCompanyDialog)
  },
  methods: {
    async loadTrips() {
      try {
        // ใช้ getFeaturedTrips เพื่อโหลดทริปแนะนำ
        await this.getFeaturedTrips()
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
        this.searchTrips({
          search: this.searchQuery,
          month: this.monthFilter ? this.monthFilter.split('-')[1] : '',
          year: this.monthFilter ? this.monthFilter.split('-')[0] : ''
        })
      }, 500) // 500ms delay
    },
    updatePriceFilter() {
      if (this.priceFilter) {
        const [min, max] = this.priceFilter.split('-')
        this.searchParams.min_price = min
        this.searchParams.max_price = max === '+' ? '' : max
      } else {
        this.searchParams.min_price = ''
        this.searchParams.max_price = ''
      }
      this.searchTrips()
    },
    updateDurationFilter() {
      if (this.durationFilter) {
        const [min, max] = this.durationFilter.split('-')
        this.searchParams.min_days = min
        this.searchParams.max_days = max === '+' ? '' : max
      } else {
        this.searchParams.min_days = ''
        this.searchParams.max_days = ''
      }
      this.searchTrips()
    },
    async fetchAvailableMonths() {
      this.loadingMonths = true
      try {
        const response = await fetch('http://127.0.0.1:8000/api/trips/available-months')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const result = await response.json()
        
        if (result.success) {
          this.availableMonthsData = result.data
          this.processAvailableMonths()
        } else {
          throw new Error(result.message || 'ไม่สามารถดึงข้อมูลได้')
        }
      } catch (error) {
        console.error('Error fetching available months:', error)
        // Fallback to local data
        this.generateAvailableMonths()
      } finally {
        this.loadingMonths = false
      }
    },
    processAvailableMonths() {
      if (!this.availableMonthsData) return
      
      this.availableMonths = []
      
      // Process each year
      Object.values(this.availableMonthsData).forEach(yearData => {
        yearData.months.forEach(monthData => {
          this.availableMonths.push({
            value: `${yearData.year}-${monthData.month.toString().padStart(2, '0')}`,
            label: `${monthData.month_name_thai} ${yearData.year} (${monthData.count} ทริป)`,
            year: yearData.year,
            month: monthData.month,
            monthName: monthData.month_name_thai,
            count: monthData.count
          })
        })
      })
      
      // Sort by year and month
      this.availableMonths.sort((a, b) => {
        if (a.year !== b.year) return a.year - b.year
        return a.month - b.month
      })
    },
    generateAvailableMonths() {
      const months = [
        'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
        'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
      ]
      
      const currentDate = new Date()
      const currentYear = currentDate.getFullYear()
      const currentMonth = currentDate.getMonth() + 1 // getMonth() returns 0-11
      
      this.availableMonths = []
      
      // Generate months starting from current month
      for (let i = 0; i < 12; i++) {
        const monthIndex = (currentMonth - 1 + i) % 12
        const year = currentYear + Math.floor((currentMonth - 1 + i) / 12)
        const monthName = months[monthIndex]
        
        this.availableMonths.push({
          value: `${year}-${monthIndex + 1}`,
          label: `${monthName} ${year + 543}` // Convert to Buddhist year
        })
      }
    },
    toggleMonthFilter(monthValue) {
      if (this.monthFilter === monthValue) {
        this.monthFilter = ''
      } else {
        this.monthFilter = monthValue
      }
    },
    clearMonthFilter() {
      this.monthFilter = ''
    },
    async resetFilters() {
      this.priceFilter = ''
      this.durationFilter = ''
      this.monthFilter = ''
      this.searchQuery = ''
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
    },
    openCompanyDialog() {
      this.showCompanyDialog = true
    },
    closeCompanyDialog() {
      this.showCompanyDialog = false
    }
  }
}

</script>

<style scoped>
/* Enhanced Skeleton Loading Animation */
@keyframes shimmer {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
}

.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200px 100%;
  animation: shimmer 1.5s infinite;
}

.skeleton-gradient {
  background: linear-gradient(90deg, #e0f2fe 25%, #93c5fd 50%, #e0f2fe 75%);
  background-size: 200px 100%;
  animation: shimmer 1.5s infinite;
}
</style>