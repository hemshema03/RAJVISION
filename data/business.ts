export type ContactPhone = {
  label: string;
  href: `tel:+${string}`;
};

const phones: readonly ContactPhone[] = [
  { label: "+91 94455 26151", href: "tel:+919445526151" },
];

export const business = {
  displayName: "Raj Vision",
  tradeName: "RAJ VISION",
  legalName: "RAJ VISION",
  msmeNumber: "UDYAM-TN-03-0321047",
  registrationLabel: "MSME (Udyam) Registration Number",
  address:
    "8/207, Andal Nagar, Samanaickenpalayam, Vellamadai, Coimbatore, Tamil Nadu 641110",
  streetAddress: "8/207, Andal Nagar, Samanaickenpalayam",
  locality: "Vellamadai",
  district: "Coimbatore",
  region: "Tamil Nadu",
  postalCode: "641110",
  country: "India",
  countryCode: "IN",
  locationLabel: "Vellamadai, Coimbatore",
  siteUrl: "https://rajvision.in",
  logo: "/images/raj-vision-logo.webp",
  whatsapp: {
    label: "+91 99941 26151",
    href: "https://wa.me/919994126151",
  },
  phones,
} as const;

export const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${business.address}, ${business.country}`);
