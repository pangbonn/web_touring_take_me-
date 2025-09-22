// ข้อมูลทริปตัวอย่าง
export const tripsData = [
  {
    id: 1,
    title: "เกาะสมุย 3 วัน 2 คืน",
    description: "สัมผัสความงามของเกาะสมุย พักผ่อนริมชายหาดที่สวยงาม",
    price: 8990,
    duration: "3 วัน 2 คืน",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500",
    location: "เกาะสมุย, สุราษฎร์ธานี",
    features: ["ที่พักโรงแรม 4 ดาว", "อาหารเช้า", "รถรับส่งสนามบิน", "ไกด์ท้องถิ่น"],
    available: true,
    maxGuests: 20,
    startDate: "2024-02-15",
    dateSlots: [
      { id: 1, date: "2024-02-01", label: "วันที่ 1 กุมภาพันธ์", available: true, maxGuests: 10 },
      { id: 2, date: "2024-02-02", label: "วันที่ 2 กุมภาพันธ์", available: true, maxGuests: 10 },
      { id: 3, date: "2024-02-03", label: "วันที่ 3 กุมภาพันธ์", available: true, maxGuests: 8 },
      { id: 4, date: "2024-02-04", label: "วันที่ 4 กุมภาพันธ์", available: true, maxGuests: 12 },
      { id: 5, date: "2024-02-05", label: "วันที่ 5 กุมภาพันธ์", available: true, maxGuests: 10 },
      { id: 6, date: "2024-02-06", label: "วันที่ 6 กุมภาพันธ์", available: true, maxGuests: 8 },
      { id: 7, date: "2024-02-07", label: "วันที่ 7 กุมภาพันธ์", available: true, maxGuests: 10 },
      { id: 8, date: "2024-02-08", label: "วันที่ 8 กุมภาพันธ์", available: true, maxGuests: 12 },
      { id: 9, date: "2024-02-09", label: "วันที่ 9 กุมภาพันธ์", available: true, maxGuests: 8 },
      { id: 10, date: "2024-02-10", label: "วันที่ 10 กุมภาพันธ์", available: true, maxGuests: 10 },
      { id: 11, date: "2024-02-11", label: "วันที่ 11 กุมภาพันธ์", available: false, maxGuests: 0 }
    ],
    previews: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400"
    ]
  },
  {
    id: 2,
    title: "เชียงใหม่ 4 วัน 3 คืน",
    description: "เที่ยวชมวัฒนธรรมล้านนา ชมวัดสวยๆ และช้อปปิ้ง",
    price: 12990,
    duration: "4 วัน 3 คืน",
    image: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=500",
    location: "เชียงใหม่",
    features: ["ที่พักโรงแรม 5 ดาว", "อาหารเช้า", "รถรับส่งสนามบิน", "ไกด์ท้องถิ่น", "เข้าชมวัด"],
    available: true,
    maxGuests: 15,
    startDate: "2024-02-20",
    dateSlots: [
      { id: 1, date: "2024-02-20", label: "วันที่ 20 กุมภาพันธ์", available: true, maxGuests: 8 },
      { id: 2, date: "2024-02-21", label: "วันที่ 21 กุมภาพันธ์", available: true, maxGuests: 7 },
      { id: 3, date: "2024-02-22", label: "วันที่ 22 กุมภาพันธ์", available: true, maxGuests: 5 },
      { id: 4, date: "2024-02-23", label: "วันที่ 23 กุมภาพันธ์", available: true, maxGuests: 8 },
      { id: 5, date: "2024-02-24", label: "วันที่ 24 กุมภาพันธ์", available: true, maxGuests: 7 },
      { id: 6, date: "2024-02-25", label: "วันที่ 25 กุมภาพันธ์", available: true, maxGuests: 5 },
      { id: 7, date: "2024-02-26", label: "วันที่ 26 กุมภาพันธ์", available: true, maxGuests: 8 },
      { id: 8, date: "2024-02-27", label: "วันที่ 27 กุมภาพันธ์", available: true, maxGuests: 7 },
      { id: 9, date: "2024-02-28", label: "วันที่ 28 กุมภาพันธ์", available: true, maxGuests: 5 },
      { id: 10, date: "2024-02-29", label: "วันที่ 29 กุมภาพันธ์", available: true, maxGuests: 8 },
      { id: 11, date: "2024-03-01", label: "วันที่ 1 มีนาคม", available: false, maxGuests: 0 }
    ]
  },
  {
    id: 3,
    title: "ภูเก็ต 5 วัน 4 คืน",
    description: "เพลิดเพลินกับชายหาดที่สวยงามและกิจกรรมทางน้ำ",
    price: 15990,
    duration: "5 วัน 4 คืน",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500",
    location: "ภูเก็ต",
    features: ["ที่พักรีสอร์ท 5 ดาว", "อาหารเช้า", "รถรับส่งสนามบิน", "กิจกรรมทางน้ำ", "สปา"],
    available: true,
    maxGuests: 25,
    startDate: "2024-02-25",
    dateSlots: [
      { id: 1, date: "2024-02-25", label: "วันที่ 25 กุมภาพันธ์", available: true, maxGuests: 12 },
      { id: 2, date: "2024-02-26", label: "วันที่ 26 กุมภาพันธ์", available: true, maxGuests: 13 },
      { id: 3, date: "2024-02-27", label: "วันที่ 27 กุมภาพันธ์", available: true, maxGuests: 12 },
      { id: 4, date: "2024-02-28", label: "วันที่ 28 กุมภาพันธ์", available: true, maxGuests: 13 },
      { id: 5, date: "2024-02-29", label: "วันที่ 29 กุมภาพันธ์", available: true, maxGuests: 12 },
      { id: 6, date: "2024-03-01", label: "วันที่ 1 มีนาคม", available: true, maxGuests: 13 },
      { id: 7, date: "2024-03-02", label: "วันที่ 2 มีนาคม", available: true, maxGuests: 12 },
      { id: 8, date: "2024-03-03", label: "วันที่ 3 มีนาคม", available: true, maxGuests: 13 },
      { id: 9, date: "2024-03-04", label: "วันที่ 4 มีนาคม", available: true, maxGuests: 12 },
      { id: 10, date: "2024-03-05", label: "วันที่ 5 มีนาคม", available: true, maxGuests: 13 },
      { id: 11, date: "2024-03-06", label: "วันที่ 6 มีนาคม", available: false, maxGuests: 0 }
    ]
  },
  {
    id: 4,
    title: "กรุงเทพฯ 2 วัน 1 คืน",
    description: "เที่ยวชมกรุงเทพฯ เมืองหลวงที่เต็มไปด้วยวัฒนธรรม",
    price: 4990,
    duration: "2 วัน 1 คืน",
    image: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=500",
    location: "กรุงเทพมหานคร",
    features: ["ที่พักโรงแรม 4 ดาว", "อาหารเช้า", "รถรับส่งสนามบิน", "ไกด์ท้องถิ่น"],
    available: true,
    maxGuests: 30,
    startDate: "2024-03-01",
    dateSlots: [
      { id: 1, date: "2024-03-01", label: "วันที่ 1 มีนาคม", available: true, maxGuests: 15 },
      { id: 2, date: "2024-03-02", label: "วันที่ 2 มีนาคม", available: true, maxGuests: 15 },
      { id: 3, date: "2024-03-03", label: "วันที่ 3 มีนาคม", available: true, maxGuests: 10 },
      { id: 4, date: "2024-03-04", label: "วันที่ 4 มีนาคม", available: true, maxGuests: 15 },
      { id: 5, date: "2024-03-05", label: "วันที่ 5 มีนาคม", available: true, maxGuests: 15 },
      { id: 6, date: "2024-03-06", label: "วันที่ 6 มีนาคม", available: true, maxGuests: 10 },
      { id: 7, date: "2024-03-07", label: "วันที่ 7 มีนาคม", available: true, maxGuests: 15 },
      { id: 8, date: "2024-03-08", label: "วันที่ 8 มีนาคม", available: true, maxGuests: 15 },
      { id: 9, date: "2024-03-09", label: "วันที่ 9 มีนาคม", available: true, maxGuests: 10 },
      { id: 10, date: "2024-03-10", label: "วันที่ 10 มีนาคม", available: true, maxGuests: 15 },
      { id: 11, date: "2024-03-11", label: "วันที่ 11 มีนาคม", available: false, maxGuests: 0 }
    ]
  },
  {
    id: 5,
    title: "เกาะช้าง 3 วัน 2 คืน",
    description: "ผจญภัยในเกาะช้าง กิจกรรมผจญภัยและธรรมชาติ",
    price: 7990,
    duration: "3 วัน 2 คืน",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500",
    location: "เกาะช้าง, ตราด",
    features: ["ที่พักรีสอร์ท 3 ดาว", "อาหารเช้า", "รถรับส่งสนามบิน", "กิจกรรมผจญภัย"],
    available: true,
    maxGuests: 18,
    startDate: "2024-03-05",
    dateSlots: [
      { id: 1, date: "2024-03-05", label: "วันที่ 5 มีนาคม", available: true, maxGuests: 9 },
      { id: 2, date: "2024-03-06", label: "วันที่ 6 มีนาคม", available: true, maxGuests: 9 },
      { id: 3, date: "2024-03-07", label: "วันที่ 7 มีนาคม", available: true, maxGuests: 9 },
      { id: 4, date: "2024-03-08", label: "วันที่ 8 มีนาคม", available: true, maxGuests: 9 },
      { id: 5, date: "2024-03-09", label: "วันที่ 9 มีนาคม", available: true, maxGuests: 9 },
      { id: 6, date: "2024-03-10", label: "วันที่ 10 มีนาคม", available: true, maxGuests: 9 },
      { id: 7, date: "2024-03-11", label: "วันที่ 11 มีนาคม", available: true, maxGuests: 9 },
      { id: 8, date: "2024-03-12", label: "วันที่ 12 มีนาคม", available: true, maxGuests: 9 },
      { id: 9, date: "2024-03-13", label: "วันที่ 13 มีนาคม", available: true, maxGuests: 9 },
      { id: 10, date: "2024-03-14", label: "วันที่ 14 มีนาคม", available: true, maxGuests: 9 },
      { id: 11, date: "2024-03-15", label: "วันที่ 15 มีนาคม", available: false, maxGuests: 0 }
    ]
  },
  {
    id: 6,
    title: "เชียงราย 3 วัน 2 คืน",
    description: "ชมสามเหลี่ยมทองคำและวัฒนธรรมชนเผ่า",
    price: 6990,
    duration: "3 วัน 2 คืน",
    image: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=500",
    location: "เชียงราย",
    features: ["ที่พักโรงแรม 4 ดาว", "อาหารเช้า", "รถรับส่งสนามบิน", "ไกด์ท้องถิ่น", "เข้าชมหมู่บ้านชนเผ่า"],
    available: true,
    maxGuests: 12,
    startDate: "2024-03-10",
    dateSlots: [
      { id: 1, date: "2024-03-10", label: "วันที่ 10 มีนาคม", available: true, maxGuests: 6 },
      { id: 2, date: "2024-03-11", label: "วันที่ 11 มีนาคม", available: true, maxGuests: 6 },
      { id: 3, date: "2024-03-12", label: "วันที่ 12 มีนาคม", available: true, maxGuests: 6 },
      { id: 4, date: "2024-03-13", label: "วันที่ 13 มีนาคม", available: true, maxGuests: 6 },
      { id: 5, date: "2024-03-14", label: "วันที่ 14 มีนาคม", available: true, maxGuests: 6 },
      { id: 6, date: "2024-03-15", label: "วันที่ 15 มีนาคม", available: true, maxGuests: 6 },
      { id: 7, date: "2024-03-16", label: "วันที่ 16 มีนาคม", available: true, maxGuests: 6 },
      { id: 8, date: "2024-03-17", label: "วันที่ 17 มีนาคม", available: true, maxGuests: 6 },
      { id: 9, date: "2024-03-18", label: "วันที่ 18 มีนาคม", available: true, maxGuests: 6 },
      { id: 10, date: "2024-03-19", label: "วันที่ 19 มีนาคม", available: true, maxGuests: 6 },
      { id: 11, date: "2024-03-20", label: "วันที่ 20 มีนาคม", available: false, maxGuests: 0 }
    ]
  }
]

// ฟังก์ชันสำหรับค้นหาทริป
export function getTripById(id) {
  return tripsData.find(trip => trip.id === parseInt(id))
}

// ฟังก์ชันสำหรับค้นหาทริปแนะนำ (แสดงเฉพาะ 3 ทริปแรก)
export function getFeaturedTrips() {
  return tripsData.slice(0, 3)
}
