"use client";

import { useState } from "react";

import type { Vehicle } from "@/types/vehicle";

export function useVehicles() {
  const [vehicles] = useState<Vehicle[]>([]);

  return {
    vehicles,
    isLoading: false,
    error: null as string | null
  };
}
