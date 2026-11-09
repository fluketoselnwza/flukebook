export type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  rating: string;
  color: string;
  accent: string;
  cover: string;
  subtitle: string;
};
export const books: Book[] = [
  {
    id: "the-art-of-slow-living",
    title: "The Art of Slow Living",
    author: "Helena Woods",
    category: "พัฒนาตนเอง",
    price: 249,
    rating: "4.9",
    color: "#d4c9b1",
    accent: "#30463b",
    cover: "slow",
    subtitle: "ศิลปะแห่งการใช้ชีวิตให้ช้าลง",
  },
  {
    id: "midnight-library",
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "วรรณกรรม",
    price: 329,
    rating: "4.8",
    color: "#182f46",
    accent: "#ead1a1",
    cover: "night",
    subtitle: "ห้องสมุดเที่ยงคืน",
  },
  {
    id: "little-things",
    title: "The Little Things",
    author: "Hiroko Nakamura",
    category: "ไลฟ์สไตล์",
    price: 199,
    rating: "4.9",
    color: "#e9b59d",
    accent: "#763f35",
    cover: "flower",
    subtitle: "ความสุขเล็ก ๆ ระหว่างทาง",
  },
  {
    id: "forest-of-stories",
    title: "A Forest of Stories",
    author: "Oliver James",
    category: "วรรณกรรม",
    price: 289,
    rating: "4.7",
    color: "#4b5d45",
    accent: "#e1d3ab",
    cover: "forest",
    subtitle: "ในป่าที่เรื่องราวเติบโต",
  },
  {
    id: "creative-mind",
    title: "The Creative Mind",
    author: "David Miller",
    category: "ธุรกิจ",
    price: 259,
    rating: "4.8",
    color: "#dcb84e",
    accent: "#253c36",
    cover: "abstract",
    subtitle: "ปลุกความคิดสร้างสรรค์ในตัวคุณ",
  },
  {
    id: "beyond-the-horizon",
    title: "Beyond the Horizon",
    author: "Sarah Mitchell",
    category: "ท่องเที่ยว",
    price: 299,
    rating: "4.9",
    color: "#b8c8cc",
    accent: "#23423c",
    cover: "sea",
    subtitle: "ออกเดินทางเพื่อพบตัวเอง",
  },
];
export const categories = [
  "ทั้งหมด",
  "วรรณกรรม",
  "พัฒนาตนเอง",
  "ธุรกิจ",
  "ไลฟ์สไตล์",
  "ท่องเที่ยว",
];
export const chapters = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: [
    "จดหมายจากปลายฝน",
    "ร้านหนังสือที่ไม่มีอยู่ในแผนที่",
    "คนแปลกหน้ากับกาแฟแก้วเดิม",
    "ความลับระหว่างชั้นหนังสือ",
  ][i % 4],
}));

export const novels = [
  {
    id: "rain",
    title: "ร้านหนังสือในวันที่ฝนพรำ",
    author: "ปลายฝน",
    tag: "รักโรแมนติก",
    style: "rain",
    desc: "เมื่อจดหมายฉบับหนึ่ง พาเรากลับมาพบกัน",
    excerpt: [] as string[],
  },
  {
    id: "memory-forest",
    title: "ป่าแห่งความทรงจำ",
    author: "แสงเหนือ",
    tag: "แฟนตาซี",
    style: "woods",
    desc: "ทุกต้นไม้เก็บเรื่องเล่า และทุกความฝันมีทางกลับบ้าน",
    excerpt: [
      "แสงสีทองทอดตัวลงบนพื้นป่าในยามเย็น ต้นไม้สูงใหญ่ยืนเงียบราวกับกำลังฟังเสียงอะไรบางอย่าง ฉันกำจดหมายของคุณยายไว้แน่น ในจดหมายมีเพียงประโยคเดียวว่า จงตามเสียงของต้นไม้ไป",
      "เมื่อก้าวข้ามสะพานหิน ทุกอย่างรอบตัวก็เปลี่ยนไป ใบไม้เรืองแสงสีอ่อน ลำธารสะท้อนภาพที่ไม่ใช่ท้องฟ้า แต่เป็นความทรงจำในวัยเด็กที่ฉันเกือบลืมไปแล้ว",
      "เด็กหญิงคนหนึ่งนั่งอยู่ข้างต้นไม้ใหญ่ เธอเงยหน้าขึ้นแล้วพูดว่า ที่นี่ไม่มีใครหลงทาง มีแต่คนที่ยังจำทางกลับไม่ได้ ฉันจึงนั่งลงข้างเธอและเริ่มเล่าเรื่องราวของตัวเอง",
    ],
  },
  {
    id: "morning-coffee",
    title: "กาแฟแก้วเดิมในวันใหม่",
    author: "วันธรรมดา",
    tag: "ชีวิตประจำวัน",
    style: "coffee",
    desc: "เรื่องเล่าอบอุ่นจากมุมเล็ก ๆ ของเมืองใหญ่",
    excerpt: [
      "เสียงเครื่องบดกาแฟดังขึ้นก่อนพระอาทิตย์จะโผล่พ้นหลังตึก ฉันเปิดร้านในเวลาเดิมทุกวัน จัดเก้าอี้ตรงหน้าต่าง วางแจกันดอกไม้ แล้วปล่อยให้กลิ่นกาแฟค่อย ๆ เติมเต็มห้องเล็ก ๆ",
      "ลูกค้าคนแรกเป็นชายชราที่ถือหนังสือพิมพ์ฉบับเดิมมาเสมอ เขาสั่งกาแฟดำหนึ่งแก้ว แล้วเล่าเรื่องสวนหลังบ้านให้ฟัง วันนี้ดอกมะลิบานแล้ว เขาพูดด้วยรอยยิ้มที่ทำให้เช้าวันธรรมดาสว่างขึ้น",
      "บางทีความสุขก็ไม่ได้ซ่อนอยู่ในที่ไกล มันอยู่ในถ้วยกาแฟที่อุ่นพอดี ในบทสนทนาสั้น ๆ และในความเงียบที่เราไม่ต้องรีบทำลาย ฉันนั่งมองแสงเช้าที่ค่อย ๆ เลื่อนผ่านโต๊ะ แล้วรู้สึกว่าชีวิตกำลังเริ่มต้นใหม่อีกครั้ง",
    ],
  },
];
