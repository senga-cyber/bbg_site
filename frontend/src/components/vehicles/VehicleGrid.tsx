import EmptyState from "@/components/common/EmptyState";
import type { Vehicle } from "@/types/vehicle";

import VehicleCard from "./VehicleCard";

type VehicleGridProps = {
  vehicles?: Vehicle[];
};

export default function VehicleGrid({ vehicles = [] }: VehicleGridProps) {
  if (vehicles.length === 0) {
    return (
      <EmptyState
        title="Aucun vehicule disponible"
        description="La liste des vehicules sera affichee ici."
      />
    );
  }

  return (
    <div>
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
}
