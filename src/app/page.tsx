import {
  getCourses,
  getFaqGroups,
  getGalleryItems,
  getServices,
  getTestimonials,
} from "@/lib/content";
import { HomeContent } from "@/components/site/HomeContent";

export default function HomePage() {
  const services = getServices();
  const testimonials = getTestimonials();
  const faqGroups = getFaqGroups();
  const courses = getCourses();
  const gallery = getGalleryItems();

  return (
    <HomeContent
      services={services}
      testimonials={testimonials}
      faqGroups={faqGroups}
      courses={courses}
      gallery={gallery}
    />
  );
}
