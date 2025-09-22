// ไฟล์กำหนดค่าสีสำหรับเว็บไซต์
export const colorConfig = {
  // สีหลัก
  primary: {
    dark: '#1E3A8A',      // น้ำเงินเข้ม
    light: '#E0F2FE',     // ฟ้าอ่อน
    main: '#3B82F6',      // น้ำเงินสดใส
    accent: '#60A5FA',    // ฟ้าสดใส
    highlight: '#93C5FD'  // ฟ้าอ่อนสดใส
  },

  // สีรอง
  secondary: {
    text: '#1E3A8A',      // ข้อความหลัก
    textLight: '#60A5FA', // ข้อความรอง
    background: '#E0F2FE', // พื้นหลัง
    border: '#3B82F6',    // ขอบ
    disabled: '#BDC3B9'   // สีปิดการใช้งาน
  },

  // สีสำหรับสถานะ
  status: {
    success: '#10B981',   // เขียวสำเร็จ
    warning: '#F59E0B',   // เหลืองเตือน
    error: '#EF4444',     // แดงข้อผิดพลาด
    info: '#3B82F6'        // น้ำเงินข้อมูล
  },

  // สีสำหรับ Social Media
  social: {
    line: '#00C300',      // LINE
    facebook: '#1877F2',  // Facebook
    tiktok: '#000000',    // TikTok
    instagram: '#E4405F'  // Instagram
  },

  // สีสำหรับการโต้ตอบ
  interactive: {
    hover: 'rgba(59, 130, 246, 0.1)',  // พื้นหลังเมื่อ hover
    active: 'rgba(59, 130, 246, 0.2)', // พื้นหลังเมื่อ active
    focus: 'rgba(59, 130, 246, 0.3)'   // พื้นหลังเมื่อ focus
  }
}

// ฟังก์ชันสำหรับดึงสี
export const getColor = (category, variant = 'main') => {
  return colorConfig[category]?.[variant] || colorConfig.primary.main
}

// ฟังก์ชันสำหรับดึงสีแบบ CSS variable
export const getCSSVariable = (category, variant = 'main') => {
  return `var(--color-${category}-${variant})`
}

// สร้าง CSS variables
export const generateCSSVariables = () => {
  const variables = {}
  
  Object.keys(colorConfig).forEach(category => {
    Object.keys(colorConfig[category]).forEach(variant => {
      variables[`--color-${category}-${variant}`] = colorConfig[category][variant]
    })
  })
  
  return variables
}

export default colorConfig
