// Composable สำหรับจัดการสี
import { colorConfig } from '../config/colors.js'

export function useColors() {
  // ดึงสีตาม category และ variant
  const getColor = (category, variant = 'main') => {
    return colorConfig[category]?.[variant] || colorConfig.primary.main
  }

  // ดึงสีแบบ CSS variable
  const getCSSVariable = (category, variant = 'main') => {
    return `var(--color-${category}-${variant})`
  }

  // ดึงสีทั้งหมดใน category
  const getColorCategory = (category) => {
    return colorConfig[category] || {}
  }

  // ดึงสีหลัก
  const getPrimaryColor = (variant = 'main') => {
    return getColor('primary', variant)
  }

  // ดึงสีรอง
  const getSecondaryColor = (variant = 'text') => {
    return getColor('secondary', variant)
  }

  // ดึงสีสถานะ
  const getStatusColor = (variant = 'info') => {
    return getColor('status', variant)
  }

  // ดึงสี Social Media
  const getSocialColor = (variant = 'line') => {
    return getColor('social', variant)
  }

  // ดึงสีการโต้ตอบ
  const getInteractiveColor = (variant = 'hover') => {
    return getColor('interactive', variant)
  }

  // สร้าง style object สำหรับ inline styles
  const createStyle = (styles) => {
    const result = {}
    Object.keys(styles).forEach(key => {
      if (typeof styles[key] === 'string' && styles[key].startsWith('color:')) {
        const [category, variant] = styles[key].replace('color:', '').split('-')
        result[key] = getColor(category, variant)
      } else {
        result[key] = styles[key]
      }
    })
    return result
  }

  return {
    getColor,
    getCSSVariable,
    getColorCategory,
    getPrimaryColor,
    getSecondaryColor,
    getStatusColor,
    getSocialColor,
    getInteractiveColor,
    createStyle,
    colors: colorConfig
  }
}
