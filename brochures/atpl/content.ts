// All brochure text lives here. Edit text here; the pages pick it up automatically.
// Items marked VERIFY come from public listings (IndiaMART / company profiles) — confirm with ATPL before printing.
export const content = {
  company: "Air Trendz Private Limited",
  short: "ATPL",
  since: "2009", // VERIFY: "incepted in 2009" per public company profile
  city: "Hyderabad, Telangana",
  tagline: ["Comfort.", "Efficiency.", "Reliability."],
  exploreHint: "Turn the pages to explore.",
  clickToOpen: "Click to open",
  copyrightSymbol: "©",
  controls: {
    allBrochures: "All brochures",
    previousPage: "Previous page",
    nextPage: "Next page",
    fullscreen: "Fullscreen",
    page: "Page",
    of: "of",
    companyIntroduction: "Company introduction",
    contactPanel: "Contact Air Trendz",
  },
  seo: {
    heading: "Air Trendz Private Limited — AC & HVAC solutions in Hyderabad",
    services: "Services",
    products: "Products",
    contact: "Contact",
  },
  pageCopy: {
    cover: { eyebrow: "Company brochure" },
    work: {
      eyebrow: "Our work",
      caption: "Residential and commercial installations across Hyderabad.",
    },
    about: { eyebrow: "About us", title: "About Air Trendz" },
    services: { eyebrow: "What we do", title: "Our services" },
    expertSupport: {
      eyebrow: "Expert technical support",
      caption: "Trained technicians who treat every site like their own.",
    },
    products: {
      eyebrow: "Systems we supply",
      title: "Products & services",
      alsoLabel: "Also available:",
    },
    why: { eyebrow: "Why Air Trendz", title: "Why choose us" },
    contact: { eyebrow: "Contact", title: "Get in touch" },
  },
  imageAlt: {
    cover: "Outdoor AC units installed on a glass building",
    work: "Technicians lifting a rooftop AC unit into place",
    about: "Rows of outdoor AC units on a steel frame",
    expertSupport: "Technician fitting ductwork on a ceiling",
    products: "Outdoor AC units on a glass facade",
    why: "Rooftop AC installation in progress",
    contactBackground: "",
    coverLogo: "Air Trendz ATPL logo",
    backLogo: "Air Trendz ATPL logo",
  },
  heroLine: "Air conditioning & HVAC solutions for residential and commercial spaces.",
  loadingText: "Loading brochure",
  share: {
    label: "Share",
    copied: "Brochure link copied",
    copyError: "Unable to copy the brochure link",
  },
  downloadPdf: "Download PDF",
  downloadPdfPath: "/atpl-brochure.pdf",
  pageNames: ["Cover", "Our work", "About us", "Services", "Expert support", "Products", "Why choose us", "Contact"],
  sections: [
    { label: "Cover", index: 0 },
    { label: "About", index: 2 },
    { label: "Services", index: 3 },
    { label: "Products", index: 5 },
    { label: "Why us", index: 6 },
    { label: "Contact", index: 7 },
  ],
  contactActions: {
    call: "Call us",
    whatsapp: "WhatsApp",
    email: "Email us",
    whatsappMessage: "Hello, I would like to know more about your air conditioning and HVAC services.",
  },
  metadata: {
    title: "Air Trendz Private Limited | AC & HVAC Solutions, Hyderabad",
    description: "Installation, maintenance and repair of air conditioning and HVAC systems in Hyderabad. View our online brochure.",
    imageAlt: "Air conditioning units installed on a modern commercial building",
  },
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
