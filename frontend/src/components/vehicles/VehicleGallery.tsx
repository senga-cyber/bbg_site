type VehicleGalleryProps = {
  images?: string[];
};

export default function VehicleGallery({
  images = []
}: VehicleGalleryProps) {
  if (images.length === 0) {
    return <p>Aucune image disponible.</p>;
  }

  return (
    <div>
      {images.map((image, index) => (
        <img key={`${image}-${index}`} src={image} alt={`Vehicule ${index + 1}`} />
      ))}
    </div>
  );
}
