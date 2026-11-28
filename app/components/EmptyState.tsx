import Link from "next/link";
import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  body: string;
  actionHref?: string;
  actionLabel?: string;
  children?: ReactNode;
};

export function EmptyState({
  title,
  body,
  actionHref,
  actionLabel,
  children,
}: EmptyStateProps) {
  return (
    <div className="fc-empty">
      <h2 className="fc-empty__title">{title}</h2>
      <p className="fc-empty__body">{body}</p>
      {actionHref && actionLabel ? (
        <Link href={actionHref} className="fc-btn">
          {actionLabel}
        </Link>
      ) : null}
      {children}
    </div>
  );
}
