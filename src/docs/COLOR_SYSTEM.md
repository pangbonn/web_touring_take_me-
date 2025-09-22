# 🎨 Color Configuration System

ระบบจัดการสีสำหรับเว็บไซต์จองทริป ที่สามารถตั้งค่าได้ในที่เดียว

## 📁 ไฟล์ที่เกี่ยวข้อง

- `src/config/colors.js` - ไฟล์กำหนดค่าสีหลัก
- `src/styles/colors.css` - CSS Variables และ Utility Classes
- `src/composables/useColors.js` - Composable สำหรับใช้สีใน Vue
- `src/examples/ColorUsage.vue` - ตัวอย่างการใช้งาน

## 🚀 การใช้งาน

### 1. ใช้ CSS Classes (แนะนำ)

```html
<!-- สีพื้นหลัง -->
<div class="bg-primary-main">พื้นหลังน้ำเงินสดใส</div>
<div class="bg-primary-light">พื้นหลังฟ้าอ่อน</div>

<!-- สีข้อความ -->
<h1 class="text-primary-dark">หัวข้อหลัก</h1>
<p class="text-primary-accent">ข้อความรอง</p>

<!-- สีขอบ -->
<div class="border-primary-main">ขอบน้ำเงินสดใส</div>

<!-- สีเมื่อ hover -->
<button class="hover-bg-primary-accent">ปุ่มที่มี hover effect</button>
```

### 2. ใช้ CSS Variables

```css
.custom-element {
  background-color: var(--color-primary-main);
  color: var(--color-primary-light);
  border-color: var(--color-primary-accent);
}
```

### 3. ใช้ Composable ใน Vue

```javascript
import { useColors } from '@/composables/useColors.js'

export default {
  setup() {
    const { getPrimaryColor, getSecondaryColor, getColor } = useColors()

    const style = {
      backgroundColor: getPrimaryColor('light'),
      color: getPrimaryColor('dark')
    }

    return { style }
  }
}
```

## 🎯 สีที่มีให้ใช้

### สีหลัก (Primary)
- `primary-dark` - #1E3A8A (น้ำเงินเข้ม)
- `primary-light` - #E0F2FE (ฟ้าอ่อน)
- `primary-main` - #3B82F6 (น้ำเงินสดใส)
- `primary-accent` - #60A5FA (ฟ้าสดใส)
- `primary-highlight` - #93C5FD (ฟ้าอ่อนสดใส)

### สีรอง (Secondary)
- `secondary-text` - #1E3A8A (ข้อความหลัก)
- `secondary-textLight` - #60A5FA (ข้อความรอง)
- `secondary-background` - #E0F2FE (พื้นหลัง)
- `secondary-border` - #3B82F6 (ขอบ)
- `secondary-disabled` - #BDC3B9 (ปิดการใช้งาน)

### สีสถานะ (Status)
- `status-success` - #10B981 (เขียวสำเร็จ)
- `status-warning` - #F59E0B (เหลืองเตือน)
- `status-error` - #EF4444 (แดงข้อผิดพลาด)
- `status-info` - #3B82F6 (น้ำเงินข้อมูล)

### สี Social Media
- `social-line` - #00C300 (LINE)
- `social-facebook` - #1877F2 (Facebook)
- `social-tiktok` - #000000 (TikTok)
- `social-instagram` - #E4405F (Instagram)

## 🔧 การเปลี่ยนสี

### เปลี่ยนสีทั้งหมด
แก้ไขไฟล์ `src/config/colors.js`:

```javascript
export const colorConfig = {
  primary: {
    dark: '#YOUR_COLOR',      // เปลี่ยนสีน้ำเงินเข้ม
    light: '#YOUR_COLOR',     // เปลี่ยนสีฟ้าอ่อน
    main: '#YOUR_COLOR',      // เปลี่ยนสีน้ำเงินสดใส
    // ... สีอื่นๆ
  }
}
```

### เปลี่ยนสีเฉพาะส่วน
```javascript
// เปลี่ยนเฉพาะสีข้อความหลัก
secondary: {
  text: '#YOUR_NEW_COLOR',
  // ... สีอื่นๆ คงเดิม
}
```

## 📝 ตัวอย่างการใช้งานจริง

### Navigation Bar
```html
<nav class="bg-primary-accent border-primary-main">
  <a class="text-primary-dark hover-text-primary-main">หน้าแรก</a>
</nav>
```

### Cards
```html
<div class="bg-primary-light border-primary-accent">
  <h3 class="text-primary-dark">หัวข้อ</h3>
  <p class="text-primary-accent">เนื้อหา</p>
</div>
```

### Buttons
```html
<button class="bg-primary-main text-primary-light hover-bg-primary-accent">
  คลิกที่นี่
</button>
```

## ✨ ข้อดี

- **Centralized**: จัดการสีในที่เดียว
- **Consistent**: สีสม่ำเสมอทั่วทั้งเว็บไซต์
- **Flexible**: เปลี่ยนสีได้ง่าย
- **Maintainable**: บำรุงรักษาง่าย
- **Scalable**: ขยายได้ในอนาคต

## 🎨 การปรับแต่งเพิ่มเติม

สามารถเพิ่มสีใหม่ได้ใน `colorConfig` และ CSS Variables จะถูกสร้างอัตโนมัติ
