type EmptyStateProps = {
  title?: string;
  description?: string;
};

export default function EmptyState({
  title = "Aucun contenu",
  description = "Rien a afficher pour le moment."
}: EmptyStateProps) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
