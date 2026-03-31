"use client";

import type { FormEvent } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";

type CustomOrderFormProps = {
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
};

const orderTypes = [
  { label: "Selectionner un type", value: "" },
  { label: "Import", value: "import" },
  { label: "Achat local", value: "local" },
  { label: "Service VIP", value: "vip" }
];

export default function CustomOrderForm({ onSubmit }: CustomOrderFormProps) {
  return (
    <form onSubmit={onSubmit}>
      <Input name="name" placeholder="Nom complet" />
      <Input name="phone" placeholder="Telephone" />
      <Select name="orderType" options={orderTypes} />
      <Textarea
        name="details"
        placeholder="Decrivez votre commande personnalisee"
        rows={6}
      />
      <Button type="submit">Envoyer la commande</Button>
    </form>
  );
}
