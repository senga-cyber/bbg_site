import type { Vehicle } from "@/types/vehicle";

import SectionTitle from "@/components/common/SectionTitle";
import VehicleGrid from "@/components/vehicles/VehicleGrid";

type FeaturedVehiclesProps = {
  vehicles?: Vehicle[];
};

export default function FeaturedVehicles({
  vehicles = []
}: FeaturedVehiclesProps) {
  return (
    <section>
      <SectionTitle
        title="Vehicules a la une"
        subtitle="Une selection mise en avant sur la page d'accueil."
      />
      <VehicleGrid vehicles={vehicles} />
    </section>
  );
}
