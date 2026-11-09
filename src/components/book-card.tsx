"use client";
import Link from "next/link";
import { useContext } from "react";
import { Heart, Star } from "lucide-react";
import { Context } from "./app-provider";
import { Cover } from "./book-cover";
import type { Book } from "@/lib/data";

export function BookCard({ book }: { book: Book }) {
  const { state, update, toast } = useContext(Context);
  const saved = state.saved.includes(book.id);
  return (
    <article className="book-card">
      <div className="book-image">
        <Link href={`/store/${book.id}`}>
          <Cover book={book} />
        </Link>
        <button
          className={`save-button ${saved ? "saved" : ""}`}
          aria-label={saved ? "นำออกจากรายการโปรด" : "เพิ่มในรายการโปรด"}
          aria-pressed={saved}
          onClick={() => {
            update({
              saved: saved
                ? state.saved.filter((x) => x !== book.id)
                : [...state.saved, book.id],
            });
            toast(saved ? "นำออกจากรายการโปรดแล้ว" : "เก็บไว้ในรายการโปรดแล้ว");
          }}
        >
          <Heart size={16} fill={saved ? "currentColor" : "none"} />
        </button>
        {book.id === "little-things" && (
          <span className="book-tag">EDITOR’S PICK</span>
        )}
      </div>
      <div className="book-meta">
        <span>{book.category}</span>
        <span className="rating">
          <Star size={11} fill="currentColor" />
          {book.rating}
        </span>
      </div>
      <Link href={`/store/${book.id}`}>
        <h3>{book.title}</h3>
      </Link>
      <p>{book.author}</p>
      <div className="book-price">
        ฿{book.price}
        <span>E-BOOK</span>
      </div>
    </article>
  );
}
