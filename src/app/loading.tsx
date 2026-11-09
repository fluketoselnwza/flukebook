export default function Loading() {
  return (
    <div className="container page" role="status" aria-label="กำลังโหลด">
      <div
        className="skeleton"
        style={{ height: 45, width: "45%", marginBottom: 35 }}
      />
      <div className="book-grid">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div className="skeleton" key={i} />
        ))}
      </div>
      <span className="sr-only">กำลังโหลดเรื่องราวของคุณ</span>
    </div>
  );
}
