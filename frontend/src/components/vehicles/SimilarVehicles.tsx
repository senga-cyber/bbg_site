import type { Vehicle } from "@/types/vehicle";

import SectionTitle from "@/components/common/SectionTitle";

import VehicleGrid from "./VehicleGrid";

type SimilarVehiclesProps = {
  vehicles?: Vehicle[];
};

export default function SimilarVehicles({
  vehicles = []
}: SimilarVehiclesProps) {
  return (
    <section>
      <SectionTitle
        title="Vehicules similaires"
        subtitle="D'autres options peuvent vous interesser."
      />
      <VehicleGrid vehicles={vehicles} />
    </section>
  );
}
