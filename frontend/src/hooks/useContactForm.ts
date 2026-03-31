"use client";

import { useState } from "react";

import type { Inquiry } from "@/types/inquiry";

const initialValues: Inquiry = {
  name: "",
  email: "",
  phone: "",
  message: ""
};

export function useContactForm() {
  const [values, setValues] = useState<Inquiry>(initialValues);

  function updateField<K extends keyof Inquiry>(field: K, value: Inquiry[K]) {
    setValues((current) => ({
      ...current,
      [field]: value
    }));
  }

  function resetForm() {
    setValues(initialValues);
  }

  return {
    values,
    updateField,
    resetForm
  };
}
