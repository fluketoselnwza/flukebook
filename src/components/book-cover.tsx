"use client";
import type { Book } from "@/lib/data";

export function Cover({
  book,
  large = false,
}: {
  book: Book;
  large?: boolean;
}) {
  return (
    <div
      className={`book-cover ${book.cover} ${large ? "large" : ""}`}
      style={
        { "--cover": book.color, "--ink": book.accent } as React.CSSProperties
      }
      role="img"
      aria-label={`ปก ${book.title}`}
    >
      <span className="cover-top">THE FLUKEBOOK COLLECTION</span>
      <div className="cover-title">{book.title}</div>
      <div className="cover-art">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <span className="cover-author">{book.author}</span>
      <span className="cover-edition">A BOOK TO GET LOST IN</span>
    </div>
  );
}
