"use client";

import { useState } from "react";

export type Testimonial = {
  id: string;
  name: string;
  message: string;
};

export function useTestimonials() {
  const [testimonials] = useState<Testimonial[]>([]);

  return {
    testimonials,
    isLoading: false,
    error: null as string | null
  };
}
