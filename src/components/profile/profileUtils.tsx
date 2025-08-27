import {
  FaLinkedin,
  FaBlogger,
  FaFacebook,
  FaGlobe,
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import React from "react";
import { ContactLink } from "../../types/profile";

// Icon mapping for better performance - avoid switch statements on each render
const SOCIAL_ICONS = {
  linkedin: <FaLinkedin title="LinkedIn" />,
  blog: <FaBlogger title="Blog" />,
  facebook: <FaFacebook title="Facebook" />,
  website: <FaGlobe title="Website" />,
} as const;

const CONTACT_ICONS = {
  tel: <FaPhone title="Phone" />,
  wa: <FaWhatsapp title="WhatsApp" />,
  mailto: <FaEnvelope title="Email" />,
  map: <FaMapMarkerAlt title="Map" />,
} as const;

// Social link icon
export const getLinkIcon = (linkName: string) => {
  const key = linkName.toLowerCase() as keyof typeof SOCIAL_ICONS;
  return SOCIAL_ICONS[key] || <FaGlobe title="Other" />;
};

// Contact icon
export const getContactIcon = (type: string) => {
  const key = type as keyof typeof CONTACT_ICONS;
  return CONTACT_ICONS[key] || <FaPhone title="Contact" />;
};

// Contact href
export const getContactHref = (contact: ContactLink) => {
  switch (contact.type) {
    case "tel":
      return `tel:${contact.value}`;
    case "wa":
      return `https://wa.me/${contact.value.replace(/[^0-9]/g, "")}`;
    case "mailto":
      return `mailto:${contact.value}`;
    case "map":
      return `https://maps.google.com/?q=${encodeURIComponent(contact.value)}`;
    default:
      return "#";
  }
};

// Optimized star rating - use memoization for repeated ratings
const starCache = new Map<number, React.ReactNode[]>();

export const generateStars = (rating: number): React.ReactNode[] => {
  // Check cache first
  if (starCache.has(rating)) {
    return starCache.get(rating)!;
  }

  const stars: React.ReactNode[] = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  // Generate full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push(<span key={`full-${i}`}>★</span>);
  }

  // Add half star if needed
  if (hasHalfStar) {
    stars.push(<span key="half">☆</span>);
  }

  // Add empty stars
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<span key={`empty-${i}`}>☆</span>);
  }

  // Cache the result
  starCache.set(rating, stars);
  return stars;
};
