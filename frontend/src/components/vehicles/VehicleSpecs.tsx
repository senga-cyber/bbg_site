type SpecItem = {
  label: string;
  value: string | number;
};

type VehicleSpecsProps = {
  specs?: SpecItem[];
};

export default function VehicleSpecs({ specs = [] }: VehicleSpecsProps) {
  return (
    <ul>
      {specs.map((spec) => (
        <li key={spec.label}>
          <strong>{spec.label}:</strong> {spec.value}
        </li>
      ))}
    </ul>
  );
}
