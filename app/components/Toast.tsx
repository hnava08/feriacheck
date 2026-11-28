"use client";

import { useEffect } from "react";

export type ToastKind = "info" | "success" | "error";

export type ToastState = {
  kind: ToastKind;
  message: string;
} | null;

type ToastProps = {
  toast: ToastState;
  onClose: () => void;
};

export function Toast({ toast, onClose }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(onClose, 4200);
    return () => window.clearTimeout(id);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div
      className="fc-toast"
      role="status"
      data-kind={toast.kind}
      aria-live="polite"
    >
      <p>{toast.message}</p>
      <button type="button" className="fc-toast__close" onClick={onClose} aria-label="Cerrar">
        ×
      </button>
    </div>
  );
}
