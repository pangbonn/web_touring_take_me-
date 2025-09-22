<template>
  <div class="container mx-auto px-4 py-16">
    <div class="max-w-2xl mx-auto text-center">
      <!-- Logo -->
      <div class="mb-6">
        <img src="/logo.svg" alt="Vue Booking Logo" class="mx-auto h-16" />
      </div>
      
      <!-- Success Icon -->
      <div class="mb-8">
        <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h1 class="text-4xl font-bold text-green-600 mb-2">จองสำเร็จ!</h1>
        <p class="text-lg text-gray-600">ขอบคุณที่เลือกใช้บริการของเรา</p>
      </div>

      <!-- Booking Details -->
      <div v-if="booking" class="card bg-base-100 shadow-xl mb-8">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-6">รายละเอียดการจอง</h2>
          
          <div class="space-y-4">
            <div class="flex justify-between items-center p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">รหัสการจอง:</span>
              <span class="font-mono text-primary">{{ booking.bookingId }}</span>
            </div>

            <div class="flex justify-between items-center p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">ทริป:</span>
              <span>{{ booking.tripTitle }}</span>
            </div>

            <div class="flex justify-between items-center p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">ชื่อ-นามสกุล:</span>
              <span>{{ booking.customer?.name || booking.name }}</span>
            </div>

            <div class="flex justify-between items-center p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">เบอร์โทรศัพท์:</span>
              <span>{{ booking.customer?.phone || booking.phone }}</span>
            </div>

            <div class="flex justify-between items-center p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">อีเมล:</span>
              <span>{{ booking.customer?.email || booking.email }}</span>
            </div>

            <div v-if="booking.customer?.lineId || booking.lineId" class="flex justify-between items-center p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">LINE ID:</span>
              <span>{{ booking.customer?.lineId || booking.lineId }}</span>
            </div>

            <div class="flex justify-between items-center p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">จำนวนผู้เข้าร่วม:</span>
              <span>{{ booking.bookingDetails?.guests || booking.guests }} คน</span>
            </div>

            <div v-if="booking.bookingDetails?.dateSlot" class="p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">วันที่เดินทาง:</span>
              <div class="mt-2 space-y-1">
                <div>📅 {{ booking.bookingDetails.dateSlot.departure_date_thai }}</div>
                <div v-if="booking.bookingDetails.dateSlot.return_date_thai">
                  📅 {{ booking.bookingDetails.dateSlot.return_date_thai }}
                </div>
                <div>⏰ {{ booking.bookingDetails.dateSlot.duration }}</div>
                <div>💰 ฿{{ booking.bookingDetails.dateSlot.price }}</div>
              </div>
            </div>

            <div class="flex justify-between items-center p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">ราคารวม:</span>
              <span class="text-xl font-bold text-primary">฿{{ (booking.bookingDetails?.totalPrice || booking.totalPrice).toLocaleString() }}</span>
            </div>

            <div class="flex justify-between items-center p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">วันที่จอง:</span>
              <span>{{ formatDate(booking.bookingDetails?.bookingDate || booking.bookingDate) }}</span>
            </div>

            <div class="flex justify-between items-center p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">สถานะ:</span>
              <span class="badge" :class="getStatusClass(booking.status)">
                {{ getStatusText(booking.status) }}
              </span>
            </div>

            <div v-if="booking.bookingDetails?.notes || booking.notes" class="p-3 bg-base-200 rounded-lg">
              <span class="font-semibold">หมายเหตุ:</span>
              <p class="mt-2">{{ booking.bookingDetails?.notes || booking.notes }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Save UI Button -->
      <div class="text-center mb-8">
        <button @click="captureScreenshot" class="btn btn-success btn-lg" :disabled="capturing">
          <svg v-if="!capturing" class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          <span v-if="capturing" class="loading loading-spinner loading-sm"></span>
          {{ capturing ? 'กำลังบันทึก...' : 'เซฟ UI' }}
        </button>
      </div>

      <!-- Next Steps -->
      <div class="card bg-base-100 shadow-xl mb-8">
        <div class="card-body">
          <h3 class="card-title text-xl mb-4">ขั้นตอนต่อไป</h3>
          <div class="space-y-3 text-left">
            <div class="flex items-start">
              <div class="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">1</div>
              <div>
                <p class="font-semibold">ยืนยันการจอง</p>
                <p class="text-sm text-gray-600">ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมงเพื่อยืนยันการจอง</p>
              </div>
            </div>
            <div class="flex items-start">
              <div class="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">2</div>
              <div>
                <p class="font-semibold">ชำระเงิน</p>
                <p class="text-sm text-gray-600">ชำระเงินตามที่แจ้งในอีเมลยืนยันการจอง</p>
              </div>
            </div>
            <div class="flex items-start">
              <div class="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">3</div>
              <div>
                <p class="font-semibold">เตรียมตัวเดินทาง</p>
                <p class="text-sm text-gray-600">เตรียมเอกสารและสัมภาระสำหรับการเดินทาง</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Information -->
      <div class="card bg-base-100 shadow-xl mb-8">
        <div class="card-body">
          <h3 class="card-title text-xl mb-4">ติดต่อสอบถาม</h3>
          <div class="space-y-2">
            <div class="flex items-center justify-center">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              <span>02-123-4567</span>
            </div>
            <div class="flex items-center justify-center">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              <span>info@booking-trip.com</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <router-link to="/trips" class="btn btn-outline btn-lg">
          ดูทริปอื่นๆ
        </router-link>
        <router-link to="/" class="btn btn-primary btn-lg">
          กลับหน้าแรก
        </router-link>
      </div>
    </div>
  </div>

  <!-- Success Modal -->
  <div v-if="showSuccessModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" @click="closeSuccessModal">
    <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all duration-300 scale-100" @click.stop>
      <!-- Modal Header -->
      <div class="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-t-2xl text-center">
        <div class="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h3 class="text-2xl font-bold">บันทึกสำเร็จ!</h3>
        <p class="text-green-100 mt-2">รูปภาพได้ถูกบันทึกและดาวน์โหลดแล้ว</p>
      </div>
      
      <!-- Modal Body -->
      <div class="p-6 text-center">
        <div class="mb-4">
          <img src="/logo.svg" alt="Vue Booking Logo" class="mx-auto h-12 mb-4" />
          <p class="text-gray-600">รูปภาพประกอบด้วย:</p>
        </div>
        
        <div class="space-y-2 text-sm text-gray-700 mb-6">
          <div class="flex items-center justify-center">
            <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span>โลโก้เว็บไซต์</span>
          </div>
          <div class="flex items-center justify-center">
            <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span>รายละเอียดการจองครบถ้วน</span>
          </div>
          <div class="flex items-center justify-center">
            <svg class="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span>ข้อมูลเพิ่มเติมและวันที่บันทึก</span>
          </div>
        </div>
        
        <div class="bg-gray-50 rounded-lg p-4 mb-6">
          <p class="text-sm text-gray-600">
            <strong>ชื่อไฟล์:</strong><br>
            <span class="font-mono text-xs bg-white px-2 py-1 rounded border">{{ booking?.bookingId ? `booking-${booking.bookingId}-${new Date().toISOString().split('T')[0]}.png` : 'booking-xxx-2025-01-20.png' }}</span>
          </p>
        </div>
      </div>
      
      <!-- Modal Footer -->
      <div class="px-6 pb-6">
        <button @click="closeSuccessModal" class="btn btn-success w-full btn-lg">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          ตกลง
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BookingSuccess',
  data() {
    return {
      booking: null,
      capturing: false,
      showSuccessModal: false
    }
  },
  mounted() {
    this.loadBooking()
  },
  methods: {
    loadBooking() {
      const bookingId = this.$route.query.bookingId
      const bookingData = this.$route.query.bookingData
      
      if (bookingData) {
        // ใช้ข้อมูลจาก API response
        this.booking = JSON.parse(bookingData)
      } else if (bookingId) {
        // fallback: ใช้ข้อมูลจาก localStorage (สำหรับกรณีเก่า)
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]')
        this.booking = bookings.find(b => b.bookingId === bookingId)
      }
    },
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    },
    getStatusText(status) {
      const statusMap = {
        'pending': 'รอยืนยัน',
        'confirmed': 'ยืนยันแล้ว',
        'cancelled': 'ยกเลิก',
        'completed': 'เสร็จสิ้น'
      }
      return statusMap[status] || status
    },
    getStatusClass(status) {
      const classMap = {
        'pending': 'badge-warning',
        'confirmed': 'badge-success',
        'cancelled': 'badge-error',
        'completed': 'badge-info'
      }
      return classMap[status] || 'badge-neutral'
    },
    async captureScreenshot() {
      this.capturing = true
      try {
        // ใช้ html2canvas เพื่อบันทึกหน้าจอ
        const html2canvas = (await import('html2canvas')).default
        
        // สร้าง container สำหรับรวมโลโก้และข้อมูลการจอง
        const screenshotContainer = document.createElement('div')
        screenshotContainer.style.cssText = `
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          max-width: 600px;
          margin: 0 auto;
        `
        
        // เพิ่มโลโก้
        const logoDiv = document.createElement('div')
        logoDiv.style.cssText = `
          text-align: center;
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 2px solid #e5e7eb;
        `
        
        const logoImg = document.createElement('img')
        logoImg.src = '/logo.svg'
        logoImg.style.cssText = 'height: 60px; margin: 0 auto;'
        logoImg.alt = 'Vue Booking Logo'
        
        logoDiv.appendChild(logoImg)
        screenshotContainer.appendChild(logoDiv)
        
        // เพิ่มข้อมูลการจอง
        const bookingCard = document.querySelector('.card.bg-base-100.shadow-xl')
        if (!bookingCard) {
          throw new Error('ไม่พบข้อมูลการจอง')
        }
        
        // คัดลอก card และปรับแต่งสไตล์
        const clonedCard = bookingCard.cloneNode(true)
        clonedCard.style.cssText = `
          box-shadow: none;
          border: 1px solid #e5e7eb;
          margin: 0;
        `
        
        screenshotContainer.appendChild(clonedCard)
        
        // เพิ่มข้อมูลเพิ่มเติม
        const footerDiv = document.createElement('div')
        footerDiv.style.cssText = `
          text-align: center;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 2px solid #e5e7eb;
          color: #6b7280;
          font-size: 14px;
        `
        footerDiv.innerHTML = `
          <p><strong>Vue Booking</strong> - จองทริปออนไลน์</p>
          <p>บันทึกเมื่อ: ${new Date().toLocaleDateString('th-TH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</p>
        `
        
        screenshotContainer.appendChild(footerDiv)
        
        // เพิ่ม container เข้าไปใน DOM ชั่วคราว
        document.body.appendChild(screenshotContainer)
        
        // รอให้รูปภาพโหลดเสร็จ
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // สร้าง canvas
        const canvas = await html2canvas(screenshotContainer, {
          backgroundColor: '#ffffff',
          scale: 2, // เพิ่มความละเอียด
          useCORS: true,
          allowTaint: true,
          width: screenshotContainer.offsetWidth,
          height: screenshotContainer.offsetHeight
        })
        
        // ลบ container ชั่วคราว
        document.body.removeChild(screenshotContainer)
        
        // แปลง canvas เป็น blob
        const blob = await new Promise(resolve => {
          canvas.toBlob(resolve, 'image/png', 0.95)
        })
        
        // สร้าง URL สำหรับดาวน์โหลด
        const url = URL.createObjectURL(blob)
        
        // สร้าง link element สำหรับดาวน์โหลด
        const link = document.createElement('a')
        link.href = url
        link.download = `booking-${this.booking.bookingId}-${new Date().toISOString().split('T')[0]}.png`
        
        // คลิกเพื่อดาวน์โหลด
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        
        // ลบ URL object
        URL.revokeObjectURL(url)
        
        // แสดง modal สำเร็จ
        this.showSuccessModal = true
        
      } catch (error) {
        console.error('Error capturing screenshot:', error)
        alert('เกิดข้อผิดพลาดในการบันทึกหน้าจอ: ' + error.message)
      } finally {
        this.capturing = false
      }
    },
    closeSuccessModal() {
      this.showSuccessModal = false
    }
  }
}
</script>

<style scoped>
/* Modal Animation */
.fixed.inset-0 {
  animation: fadeIn 0.3s ease-out;
}

.bg-white.rounded-2xl {
  animation: slideIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* Hover effects */
.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn:active {
  transform: translateY(0);
}
</style>
