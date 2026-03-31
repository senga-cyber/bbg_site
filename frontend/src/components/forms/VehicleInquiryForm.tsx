"use client";

import type { FormEvent } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

type VehicleInquiryFormProps = {
  vehicleName?: string;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
};

export default function VehicleInquiryForm({
  vehicleName,
  onSubmit
}: VehicleInquiryFormProps) {
  return (
    <form onSubmit={onSubmit}>
      <Input
        name="vehicle"
        placeholder="Vehicule concerne"
        defaultValue={vehicleName}
      />
      <Input name="name" placeholder="Votre nom" />
      <Input name="email" type="email" placeholder="Votre email" />
      <Textarea name="message" placeholder="Precisez votre demande" rows={5} />
      <Button type="submit">Demander des informations</Button>
    </form>
  );
}
