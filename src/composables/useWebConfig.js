// src/composables/useWebConfig.js
import { ref, onMounted } from 'vue'

export function useWebConfig() {
  const webConfig = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchWebConfig = async () => {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/web-config')
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const result = await response.json()
      
      if (result.success) {
        webConfig.value = result.data
      } else {
        throw new Error(result.message || 'ไม่สามารถดึงข้อมูลได้')
      }
    } catch (err) {
      error.value = err.message
      console.error('Error fetching web config:', err)
      
      // Fallback data ถ้า API ไม่ทำงาน
      webConfig.value = {
        site_name: "จองทริป",
        site_description: "บริการจองทริปที่ดีที่สุด",
        contact_address: "123 ถนนสุขุมวิท แขวงคลองตัน เขตวัฒนา กรุงเทพมหานคร 10110",
        contact_phone: "02-123-4567",
        contact_email: "info@booking-trip.com",
        license_number: "เลขที่ใบอนุญาต",
        line_id: "@line_id",
        facebook_url: "https://facebook.com/company",
        tiktok_url: "https://tiktok.com/@company",
        about_us: "เราเป็นบริษัททัวร์ที่ให้บริการทัวร์คุณภาพสูง",
        logo_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200"
      }
    } finally {
      loading.value = false
    }
  }

  // ดึงข้อมูลเมื่อ component mount
  onMounted(() => {
    fetchWebConfig()
  })

  return {
    webConfig,
    loading,
    error,
    fetchWebConfig
  }
}
