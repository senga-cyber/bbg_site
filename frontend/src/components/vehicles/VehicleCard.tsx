import Link from "next/link";

import type { Vehicle } from "@/types/vehicle";

type VehicleCardProps = {
  vehicle: Vehicle;
};

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <article>
      <h3>{vehicle.name}</h3>
      <p>
        {vehicle.brand} {vehicle.model}
      </p>
      {vehicle.pricePerDay ? <p>{vehicle.pricePerDay} / jour</p> : null}
      <Link href={`/vehicules/${vehicle.slug}`}>Voir le detail</Link>
    </article>
  );
}
