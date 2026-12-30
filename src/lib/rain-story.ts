export type StoryMode = "read" | "cinema" | "audio";

export type StoryCue = {
  speaker: "narrator" | "min" | "thir";
  start: number;
  end: number;
  text: string;
};

export type StoryScene = {
  id: string;
  title: string;
  place: string;
  start: number;
  image: string;
  alt: string;
  cues: StoryCue[];
};

const media = "/stories/rain";

export const rainStory = {
  title: "ร้านหนังสือในวันที่ฝนพรำ",
  author: "ปลายฝน",
  href: "/read/rain/1",
  synopsis:
    "จดหมายฉบับสุดท้ายของยายพามินมาถึงร้านหนังสือในคืนฝนตก ที่นั่นมีใครบางคนรอเปิดร้านด้วยกันอีกครั้ง",
  duration: 100,
  min: `${media}/min.webp`,
  thir: `${media}/thir.webp`,
  recording: { src: `${media}/soundtrack.mp3`, narration: false } as {
    src: string;
    narration: boolean;
  } | null,
  scenes: [
    {
      id: "awning",
      title: "ซองจดหมายใต้ฝน",
      place: "หน้าร้านหนังสือ",
      start: 0,
      image: `${media}/awning.webp`,
      alt: "หน้าร้านหนังสือไม้ในซอยที่เปียกฝน มีแสงสีอุ่นลอดจากประตู",
      cues: [
        {
          speaker: "narrator",
          start: 2,
          end: 13.5,
          text: "ฝนตกหนักตอนมินเลี้ยวเข้าซอยเก่า เธอหลบใต้กันสาดร้านหนังสือที่กำลังจะปิด ในมือมีซองจดหมายที่ยายฝากไว้ก่อนจากไป",
        },
        {
          speaker: "min",
          start: 15,
          end: 20.5,
          text: "ขอโทษค่ะ ร้านยังเปิดอยู่ไหมคะ ซองนี้จ่าหน้าถึงเจ้าของร้าน",
        },
        {
          speaker: "thir",
          start: 22,
          end: 27.5,
          text: "ยังเปิดอยู่ครับ เข้ามาก่อนเถอะ ฝนสาดถึงตรงนั้นแล้ว",
        },
      ],
    },
    {
      id: "letter",
      title: "ข้อความที่รอคนอ่าน",
      place: "ข้างชั้นหนังสือ",
      start: 31,
      image: `${media}/letter.webp`,
      alt: "ซองจดหมายกับภาพถ่ายวางบนเคาน์เตอร์ไม้ด้านในร้าน",
      cues: [
        {
          speaker: "narrator",
          start: 33,
          end: 46.5,
          text: "ธีร์พลิกซองอย่างระมัดระวัง ข้างในมีรูปถ่ายของยายกับเด็กคนหนึ่งหน้าร้านเดียวกัน ด้านหลังรูปมีข้อความสั้น ๆ ให้คนทั้งสองช่วยกันเปิดร้านในวันพรุ่งนี้",
        },
        {
          speaker: "thir",
          start: 48,
          end: 53.8,
          text: "คนในรูปคือผมครับ คุณยายเคยให้ผมยืมหนังสือเล่มแรก",
        },
        {
          speaker: "min",
          start: 55,
          end: 61,
          text: "ฉันคิดว่ายายฝากให้มาส่งจดหมาย ที่แท้ยายฝากให้ฉันกลับมาที่นี่",
        },
      ],
    },
    {
      id: "tomorrow",
      title: "เปิดร้านอีกครั้ง",
      place: "หลังฝนหยุด",
      start: 62,
      image: `${media}/tomorrow.webp`,
      alt: "โคมไฟสีอุ่นกับรูปถ่ายริมหน้าต่างร้านหนังสือหลังฝนหยุด",
      cues: [
        {
          speaker: "narrator",
          start: 64,
          end: 73.5,
          text: "เมื่อฝนเบาลง มินช่วยธีร์เก็บหนังสือที่เปียกตรงประตู ทั้งคู่ย้ายชั้นไม้พ้นน้ำ แล้ววางรูปถ่ายลงข้างโคมไฟ",
        },
        {
          speaker: "min",
          start: 75,
          end: 81.5,
          text: "พรุ่งนี้เปิดกี่โมงคะ ฉันจะเอาหนังสือของยายมาวางสักเล่ม",
        },
        {
          speaker: "thir",
          start: 82.5,
          end: 86.25,
          text: "เก้าโมงครับ เดี๋ยวผมชงกาแฟรอ",
        },
        {
          speaker: "narrator",
          start: 87,
          end: 97.5,
          text: "คืนนั้นพวกเขาดับไฟทีละดวง เหลือโคมข้างรูปถ่ายไว้หนึ่งดวง ให้คนที่เดินผ่านรู้ว่าร้านจะเปิดอีกครั้ง",
        },
      ],
    },
  ] satisfies StoryScene[],
};

export const speakers = {
  narrator: "ผู้บรรยาย",
  min: "มิน",
  thir: "ธีร์",
};

export function getStorySceneIndex(position: number) {
  return rainStory.scenes.findLastIndex((scene) => position >= scene.start);
}

export function getSceneDuration(index: number) {
  return (
    (rainStory.scenes[index + 1]?.start ?? rainStory.duration) -
    rainStory.scenes[index].start
  );
}
