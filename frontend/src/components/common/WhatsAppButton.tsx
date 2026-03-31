type WhatsAppButtonProps = {
  phoneNumber?: string;
  message?: string;
};

export default function WhatsAppButton({
  phoneNumber = "330000000000",
  message = "Bonjour, je souhaite obtenir plus d'informations."
}: WhatsAppButtonProps) {
  const href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a href={href} target="_blank" rel="noreferrer">
      WhatsApp
    </a>
  );
}
