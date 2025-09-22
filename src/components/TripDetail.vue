<template>
  <!-- Loading State with Skeleton -->
  <div v-if="loading" class="container mx-auto px-4 py-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Left Side Skeleton -->
      <div>
        <div class="card bg-base-100 shadow-xl">
          <!-- Image Skeleton -->
          <div class="skeleton h-64 w-full"></div>
          
          <!-- Image Gallery Skeleton -->
          <div class="p-4 border-b">
            <div class="skeleton h-6 w-32 mb-3"></div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div class="skeleton h-24 w-full"></div>
              <div class="skeleton h-24 w-full"></div>
              <div class="skeleton h-24 w-full"></div>
              <div class="skeleton h-24 w-full"></div>
            </div>
          </div>
          
          <div class="card-body">
            <!-- Title Skeleton -->
            <div class="skeleton h-8 w-3/4 mb-4"></div>
            <!-- Description Skeleton -->
            <div class="skeleton h-6 w-full mb-2"></div>
            <div class="skeleton h-6 w-2/3 mb-4"></div>
            
            <div class="divider"></div>
            
            <!-- Details Skeleton -->
            <div class="space-y-4">
              <div class="flex items-center">
                <div class="skeleton h-5 w-5 mr-3"></div>
                <div class="skeleton h-4 w-20 mr-2"></div>
                <div class="skeleton h-4 w-24"></div>
              </div>
              <div class="flex items-center">
                <div class="skeleton h-5 w-5 mr-3"></div>
                <div class="skeleton h-4 w-16 mr-2"></div>
                <div class="skeleton h-4 w-20"></div>
              </div>
              <div class="flex items-center">
                <div class="skeleton h-5 w-5 mr-3"></div>
                <div class="skeleton h-4 w-20 mr-2"></div>
                <div class="skeleton h-4 w-16"></div>
              </div>
            </div>
            
            <div class="divider"></div>
            
            <!-- Features Skeleton -->
            <div>
              <div class="skeleton h-6 w-32 mb-4"></div>
              <div class="space-y-2">
                <div class="flex items-center">
                  <div class="skeleton h-4 w-4 mr-2"></div>
                  <div class="skeleton h-4 w-32"></div>
                </div>
                <div class="flex items-center">
                  <div class="skeleton h-4 w-4 mr-2"></div>
                  <div class="skeleton h-4 w-28"></div>
                </div>
                <div class="flex items-center">
                  <div class="skeleton h-4 w-4 mr-2"></div>
                  <div class="skeleton h-4 w-36"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Right Side Skeleton -->
      <div>
        <div class="card bg-base-100 shadow-xl">
          <div class="card-body">
            <!-- Form Title Skeleton -->
            <div class="skeleton h-8 w-24 mb-6"></div>
            
            <!-- Form Fields Skeleton -->
            <div class="space-y-4">
              <div class="form-control">
                <div class="skeleton h-4 w-20 mb-2"></div>
                <div class="skeleton h-12 w-full"></div>
              </div>
              <div class="form-control">
                <div class="skeleton h-4 w-24 mb-2"></div>
                <div class="skeleton h-12 w-full"></div>
              </div>
              <div class="form-control">
                <div class="skeleton h-4 w-16 mb-2"></div>
                <div class="skeleton h-12 w-full"></div>
              </div>
              <div class="form-control">
                <div class="skeleton h-4 w-20 mb-2"></div>
                <div class="skeleton h-12 w-full"></div>
              </div>
              <div class="form-control">
                <div class="skeleton h-4 w-20 mb-2"></div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div class="skeleton h-20 w-full"></div>
                  <div class="skeleton h-20 w-full"></div>
                </div>
              </div>
              <div class="form-control">
                <div class="skeleton h-4 w-24 mb-2"></div>
                <div class="skeleton h-12 w-full"></div>
              </div>
              <div class="form-control">
                <div class="skeleton h-4 w-20 mb-2"></div>
                <div class="skeleton h-20 w-full"></div>
              </div>
            </div>
            
            <!-- Price Summary Skeleton -->
            <div class="divider"></div>
            <div class="bg-base-200 p-4 rounded-lg">
              <div class="skeleton h-4 w-20 mb-2"></div>
              <div class="skeleton h-4 w-16 mb-2"></div>
              <div class="skeleton h-4 w-24 mb-2"></div>
              <div class="divider my-2"></div>
              <div class="skeleton h-6 w-32"></div>
            </div>
            
            <!-- Button Skeleton -->
            <div class="card-actions justify-end mt-6">
              <div class="skeleton h-12 w-24"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Error State -->
  <div v-else-if="error" class="container mx-auto px-4 py-8">
    <div class="text-center py-16">
      <div class="text-6xl mb-4">⚠️</div>
      <h3 class="text-xl font-bold mb-2" style="color: #DC2626;">เกิดข้อผิดพลาด</h3>
      <p class="text-gray-600 mb-4">{{ error }}</p>
      <button @click="loadTrip" class="btn" style="background-color: #3B82F6; color: white;">
        ลองใหม่
      </button>
    </div>
  </div>

  <!-- Main Content -->
  <div v-else-if="trip" class="container mx-auto px-4 py-8">
    <!-- Back Button -->
    <div class="mb-6">
      <button @click="goBack" class="btn btn-ghost transition-all duration-200 hover:scale-105" style="color: #3B82F6;">
        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
        กลับ
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Trip Details -->
      <div>
        <div class="card bg-base-100 shadow-xl">
          <figure>
            <img :src="trip.cover_image || '/placeholder-trip.jpg'" :alt="trip.name" class="w-full h-64 object-cover" />
          </figure>
          
          <!-- Image Preview Gallery -->
          <div class="p-4 border-b">
            <h3 class="text-lg font-semibold mb-3" style="color: #1E3A8A;">รูปภาพเพิ่มเติม</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div 
                v-for="(preview, index) in tripPreviews" 
                :key="index"
                class="relative group cursor-pointer overflow-hidden rounded-lg"
                @click="openImageModal(preview)"
              >
                <img 
                  :src="preview" 
                  :alt="`${trip.title} - รูปที่ ${index + 1}`"
                  class="w-full h-24 object-cover transition-transform duration-300 group-hover:scale-110"
                  @load="onImageLoad"
                  @error="onImageError"
                />
                <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <svg class="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          <div class="card-body">
            <h1 class="card-title text-3xl">{{ trip.name }}</h1>
            <p class="text-lg text-gray-600">{{ trip.description }}</p>
            
            <div class="divider"></div>
            
            <div class="space-y-4">
              <div class="flex items-center">
                <svg class="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <span class="font-semibold">สถานที่:</span>
                <span class="ml-2">{{ trip.location }}</span>
              </div>

              <div class="flex items-center">
                <svg class="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span class="font-semibold">ระยะเวลา:</span>
                <span class="ml-2">{{ trip.price_range?.formatted || 'ไม่ระบุ' }}</span>
              </div>

              <div v-if="trip.schedules && trip.schedules.length > 0" class="flex items-center">
                <svg class="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                <span class="font-semibold">จำนวนรอบ:</span>
                <span class="ml-2">{{ trip.schedules.length }} รอบ</span>
              </div>

              <div v-if="trip.schedules && trip.schedules.length > 0" class="flex items-center">
                <svg class="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                <span class="font-semibold">รอบถัดไป:</span>
                <span class="ml-2">{{ formatDate(trip.schedules[0]?.departure_date) }}</span>
              </div>
            </div>

            <div class="divider"></div>

            <div>
              <h3 class="text-xl font-bold mb-4">ข้อมูลทริป</h3>
              <ul class="space-y-2">
                <li v-if="trip.show_itinerary" class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  แสดงรายการเดินทาง
                </li>
                <li v-if="trip.show_total_cost" class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  แสดงราคารวม
                </li>
                <li v-if="trip.show_personal_items" class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  แสดงรายการของใช้ส่วนตัว
                </li>
                <li v-if="trip.show_rental_equipment" class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  แสดงอุปกรณ์ให้เช่า
                </li>
                <li v-if="trip.show_schedule" class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  แสดงตารางเวลา
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Booking Form -->
      <div>
        <div class="card bg-base-100 shadow-xl">
          <div class="card-body">
            <h2 class="card-title text-2xl mb-6">จองทริป</h2>
            
            <form @submit.prevent="submitBooking">
              <div class="space-y-4">
                <!-- Personal Information -->
                <div class="form-control">
                  <label class="label">
                    <span class="label-text">ชื่อ-นามสกุล *</span>
                  </label>
                  <input 
                    v-model="bookingForm.name" 
                    type="text" 
                    placeholder="กรอกชื่อ-นามสกุล" 
                    class="input input-bordered" 
                    required
                  />
                </div>

                <div class="form-control">
                  <label class="label">
                    <span class="label-text">เบอร์โทรศัพท์ *</span>
                  </label>
                  <input 
                    v-model="bookingForm.phone" 
                    type="tel" 
                    placeholder="กรอกเบอร์โทรศัพท์" 
                    class="input input-bordered" 
                    required
                  />
                </div>

                <div class="form-control">
                  <label class="label">
                    <span class="label-text">อีเมล *</span>
                  </label>
                  <input 
                    v-model="bookingForm.email" 
                    type="email" 
                    placeholder="กรอกอีเมล" 
                    class="input input-bordered" 
                    required
                  />
                </div>

                <div class="form-control">
                  <label class="label">
                    <span class="label-text">LINE ID</span>
                  </label>
                  <div class="flex gap-2">
                    <div class="relative flex-1">
                      <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg class="w-5 h-5" style="color: #00C300;" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .63.285.63.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                        </svg>
                      </div>
                      <input 
                        v-model="bookingForm.lineId" 
                        type="text" 
                        placeholder="กรอก LINE ID (ไม่บังคับ)" 
                        class="input input-bordered pl-10 w-full"
                      />
                    </div>
                    <button 
                      type="button"
                      @click="verifyLineId"
                      class="btn flex-shrink-0 line-verify-btn"
                      :class="lineIdVerified ? 'btn-success' : ''"
                      :disabled="!bookingForm.lineId || lineIdVerifying"
                      :style="{
                        backgroundColor: lineIdVerified ? '#10B981' : '#00C300',
                        color: 'white',
                        borderColor: lineIdVerified ? '#10B981' : '#00C300',
                        opacity: (!bookingForm.lineId || lineIdVerifying) ? '0.5' : '1'
                      }"
                    >
                      <span v-if="lineIdVerifying" class="loading loading-spinner loading-sm"></span>
                      <svg v-else class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .63.285.63.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                      </svg>
                      <span class="hidden sm:inline">{{ lineIdVerified ? 'ยืนยันแล้ว' : 'ยืนยัน' }}</span>
                    </button>
                  </div>
                  <div v-if="lineIdMessage" class="text-sm mt-1" :class="lineIdVerified ? 'text-success' : 'text-error'">
                    {{ lineIdMessage }}
                  </div>
                </div>

                <div class="form-control">
                  <label class="label">
                    <span class="label-text">เลือกวันที่ *</span>
                  </label>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div 
                      v-for="schedule in trip.schedules" 
                      :key="schedule.id"
                      @click="selectDateSlot(schedule)"
                      class="border rounded-lg p-3 cursor-pointer transition-all duration-200 hover:shadow-md"
                      :class="bookingForm.dateSlot?.id === schedule.id ? 
                        'border-primary bg-primary bg-opacity-10' : 
                        schedule.is_active ? 'border-gray-300 hover:border-primary' : 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'"
                      :style="bookingForm.dateSlot?.id === schedule.id ? 
                        'border-color: #3B82F6; background-color: rgba(59, 130, 246, 0.1);' : 
                        schedule.is_active ? 'border-color: #60A5FA;' : 'border-color: #BDC3B9; background-color: #F5F5F5;'"
                    >
                      <div class="flex items-center justify-between">
                        <div>
                          <div class="font-medium" :style="bookingForm.dateSlot?.id === schedule.id ? 'color: #1E3A8A;' : 'color: #3B82F6;'">
                            {{ schedule.departure_date_thai }}
                          </div>
                          <div class="text-sm" style="color: #60A5FA;">
                            {{ schedule.duration }} - สูงสุด {{ schedule.max_participants }} คน
                          </div>
                          <div class="text-sm font-semibold" style="color: #1E3A8A;">
                            ฿{{ schedule.price.toLocaleString() }}
                          </div>
                        </div>
                        <div v-if="!schedule.is_active" class="text-xs px-2 py-1 rounded" style="background-color: #BDC3B9; color: white;">
                          เต็ม
                        </div>
                        <div v-else-if="bookingForm.dateSlot?.id === schedule.id" class="text-xs px-2 py-1 rounded" style="background-color: #3B82F6; color: white;">
                          เลือกแล้ว
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="form-control">
                  <label class="label">
                    <span class="label-text">จำนวนผู้เข้าร่วม *</span>
                  </label>
                  <select v-model="bookingForm.guests" class="select select-bordered" required :disabled="!bookingForm.dateSlot">
                    <option value="">เลือกจำนวนผู้เข้าร่วม</option>
                    <option v-for="i in maxGuestsForSelectedSlot" :key="i" :value="i">{{ i }} คน</option>
                  </select>
                </div>

                <div class="form-control">
                  <label class="label">
                    <span class="label-text">หมายเหตุเพิ่มเติม</span>
                  </label>
                  <textarea 
                    v-model="bookingForm.notes" 
                    class="textarea textarea-bordered" 
                    placeholder="หมายเหตุเพิ่มเติม (ถ้ามี)"
                    rows="3"
                  ></textarea>
                </div>
              </div>

              <!-- Price Summary -->
              <div class="divider"></div>
              <div class="bg-base-200 p-4 rounded-lg">
                <div v-if="bookingForm.dateSlot" class="flex justify-between items-center mb-2">
                  <span>ราคาต่อคน:</span>
                  <span>฿{{ bookingForm.dateSlot.price?.toLocaleString() || 'ไม่ระบุ' }}</span>
                </div>
                <div v-if="bookingForm.dateSlot" class="flex justify-between items-center mb-2">
                  <span>วันที่ที่เลือก:</span>
                  <span>{{ bookingForm.dateSlot.departure_date_thai }}</span>
                </div>
                <div class="flex justify-between items-center mb-2">
                  <span>จำนวนผู้เข้าร่วม:</span>
                  <span>{{ bookingForm.guests || 0 }} คน</span>
                </div>
                <div class="divider my-2"></div>
                <div class="flex justify-between items-center text-lg font-bold">
                  <span>รวมทั้งสิ้น:</span>
                  <span>฿{{ totalPrice.toLocaleString() }}</span>
                </div>
              </div>

              <div class="card-actions justify-end mt-6">
                <button type="submit" class="btn btn-primary btn-lg" :disabled="!isFormValid || isSubmitting">
                  <span v-if="isSubmitting" class="loading loading-spinner loading-sm mr-2"></span>
                  {{ isSubmitting ? 'กำลังจอง...' : 'จองทริป' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Loading or Error -->
  <div v-else class="container mx-auto px-4 py-16 text-center">
    <div v-if="loading" class="loading loading-spinner loading-lg"></div>
    <div v-else>
      <div class="text-6xl mb-4">❌</div>
      <h3 class="text-2xl font-bold mb-2">ไม่พบทริป</h3>
      <p class="text-gray-600 mb-4">ทริปที่คุณกำลังมองหาไม่มีอยู่</p>
      <router-link to="/trips" class="btn btn-primary">ดูทริปทั้งหมด</router-link>
    </div>
  </div>

  <!-- Image Dialog -->
  <div v-if="showImageDialog" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75" @click="closeImageDialog">
    <div class="relative max-w-4xl max-h-[90vh] p-4" @click.stop>
      <!-- Close Button -->
      <button 
        @click="closeImageDialog"
        class="absolute -top-2 -right-2 z-10 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
      >
        <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
      
      <!-- Image -->
      <img 
        :src="selectedImage" 
        :alt="`${trip.title} - รูปภาพ`"
        class="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
      />
    </div>
  </div>
</template>

<script>
import { useWebConfig } from '../composables/useWebConfig'
import { useTripsApi } from '../composables/useTripsApi'

export default {
  name: 'TripDetail',
  setup() {
    const { webConfig } = useWebConfig()
    const { getTripById } = useTripsApi()
    return { webConfig, getTripById }
  },
  data() {
    return {
      trip: null,
      loading: true,
      error: null,
      bookingForm: {
        name: '',
        phone: '',
        email: '',
        lineId: '',
        guests: '',
        notes: '',
        dateSlot: null
      },
      lineIdVerified: false,
      lineIdVerifying: false,
      lineIdMessage: '',
      showImageDialog: false,
      selectedImage: '',
      isSubmitting: false
    }
  },
  computed: {
    totalPrice() {
      if (!this.trip || !this.bookingForm.guests || !this.bookingForm.dateSlot) return 0
      return this.bookingForm.dateSlot.price * parseInt(this.bookingForm.guests)
    },
    isFormValid() {
      return this.bookingForm.name && 
             this.bookingForm.phone && 
             this.bookingForm.email && 
             this.bookingForm.guests &&
             this.bookingForm.dateSlot
    },
    maxGuestsForSelectedSlot() {
      if (!this.bookingForm.dateSlot) return 0
      return this.bookingForm.dateSlot.max_participants
    },
    // รูปพรีวิวจาก API
    tripPreviews() {
      if (!this.trip) return []
      
      const images = []
      
      // เพิ่มรูปหลัก
      if (this.trip.cover_image) {
        images.push(this.trip.cover_image)
      }
      
      // เพิ่มรูปตัวอย่าง
      if (this.trip.sample_images && this.trip.sample_images.length > 0) {
        images.push(...this.trip.sample_images)
      }
      
      // ถ้าไม่มีรูป ให้ใช้รูป default
      if (images.length === 0) {
        return [
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400",
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400",
          "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400"
        ]
      }
      
      return images
    }
  },
  watch: {
    'bookingForm.lineId'(newValue) {
      // รีเซ็ตสถานะการยืนยันเมื่อ LINE ID เปลี่ยน
      if (this.lineIdVerified) {
        this.lineIdVerified = false
        this.lineIdMessage = ''
      }
    }
  },
  async mounted() {
    await this.loadTrip()
    // เพิ่มการจัดการ keyboard event
    document.addEventListener('keydown', this.handleKeydown)
  },
  beforeUnmount() {
    // ลบ event listener เมื่อ component ถูกทำลาย
    document.removeEventListener('keydown', this.handleKeydown)
  },
  methods: {
    handleKeydown(event) {
      // กดปุ่ม ESC เพื่อกลับ
      if (event.key === 'Escape') {
        this.goBack()
      }
    },
    goBack() {
      // ตรวจสอบว่ามีประวัติการนำทางหรือไม่
      if (window.history.length > 1) {
        this.$router.go(-1)
      } else {
        // ถ้าไม่มีประวัติ ให้กลับไปหน้าหลัก
        this.$router.push('/')
      }
    },
    selectDateSlot(schedule) {
      if (!schedule.is_active) return
      
      this.bookingForm.dateSlot = schedule
      // รีเซ็ตจำนวนผู้เข้าร่วมเมื่อเปลี่ยนวันที่
      this.bookingForm.guests = ''
    },
    openImageModal(imageUrl) {
      this.selectedImage = imageUrl
      this.showImageDialog = true
    },
    closeImageDialog() {
      this.showImageDialog = false
      this.selectedImage = ''
    },
    onImageLoad() {
      // รูปโหลดสำเร็จ
      console.log('Image loaded successfully')
    },
    onImageError(event) {
      // รูปโหลดไม่สำเร็จ ใช้รูป default
      console.error('Image failed to load:', event.target.src)
      event.target.src = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400'
    },
    handleKeydown(event) {
      if (event.key === 'Escape') {
        if (this.showImageDialog) {
          this.closeImageDialog()
        } else {
          this.goBack()
        }
      }
    },
    async loadTrip() {
      const tripId = this.$route.params.id
      this.loading = true
      this.error = null
      
      try {
        this.trip = await this.getTripById(tripId)
      } catch (err) {
        this.error = err.message || 'ไม่สามารถโหลดข้อมูลทริปได้'
        console.error('Error loading trip:', err)
      } finally {
        this.loading = false
      }
    },
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    },
    async submitBooking() {
      if (!this.isFormValid) return

      // แสดง loading state
      this.isSubmitting = true

      try {
        // สร้างข้อมูลการจองตามรูปแบบ API
        const bookingData = {
          tripId: this.trip.id,
          customer: {
            name: this.bookingForm.name,
            phone: this.bookingForm.phone,
            email: this.bookingForm.email,
            lineId: this.bookingForm.lineId || null
          },
          bookingDetails: {
            guests: parseInt(this.bookingForm.guests),
            dateSlot: {
              id: this.bookingForm.dateSlot.id
            },
            notes: this.bookingForm.notes || null,
            totalPrice: this.totalPrice,
            bookingDate: new Date().toISOString()
          },
          source: "web_booking"
        }

        // ส่งข้อมูลไปยัง API
        const response = await fetch('http://127.0.0.1:8000/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(bookingData)
        })

        const result = await response.json()

        if (result.success) {
          // จองสำเร็จ - นำทางไปหน้าจองสำเร็จพร้อมข้อมูล
          this.$router.push({
            name: 'BookingSuccess',
            query: { 
              bookingId: result.data.bookingId,
              bookingData: JSON.stringify(result.data)
            }
          })
        } else {
          // แสดงข้อผิดพลาด
          alert('เกิดข้อผิดพลาดในการจอง: ' + (result.message || 'ไม่ทราบสาเหตุ'))
        }

      } catch (error) {
        console.error('Error submitting booking:', error)
        alert('เกิดข้อผิดพลาดในการเชื่อมต่อ: ' + error.message)
      } finally {
        this.isSubmitting = false
      }
    }
  }
}
</script>

<style scoped>
.btn-ghost:hover {
  background-color: rgba(100, 108, 81, 0.1) !important;
  color: #1E3A8A !important;
  transform: scale(1.05);
}

.btn-ghost:active {
  transform: scale(0.98);
}

/* LINE ID Button Styles */
.line-verify-btn {
  transition: all 0.3s ease;
}

.line-verify-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 195, 0, 0.3);
}

.line-verify-btn:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0, 195, 0, 0.3);
}
</style>
