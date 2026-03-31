"use client";

import type { FormEvent } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

type ReservationFormProps = {
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
};

export default function ReservationForm({ onSubmit }: ReservationFormProps) {
  return (
    <form onSubmit={onSubmit}>
      <Input name="pickupDate" type="date" />
      <Input name="returnDate" type="date" />
      <Input name="pickupLocation" placeholder="Lieu de depart" />
      <Input name="returnLocation" placeholder="Lieu de retour" />
      <Button type="submit">Reserver</Button>
    </form>
  );
}
