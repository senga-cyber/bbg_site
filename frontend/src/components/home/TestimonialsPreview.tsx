import SectionTitle from "@/components/common/SectionTitle";

type TestimonialItem = {
  id: string;
  name: string;
  message: string;
};

type TestimonialsPreviewProps = {
  testimonials?: TestimonialItem[];
};

export default function TestimonialsPreview({
  testimonials = []
}: TestimonialsPreviewProps) {
  return (
    <section>
      <SectionTitle
        title="Ce que disent nos clients"
        subtitle="Quelques avis recents."
      />
      <div>
        {testimonials.map((testimonial) => (
          <article key={testimonial.id}>
            <h3>{testimonial.name}</h3>
            <p>{testimonial.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
