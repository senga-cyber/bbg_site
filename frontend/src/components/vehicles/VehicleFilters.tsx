"use client";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

type Option = {
  label: string;
  value: string;
};

type VehicleFiltersProps = {
  searchValue?: string;
  brandValue?: string;
  brandOptions?: Option[];
  onSearchChange?: (value: string) => void;
  onBrandChange?: (value: string) => void;
};

export default function VehicleFilters({
  searchValue = "",
  brandValue = "",
  brandOptions = [],
  onSearchChange,
  onBrandChange
}: VehicleFiltersProps) {
  return (
    <section>
      <Input
        placeholder="Rechercher un vehicule"
        value={searchValue}
        onChange={(event) => onSearchChange?.(event.target.value)}
      />
      <Select
        value={brandValue}
        options={brandOptions}
        onChange={(event) => onBrandChange?.(event.target.value)}
      />
    </section>
  );
}
