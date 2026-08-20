import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function updateMetaTags(title: string, description: string, path: string) {
  const baseUrl = window.location.origin;
  const fullUrl = `${baseUrl}${path}`;
  const defaultImage = `${baseUrl}/logo.png`;

  // Helper to set or create meta tags
  const setMetaTag = (property: string, content: string, isName = false) => {
    const attribute = isName ? 'name' : 'property';
    let element = document.querySelector(`meta[${attribute}="${property}"]`);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, property);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  // Set Title
  document.title = title;
  
  // Basic Meta Tags
  setMetaTag('description', description, true);
  
  // OpenGraph Meta Tags
  setMetaTag('og:title', title);
  setMetaTag('og:description', description);
  setMetaTag('og:url', fullUrl);
  setMetaTag('og:type', 'website');
  setMetaTag('og:image', defaultImage);
  
  // Twitter Card Meta Tags
  setMetaTag('twitter:card', 'summary_large_image', true);
  setMetaTag('twitter:title', title, true);
  setMetaTag('twitter:description', description, true);
  setMetaTag('twitter:image', defaultImage, true);
}
