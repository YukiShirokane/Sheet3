// ==========================================
// ไฟล์: js-practice-2.js
// วิธีรัน: node js-practice-2.js
// ==========================================

// ------------------------------------------
// ภารกิจที่ 1: ระบบคำนวณค่าจัดส่งอัจฉริยะ
// ------------------------------------------
console.log("--- ภารกิจที่ 1: คำนวณค่าจัดส่ง ---");

const weight = 3.5;           // น้ำหนักสินค้า (กิโลกรัม)
const isRemoteArea = true;    // พื้นที่ห่างไกลหรือไม่
const orderTotal = 1200;      // ยอดสั่งซื้อ (สำหรับเงื่อนไขเพิ่มเติม)

let shippingCost = 0;

if (orderTotal >= 1500 && !isRemoteArea) {
  shippingCost = 0;
  console.log("โปรโมชั่นพิเศษ: ส่งฟรี! ค่าจัดส่ง 0 บาท");
} else {
  // คำนวณค่าส่งตามน้ำหนัก
  if (weight <= 1) {
    shippingCost = 40;
  } else if (weight <= 5) {
    shippingCost = 70;
  } else {
    shippingCost = 120;
  }

  // บวกเพิ่มหากเป็นพื้นที่ห่างไกล
  if (isRemoteArea) {
    shippingCost += 50;
  }

  console.log(`น้ำหนัก ${weight} กก. ค่าจัดส่งรวมคือ ${shippingCost} บาท`);
}

console.log("\n------------------------------------------");

// ------------------------------------------
// ภารกิจที่ 2: ระบบเช็กสต็อกสินค้าออนไลน์
// ------------------------------------------
console.log("--- ภารกิจที่ 2: จัดการคลังสินค้า ---");

const products = [
  { id: 101, name: "คีย์บอร์ดเกมมิ่ง", price: 1290, stock: 3 },
  { id: 102, name: "เมาส์ไร้สาย", price: 590, stock: 15 },
  { id: 103, name: "แผ่นรองเมาส์", price: 250, stock: 2 },
  { id: 104, name: "หูฟังบลูทูธ", price: 890, stock: 8 }
];

// กรองสินค้าที่เหลือน้อยกว่า 5 ชิ้น
const getLowStockProducts = (list) => {
  return list.filter((item) => item.stock < 5);
};

// คำนวณมูลค่าสินค้ารวมทั้งหมดในคลัง
const calculateTotalValue = (list) => {
  return list.reduce((total, item) => total + (item.price * item.stock), 0);
};

// แสดงผลลัพธ์
const lowStockItems = getLowStockProducts(products);
console.log("รายการสินค้าที่ต้องสั่งเติมสต็อก (เหลือน้อยกว่า 5 ชิ้น):");
lowStockItems.forEach((item) => {
  console.log(`- ${item.name} (เหลือ ${item.stock} ชิ้น)`);
});

const totalInventoryValue = calculateTotalValue(products);
console.log(`\nมูลค่าสินค้ารวมทั้งหมดในคลัง: ${totalInventoryValue.toLocaleString()} บาท`);
