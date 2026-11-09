"use client";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";

export function Empty({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href?: string;
}) {
  return (
    <div className="empty">
      <BookOpen size={38} />
      <h3>{title}</h3>
      <p>{description}</p>
      {href && (
        <Link className="button" href={href}>
          ค้นหาหนังสือ <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}
