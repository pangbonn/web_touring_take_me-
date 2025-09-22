<template>
  <div id="app">
    <!-- Loading State -->
    <div v-if="loading" class="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-90">
      <div class="text-center">
        <div class="loading loading-spinner loading-lg mb-4" style="color: #3B82F6;"></div>
        <p class="text-lg" style="color: #1E3A8A;">กำลังโหลดข้อมูล...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-if="error && !loading" class="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-90">
      <div class="text-center max-w-md mx-auto p-6">
        <div class="text-6xl mb-4">⚠️</div>
        <h3 class="text-xl font-bold mb-2" style="color: #DC2626;">เกิดข้อผิดพลาด</h3>
        <p class="text-gray-600 mb-4">{{ error }}</p>
        <button @click="fetchWebConfig" class="btn" style="background-color: #3B82F6; color: white;">
          ลองใหม่
        </button>
      </div>
    </div>

    <!-- Navigation -->
    <div class="navbar fixed top-0 left-0 right-0 z-40 shadow-lg border-b" style="background-color: #60A5FA; border-color: #3B82F6;">
        <div class="navbar-start">
          <router-link to="/" class="btn btn-ghost normal-case text-xl" style="color: #1E3A8A;" @click="openCompanyDialog">
            <span v-if="webConfig?.logo_url" class="w-12 h-12 mr-3">
              <img :src="webConfig.logo_url" :alt="webConfig.site_name" class="w-full h-full object-contain" />
            </span>
            <span v-else class="text-2xl mr-2">🏖️</span>
            {{ webConfig?.site_name || 'จองทริป' }}
          </router-link>
        </div>
      <div class="navbar-center hidden lg:flex">
        <ul class="menu menu-horizontal px-1">
          <li><router-link to="/" class="btn btn-ghost hover:bg-custom-light" style="color: #1E3A8A;">หน้าแรก</router-link></li>
          <li><router-link to="/trips" class="btn btn-ghost hover:bg-custom-light" style="color: #1E3A8A;">ทริปทั้งหมด</router-link></li>
        </ul>
      </div>
      <div class="navbar-end">
        <div class="dropdown dropdown-end">
          <label tabindex="0" class="btn btn-ghost btn-circle" style="color: #1E3A8A;">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"></path>
            </svg>
          </label>
          <ul tabindex="0" class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow rounded-box w-52 border" style="background-color: #E0F2FE; border-color: #3B82F6;">
            <li><router-link to="/" style="color: #1E3A8A;">หน้าแรก</router-link></li>
            <li><router-link to="/trips" style="color: #1E3A8A;">ทริปทั้งหมด</router-link></li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <main class="pt-20">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="footer p-4 md:p-8" style="background-color: #3B82F6; color: #E0F2FE;">
      <div class="container mx-auto max-w-7xl">
        <!-- Mobile Layout -->
        <div class="md:hidden flex flex-col items-center justify-center  space-y-8 px-4" style="width: 100%;">
             <!-- Company Info -->
             <div class="text-center">
               <div class="flex flex-col items-center mb-4">
                 <div class="w-24 h-24 flex items-center justify-center mb-3" style="background-color: #93C5FD; border-radius: 12px;">
                   <img v-if="webConfig?.logo_url" :src="webConfig.logo_url" :alt="webConfig.site_name" class="w-20 h-20 object-contain" />
                   <span v-else class="text-4xl">🏖️</span>
                 </div>
                 <h3 class="text-2xl font-bold mb-1" style="color: #E0F2FE;">{{ webConfig?.site_name || 'จองทริป' }}</h3>
                 <p class="text-sm" style="color: #60A5FA;">{{ webConfig?.site_description || 'บริการจองทริปที่ดีที่สุด' }}</p>
                 <p v-if="webConfig?.license_number" class="text-sm mb-4 text-center md:text-left">{{'เลขที่ใบอนุญาต: ' + webConfig.license_number }}</p>

               </div>
             </div>

          <!-- Contact Info -->
          <div v-if="webConfig?.contact_phone || webConfig?.contact_email" class="text-center w-full max-w-xs">
            <h4 class="text-lg font-semibold mb-4" style="color: #E0F2FE;">ติดต่อเรา</h4>
            <div class="space-y-4">
              <div v-if="webConfig?.contact_phone" class="flex flex-col items-center">
                <div class="w-10 h-10 rounded-full flex items-center justify-center mb-2" style="background-color: #60A5FA;">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div class="text-center">
                  <p class="text-sm font-medium" style="color: #E0F2FE;">{{ webConfig.contact_phone }}</p>
                  <p class="text-xs" style="color: #60A5FA;">จันทร์-ศุกร์ 9:00-18:00</p>
                </div>
              </div>
              <div v-if="webConfig?.contact_email" class="flex flex-col items-center">
                <div class="w-10 h-10 rounded-full flex items-center justify-center mb-2" style="background-color: #60A5FA;">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div class="text-center">
                  <p class="text-sm font-medium" style="color: #E0F2FE;">{{ webConfig.contact_email }}</p>
                  <p class="text-xs" style="color: #60A5FA;">ตอบกลับภายใน 24 ชั่วโมง</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Social Media -->
          <div v-if="webConfig?.line_id || webConfig?.tiktok_url || webConfig?.facebook_url" class="text-center w-full max-w-xs">
            <h4 class="text-lg font-semibold mb-4" style="color: #E0F2FE;">ติดตามเรา</h4>
               <div class="flex justify-center space-x-6">
                 <a v-if="webConfig?.line_id" :href="webConfig.line_id" class="flex flex-col items-center hover:opacity-80 transition-opacity">
                   <div class="w-12 h-12 rounded-full flex items-center justify-center mb-2" style="background-color: #00C300;">
                     <span class="text-white text-lg font-bold">L</span>
                   </div>
                   <span class="text-xs" style="color: #60A5FA;">{{ webConfig.site_name || 'LINE' }}</span>
                 </a>
                 <a v-if="webConfig?.tiktok_url" :href="webConfig.tiktok_url" class="flex flex-col items-center hover:opacity-80 transition-opacity">
                   <div class="w-12 h-12 rounded-full flex items-center justify-center mb-2" style="background-color: #000000;">
                     <span class="text-white text-lg font-bold">T</span>
                   </div>
                   <span class="text-xs" style="color: #60A5FA;">{{ webConfig.site_name || 'TikTok' }}</span>
                 </a>
                 <a v-if="webConfig?.facebook_url" :href="webConfig.facebook_url" class="flex flex-col items-center hover:opacity-80 transition-opacity">
                   <div class="w-12 h-12 rounded-full flex items-center justify-center mb-2" style="background-color: #1877F2;">
                     <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                       <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                     </svg>
                   </div>
                   <span class="text-xs" style="color: #60A5FA;">{{ webConfig.site_name || 'Facebook' }}</span>
                 </a>
               </div>
          </div>

          <!-- Office Address -->
          <div v-if="webConfig?.contact_address" class="text-center w-full max-w-xs">
            <h4 class="text-lg font-semibold mb-4" style="color: #E0F2FE;">ที่อยู่สำนักงาน</h4>
            <div class="flex flex-col items-center">
              <div class="w-10 h-10 rounded-full flex items-center justify-center mb-3" style="background-color: #60A5FA;">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
              <div class="text-center">
                <p class="text-sm font-medium mb-2" style="color: #E0F2FE;">สำนักงานใหญ่</p>
                <div class="text-xs space-y-1" style="color: #60A5FA;">
                  <p>{{ webConfig.contact_address }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Desktop Layout -->
        <div class="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Company Info -->
          <div class="text-center md:text-left">
            <div class="flex items-center justify-center md:justify-start mb-4">
              <div class="w-16 h-16 flex items-center justify-center mr-4" style="background-color: #93C5FD; border-radius: 12px;">
                <img v-if="webConfig?.logo_url" :src="webConfig.logo_url" :alt="webConfig.site_name" class="w-14 h-14 object-contain" />
                <span v-else class="text-3xl">🏖️</span>
              </div>
              <h3 class="text-2xl font-bold" style="color: #E0F2FE;">{{ webConfig?.site_name || 'จองทริป' }}</h3>
             
            </div>
            <p v-if="webConfig?.site_description" class="text-sm mb-4 text-center md:text-left">{{ webConfig.site_description }}</p>
            <p v-if="webConfig?.license_number" class="text-sm mb-4 text-center md:text-left">{{ webConfig.license_number }}</p>

            <div v-if="webConfig?.contact_email || webConfig?.contact_phone" class="text-sm text-center md:text-left">
              <p v-if="webConfig?.contact_email" class="mb-2">📧 {{ webConfig.contact_email }}</p>
              <p v-if="webConfig?.contact_phone">📞 {{ webConfig.contact_phone }}</p>
            </div>
          </div>

          <!-- Office Address -->
          <div v-if="webConfig?.contact_address" class="text-center md:text-left">
            <h4 class="text-lg font-semibold mb-4" style="color: #E0F2FE;">ที่อยู่สำนักงาน</h4>
            <div class="text-sm">
              <p class="mb-2">🏢 สำนักงานใหญ่</p>
              <p class="mb-2">{{ webConfig.contact_address }}</p>
              <p v-if="webConfig?.license_number" class="text-xs" style="color: #60A5FA;">เลขที่ใบอนุญาต: {{ webConfig.license_number }}</p>
            </div>
          </div>

          <!-- Social Media -->
          <div v-if="webConfig?.line_id || webConfig?.tiktok_url || webConfig?.facebook_url" class="text-center md:text-left">
            <h4 class="text-lg font-semibold mb-4" style="color: #E0F2FE;">ติดตามเรา</h4>
            <div class="space-y-3">
              <a v-if="webConfig?.line_id" :href="webConfig.line_id" class="flex items-center justify-center md:justify-start text-sm hover:opacity-80 transition-opacity">
                <div class="w-8 h-8 rounded-full flex items-center justify-center mr-3" style="background-color: #00C300;">
                  <span class="text-white text-sm font-bold">L</span>
                </div>
                <span>{{ webConfig.site_name || 'LINE' }}</span>
              </a>
              <a v-if="webConfig?.tiktok_url" :href="webConfig.tiktok_url" class="flex items-center justify-center md:justify-start text-sm hover:opacity-80 transition-opacity">
                <div class="w-8 h-8 rounded-full flex items-center justify-center mr-3" style="background-color: #000000;">
                  <span class="text-white text-sm font-bold">T</span>
                </div>
                <span>{{ webConfig.site_name || 'TikTok' }}</span>
              </a>
              <a v-if="webConfig?.facebook_url" :href="webConfig.facebook_url" class="flex items-center justify-center md:justify-start text-sm hover:opacity-80 transition-opacity">
                <div class="w-8 h-8 rounded-full flex items-center justify-center mr-3" style="background-color: #1877F2;">
                  <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <span>{{ webConfig.site_name || 'Facebook' }}</span>
              </a>
            </div>
          </div>

          <!-- Contact Info -->
          <div v-if="webConfig?.contact_phone || webConfig?.contact_email" class="text-center md:text-left">
            <h4 class="text-lg font-semibold mb-4" style="color: #E0F2FE;">ติดต่อสอบถาม</h4>
            <div class="space-y-3 text-sm">
              <div v-if="webConfig?.contact_phone" class="flex items-center justify-center md:justify-start">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span>{{ webConfig.contact_phone }}</span>
              </div>
              <div v-if="webConfig?.contact_email" class="flex items-center justify-center md:justify-start">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span>{{ webConfig.contact_email }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="border-t mt-6 md:mt-8 pt-4 md:pt-6 text-center text-sm" style="border-color: #60A5FA; width: 100%;">
          <p>© 2025 {{ webConfig?.site_name || 'จองทริป' }} | สงวนลิขสิทธิ์</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import { useWebConfig } from './composables/useWebConfig'

export default {
  name: 'App',
  setup() {
    const { webConfig, loading, error, fetchWebConfig } = useWebConfig()
    
    const openCompanyDialog = () => {
      // ส่ง event ไปยัง Home component
      window.dispatchEvent(new CustomEvent('openCompanyDialog'))
    }
    
    return {
      webConfig,
      loading,
      error,
      fetchWebConfig,
      openCompanyDialog
    }
  }
}
</script>

<style>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: 'Sarabun', sans-serif;
  width: 100%;
  max-width: 100vw;
  overflow-x: hidden;
}

main {
  flex: 1;
  width: 100%;
  max-width: 100vw;
  overflow-x: hidden;
}

* {
  font-family: 'Sarabun', sans-serif;
  box-sizing: border-box;
}

/* Prevent horizontal overflow */
.container {
  max-width: 100%;
  overflow-x: hidden;
}

/* Mobile specific styles */
@media (max-width: 768px) {
  .navbar {
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
  
  .container {
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
  
  .card {
    margin-left: 0;
    margin-right: 0;
  }
  
  .btn {
    white-space: nowrap;
    min-width: auto;
  }
  
  .select {
    min-width: 0;
    flex-shrink: 1;
  }
  
  .input {
    min-width: 0;
  }
}
</style>
