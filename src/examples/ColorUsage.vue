<!-- ตัวอย่างการใช้งานสีใน Vue Component -->
<template>
  <div class="color-examples">
    <!-- ใช้ CSS Classes -->
    <div class="bg-primary-main text-primary-light p-4 rounded">
      <h2 class="text-primary-dark">หัวข้อหลัก</h2>
      <p class="text-primary-accent">ข้อความรอง</p>
    </div>

    <!-- ใช้ CSS Variables -->
    <div style="background-color: var(--color-primary-light); color: var(--color-primary-dark);">
      <p>ข้อความที่ใช้ CSS Variables</p>
    </div>

    <!-- ใช้ Composable -->
    <div :style="primaryStyle">
      <p>ข้อความที่ใช้ Composable</p>
    </div>

    <!-- ใช้ Dynamic Colors -->
    <div 
      v-for="color in colorList" 
      :key="color.name"
      :style="{ backgroundColor: color.value, color: 'white' }"
      class="p-2 m-1 rounded"
    >
      {{ color.name }}
    </div>
  </div>
</template>

<script>
import { useColors } from '../composables/useColors.js'

export default {
  name: 'ColorExamples',
  setup() {
    const { getPrimaryColor, getSecondaryColor, getColor, colors } = useColors()

    // สร้าง style object
    const primaryStyle = {
      backgroundColor: getPrimaryColor('light'),
      color: getPrimaryColor('dark'),
      padding: '1rem',
      borderRadius: '0.5rem'
    }

    // สร้างรายการสี
    const colorList = [
      { name: 'Primary Dark', value: getPrimaryColor('dark') },
      { name: 'Primary Main', value: getPrimaryColor('main') },
      { name: 'Primary Accent', value: getPrimaryColor('accent') },
      { name: 'Primary Highlight', value: getPrimaryColor('highlight') },
      { name: 'Success', value: getColor('status', 'success') },
      { name: 'Warning', value: getColor('status', 'warning') },
      { name: 'Error', value: getColor('status', 'error') }
    ]

    return {
      primaryStyle,
      colorList,
      colors
    }
  }
}
</script>

<style scoped>
.color-examples {
  padding: 2rem;
}

/* ตัวอย่างการใช้ CSS Variables */
.custom-button {
  background-color: var(--color-primary-main);
  color: var(--color-primary-light);
  border: 2px solid var(--color-primary-accent);
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  transition: all 0.3s ease;
}

.custom-button:hover {
  background-color: var(--color-primary-accent);
  color: var(--color-primary-dark);
}

.custom-button:active {
  background-color: var(--color-primary-highlight);
}
</style>
