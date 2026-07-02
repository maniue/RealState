export const SITE = {
  name: "Estate",
  tagline: "Premium Real Estate",
  email: "hello@estate.com",
  phone: "+1 (415) 555-0100",
  address: "500 Market Street, Suite 1200, San Francisco, CA 94105",
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "Agents", href: "/agents" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  Explore: [
    { label: "Properties", href: "/properties" },
    { label: "Featured Listings", href: "/properties?featured=true" },
    { label: "Our Agents", href: "/agents" },
    { label: "Testimonials", href: "/#testimonials" },
  ],
  Company: [
    { label: "About Us", href: "/#why" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/contact" },
    { label: "Admin Dashboard", href: "/dashboard" },
  ],
  Support: [
    { label: "Help Center", href: "/contact" },
    { label: "Mortgage Calculator", href: "/properties" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};
