import Link from "next/link";

export default function CTASection() {
  return (
    <section>
      <h2>Besoin d'une solution sur mesure ?</h2>
      <p>Parlez-nous de votre besoin et nous revenons vers vous rapidement.</p>
      <Link href="/commande">Commander maintenant</Link>
    </section>
  );
}
