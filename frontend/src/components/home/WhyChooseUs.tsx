const reasons = [
  "Parc de vehicules varie",
  "Accompagnement personnalise",
  "Reservation simple et rapide"
];

export default function WhyChooseUs() {
  return (
    <section>
      <h2>Pourquoi nous choisir</h2>
      <ul>
        {reasons.map((reason) => (
          <li key={reason}>{reason}</li>
        ))}
      </ul>
    </section>
  );
}
