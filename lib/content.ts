// All brochure text lives here. Edit text here; the pages pick it up automatically.
// Items marked VERIFY come from public listings (IndiaMART / company profiles) — confirm with ATPL before printing.
export const content = {
  company: "Air Trendz Private Limited",
  short: "ATPL",
  since: "2009", // VERIFY: "incepted in 2009" per public company profile
  city: "Hyderabad, Telangana",
  tagline: ["Comfort.", "Efficiency.", "Reliability."],
  heroLine: "Air conditioning & HVAC solutions for residential and commercial spaces.",
  about:
    "Air Trendz provides air conditioning and HVAC solutions designed to deliver comfort, efficiency and reliable performance for residential and commercial spaces.",
  facts: [
    { k: "Since 2009", v: "Serving Hyderabad" },
    { k: "Homes & businesses", v: "Residential and commercial spaces" },
    { k: "One team", v: "Supply, installation and service" },
  ],
  services: [
    { icon: "install", name: "Installation", text: "Professional AC installation for residential and commercial spaces, from split units to VRF/VRV systems." },
    { icon: "maintain", name: "Maintenance", text: "Regular servicing for reliable performance and lower running costs." },
    { icon: "repair", name: "Repair", text: "Expert troubleshooting and repair services to get you cooling again quickly." },
  ],
  products: [
    { name: "Split Air Conditioners", text: "Efficient cooling for homes, offices and shops." },
    { name: "Cassette Air Conditioners", text: "Ceiling-mounted units with even, draught-free airflow." },
    { name: "VRF / VRV Systems", text: "Multi-zone central cooling for larger buildings." },
    { name: "Ductable AC Systems", text: "Concealed units with ducted air distribution." },
    { name: "HVAC Installation & Maintenance", text: "Project support from layout to long-term service." },
  ],
  alsoSupplied: ["Air handling units", "Ventilation systems"], // VERIFY: listed on public profile
  why: [
    { title: "Complete HVAC Solutions", text: "Equipment, installation and service from one partner." },
    { title: "Professional Installation", text: "Neat, careful work by trained technicians." },
    { title: "Reliable Maintenance", text: "Planned servicing that prevents breakdowns." },
    { title: "Expert Technical Support", text: "Clear answers and quick help when you need it." },
    { title: "Energy-Efficient Systems", text: "Choices that keep comfort high and bills sensible." },
  ],
  contact: {
    phone: "+91 9580738738",
    email: "Chakrapani@airtrendz.co.in",
    website: "www.airtrendz.co.in",
    address: "Sanjeeva Reddy Nagar, Hyderabad, Telangana – 500038",
  },
  // Replace the files in /public/images with real ones (same names) — see README.
  images: {
    logo: "/images/logo.png",
    hero: "/images/hero-units.jpg",
    about: "/images/rooftop-install.jpg",
    services: "/images/technician.jpg",
  },
};
