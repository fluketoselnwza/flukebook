import Link from "next/link";
export default function NotFound() {
  return (
    <div className="empty" style={{ minHeight: "80vh" }}>
      <span className="eyebrow">404 · A PAGE YET TO BE WRITTEN</span>
      <h1>ยังไม่พบหน้าที่คุณตามหา</h1>
      <p>กลับไปค้นพบเรื่องราวใหม่ที่หน้าแรก</p>
      <Link className="button" href="/">
        กลับหน้าแรก
      </Link>
    </div>
  );
}
