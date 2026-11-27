import servicesData from "../../content/services.json";
import coursesData from "../../content/courses.json";
import blogData from "../../content/blog.json";
import testimonialsData from "../../content/testimonials.json";
import faqsData from "../../content/faqs.json";
import galleryData from "../../content/gallery.json";
import availabilityData from "../../content/availability.json";
import creditsData from "../../content/credits.json";

export interface Service {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  durationMinutes: number;
  priceInr: number;
  priceUsd: number;
  mode: "in_person" | "distance" | "both";
  bufferBefore: number;
  bufferAfter: number;
  image: string;
  featured: boolean;
  benefits: string[];
  whatToExpect: string;
  whoItIsFor: string;
  faqs: { q: string; a: string }[];
}

export interface Course {
  id: string;
  slug: string;
  level: string;
  title: string;
  summary: string;
  duration: string;
  format: string;
  priceInr: number;
  priceUsd: number;
  nextBatch: string;
  seatsLeft: number;
  curriculum: string[];
  includes: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  author: string;
  image: string;
  content: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  sessionType: string;
  mode: "in_person" | "distance";
  quote: string;
}

export interface FaqGroup {
  group: string;
  items: { q: string; a: string }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  credit: string;
}

export interface AvailabilityConfig {
  practitionerTimezone: string;
  minNoticeHours: number;
  bookingWindowDays: number;
  slotStepMinutes: number;
  weeklyRules: {
    weekday: number;
    enabled: boolean;
    start: string;
    end: string;
  }[];
  exceptions: { date: string; reason: string }[];
}

export function getServices(): Service[] {
  return servicesData as Service[];
}

export function getServiceBySlug(slug: string): Service | undefined {
  return getServices().find((s) => s.slug === slug);
}

export function getServiceById(id: string): Service | undefined {
  return getServices().find((s) => s.id === id);
}

export function getCourses(): Course[] {
  return coursesData as Course[];
}

export function getCourseBySlug(slug: string): Course | undefined {
  return getCourses().find((c) => c.slug === slug);
}

export function getBlogPosts(): BlogPost[] {
  return blogData as BlogPost[];
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}

export function getTestimonials(): Testimonial[] {
  return testimonialsData as Testimonial[];
}

export function getFaqGroups(): FaqGroup[] {
  return faqsData as FaqGroup[];
}

export function getGalleryItems(): GalleryItem[] {
  return galleryData as GalleryItem[];
}

export function getAvailabilityConfig(): AvailabilityConfig {
  return availabilityData as AvailabilityConfig;
}

export function getImageCredits() {
  return creditsData;
}
