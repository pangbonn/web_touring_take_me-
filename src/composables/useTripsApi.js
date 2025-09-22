import { ref, reactive } from 'vue'

// API Base URL - เปลี่ยนตาม environment ของคุณ
const API_BASE_URL = 'http://127.0.0.1:8000/api'

export function useTripsApi() {
  const trips = ref([])
  const loading = ref(false)
  const error = ref(null)
  const meta = ref(null)
  
  // Search parameters
  const searchParams = reactive({
    search: '',
    location: '',
    min_price: '',
    max_price: '',
    min_days: '',
    max_days: '',
    month: '',
    year: '',
    start_date: '',
    end_date: '',
    show_schedule: '',
    sort_by: 'created_at',
    sort_order: 'desc',
    per_page: 15,
    page: 1
  })

  // สร้าง query string จาก parameters
  const buildQueryString = (params) => {
    const queryParams = new URLSearchParams()
    
    Object.keys(params).forEach(key => {
      if (params[key] !== '' && params[key] !== null && params[key] !== undefined) {
        queryParams.append(key, params[key])
      }
    })
    
    return queryParams.toString()
  }

  // ค้นหาทริป
  const searchTrips = async (customParams = {}) => {
    loading.value = true
    error.value = null
    
    try {
      // รวม parameters ที่ส่งมา
      const params = { ...searchParams, ...customParams }
      const queryString = buildQueryString(params)
      
      const response = await fetch(`${API_BASE_URL}/trips/search?${queryString}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      
      if (result.success) {
        trips.value = result.data
        meta.value = result.meta
        return result
      } else {
        throw new Error(result.message || 'เกิดข้อผิดพลาดในการค้นหาทริป')
      }
      
    } catch (err) {
      error.value = err.message
      console.error('Error searching trips:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // ค้นหาทริปด้วย ID
  const getTripById = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetch(`${API_BASE_URL}/trips/${id}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      
      if (result.success) {
        return result.data
      } else {
        throw new Error(result.message || 'ไม่พบทริปที่ต้องการ')
      }
      
    } catch (err) {
      error.value = err.message
      console.error('Error getting trip:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // รีเซ็ต search parameters
  const resetSearchParams = () => {
    Object.keys(searchParams).forEach(key => {
      if (key === 'sort_by') {
        searchParams[key] = 'created_at'
      } else if (key === 'sort_order') {
        searchParams[key] = 'desc'
      } else if (key === 'per_page') {
        searchParams[key] = 15
      } else if (key === 'page') {
        searchParams[key] = 1
      } else {
        searchParams[key] = ''
      }
    })
  }

  // เปลี่ยนหน้า
  const changePage = async (page) => {
    searchParams.page = page
    await searchTrips()
  }

  // ค้นหาทริปแนะนำ (ทริปล่าสุด)
  const getFeaturedTrips = async () => {
    const params = {
      sort_by: 'created_at',
      sort_order: 'desc',
      per_page: 3,
      page: 1
    }
    
    return await searchTrips(params)
  }

  return {
    // Data
    trips,
    loading,
    error,
    meta,
    searchParams,
    
    // Methods
    searchTrips,
    getTripById,
    resetSearchParams,
    changePage,
    getFeaturedTrips
  }
}
