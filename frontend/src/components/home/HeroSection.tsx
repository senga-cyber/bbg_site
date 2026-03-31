import Link from "next/link";

import SectionTitle from "@/components/common/SectionTitle";

export default function HeroSection() {
  return (
    <section>
      <SectionTitle
        title="Votre mobilite, notre priorite"
        subtitle="Des vehicules et des services adaptes a chaque besoin."
      />
      <Link href="/vehicules">Decouvrir les vehicules</Link>
    </section>
  );
}
