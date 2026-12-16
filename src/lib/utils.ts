import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const SITE_NAME = "Gipping Studios";
const SITE_URL = "https://gippingstudios.vercel.app";

export function updateMetaTags(
  title: string,
  description: string,
  path: string,
  ogDescription?: string
) {
  const fullUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const defaultImage = `${SITE_URL}/assets/aistudio/gipping-studios-high-resolution-logo_08783315.png`;
  const resolvedOgDescription = ogDescription ?? description;

  // Helper to set or create meta tags
  const setMetaTag = (property: string, content: string, isName = false) => {
    const attribute = isName ? "name" : "property";
    let element = document.querySelector(`meta[${attribute}="${property}"]`);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, property);
      document.head.appendChild(element);
    }
    element.setAttribute("content", content);
  };

  // Set Title & Canonical Link
  document.title = title;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", fullUrl);

  // Basic Meta Tags
  setMetaTag("description", description, true);

  // OpenGraph Meta Tags
  setMetaTag("og:site_name", SITE_NAME);
  setMetaTag("og:title", title);
  setMetaTag("og:description", resolvedOgDescription);
  setMetaTag("og:url", fullUrl);
  setMetaTag("og:type", "website");
  setMetaTag("og:image", defaultImage);

  // Twitter Card Meta Tags
  setMetaTag("twitter:card", "summary_large_image", true);
  setMetaTag("twitter:url", fullUrl, true);
  setMetaTag("twitter:title", title, true);
  setMetaTag("twitter:description", resolvedOgDescription, true);
  setMetaTag("twitter:image", defaultImage, true);
}
