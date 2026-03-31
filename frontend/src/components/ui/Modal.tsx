"use client";

import type { ReactNode } from "react";

import Button from "./Button";

type ModalProps = {
  isOpen: boolean;
  title?: string;
  children: ReactNode;
  onClose?: () => void;
};

export default function Modal({
  isOpen,
  title,
  children,
  onClose
}: ModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div role="dialog" aria-modal="true">
      <div>
        {title ? <h2>{title}</h2> : null}
        <div>{children}</div>
        <Button type="button" variant="secondary" onClick={onClose}>
          Fermer
        </Button>
      </div>
    </div>
  );
}
