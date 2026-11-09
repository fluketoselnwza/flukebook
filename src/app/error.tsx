"use client";
export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="empty" role="alert">
      <h1>มีบางอย่างสะดุดระหว่างทาง</h1>
      <p>กรุณาลองโหลดเรื่องราวอีกครั้ง</p>
      <button className="button" onClick={reset}>
        ลองอีกครั้ง
      </button>
    </div>
  );
}
