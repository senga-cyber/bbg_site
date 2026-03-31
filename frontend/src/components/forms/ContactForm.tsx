"use client";

import type { FormEvent } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

type ContactFormProps = {
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
};

export default function ContactForm({ onSubmit }: ContactFormProps) {
  return (
    <form onSubmit={onSubmit}>
      <Input name="name" placeholder="Nom complet" />
      <Input name="email" type="email" placeholder="Adresse email" />
      <Input name="phone" placeholder="Telephone" />
      <Textarea name="message" placeholder="Votre message" rows={5} />
      <Button type="submit">Envoyer</Button>
    </form>
  );
}
