export type SocialIconName =
  | "facebook"
  | "twitter"
  | "linkedin"
  | "youtube"
  | "instagram";

export interface SocialLink {
  name: string;
  icon: SocialIconName;
  href: string;
}

export interface TopbarVariant {
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  social: SocialLink[];
}

export interface NavDropdownItem {
  name: string;
  href: string;
}

export interface NavLinkItem {
  name: string;
  href: string;
  active?: boolean;
  hasDropdown?: boolean;
  children?: NavDropdownItem[];
}

export interface HeaderVariant {
  logo: string;
  logoAlt: string;
  links: NavLinkItem[];
  button: string;
  buttonHref: string;
}

export interface TopbarSection {
  variants: {
    AgrivitaTopbar1: TopbarVariant;
  };
}

export interface HeaderSection {
  variants: {
    AgrivitaHeader1: HeaderVariant;
  };
}

export interface HeroActionButton {
  text: string;
  href: string;
}

export interface HeroVariant {
  eyebrow: string;
  titleLine1Prefix: string;
  titleHighlight: string;
  titleLine2: string;
  description: string;
  primaryButton: HeroActionButton;
  secondaryButton: HeroActionButton;
  backgroundImage: string;
  backgroundAlt: string;
}

export interface HeroSection {
  variants: {
    AgrivitaHero1: HeroVariant;
  };
}

export interface AboutVariant {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  paragraph1Prefix: string;
  brandName: string;
  paragraph1AfterBrand: string;
  paragraph2: string;
  buttonText: string;
  buttonHref: string;
  image: string;
  imageAlt: string;
}

export interface AboutSection {
  variants: {
    AgrivitaAbout1: AboutVariant;
  };
}

export interface ServicesVariant {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  items: ServiceCardItem[];
}

export interface ServicesSection {
  variants: {
    AgrivitaServices1: ServicesVariant;
  };
}

export type ProcessStatIcon = "clients" | "experience" | "assets";

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStatItem {
  icon: ProcessStatIcon;
  value: string;
  label: string;
}

export interface ProcessVariant {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  image: string;
  imageAlt: string;
  steps: ProcessStepItem[];
  stats: ProcessStatItem[];
}

export interface ProcessSection {
  variants: {
    AgrivitaProcess1: ProcessVariant;
  };
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  image: string;
  imageAlt: string;
  rating: number;
}

export interface TestimonialsVariant {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  buttonText: string;
  buttonHref: string;
  items: TestimonialItem[];
}

export interface TestimonialsSection {
  variants: {
    AgrivitaTestimonials1: TestimonialsVariant;
  };
}

export interface BlogsVariant {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleHighlight: string;
  buttonText: string;
  buttonHref: string;
  items: BlogCardItem[];
}

export interface BlogsSection {
  variants: {
    AgrivitaBlogs1: BlogsVariant;
  };
}

export type FooterContactIcon = "location" | "email" | "phone" | "clock";

export interface FooterLinkItem {
  name: string;
  href: string;
}

export interface FooterContactItem {
  icon: FooterContactIcon;
  text: string;
  href?: string;
}

export interface FooterVariant {
  logo: string;
  logoAlt: string;
  description: string;
  social: SocialLink[];
  quickLinksTitle: string;
  quickLinks: FooterLinkItem[];
  servicesTitle: string;
  servicesLinks: FooterLinkItem[];
  contactTitle: string;
  contactItems: FooterContactItem[];
  copyrightText: string;
  poweredByPrefix: string;
  poweredByName: string;
  poweredByHref: string;
  backToTopLabel: string;
}

export interface FooterSection {
  variants: {
    AgrivitaFooter1: FooterVariant;
  };
}

export interface PageBannerVariant {
  title: string;
  homeLabel: string;
  homeHref: string;
  currentLabel: string;
  backgroundImage: string;
  backgroundAlt: string;
}

export interface PageBannerSection {
  variants: {
    AgrivitaAboutBanner1: PageBannerVariant;
    AgrivitaTeamBanner1: PageBannerVariant;
    AgrivitaPartnerBanner1: PageBannerVariant;
    AgrivitaTestimonialsBanner1: PageBannerVariant;
    AgrivitaServicesBanner1: PageBannerVariant;
    AgrivitaServiceDetailBanner1: PageBannerVariant;
    AgrivitaBlogsBanner1: PageBannerVariant;
    AgrivitaBlogDetailBanner1: PageBannerVariant;
    AgrivitaContactBanner1: PageBannerVariant;
    AgrivitaFAQBanner1: PageBannerVariant;
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQVariant {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  items: FAQItem[];
  helpTitle: string;
  helpDescription: string;
  helpButtonText: string;
  helpButtonHref: string;
}

export interface FAQSection {
  variants: {
    AgrivitaFAQ1: FAQVariant;
  };
}

export interface ContactInfoCardItem {
  icon: "phone" | "email" | "location";
  title: string;
  value: string;
  subtitle: string;
  href?: string;
}

export interface ContactFormConfig {
  title: string;
  subtitle: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  servicePlaceholder: string;
  serviceOptions: string[];
  messagePlaceholder: string;
  consentLabel: string;
  submitText: string;
  securityNote: string;
  successMessage: string;
}

export interface ContactOfficeInfo {
  title: string;
  companyName: string;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  hours: string;
  image: string;
  imageAlt: string;
  mapEmbedUrl: string;
  mapTitle: string;
}

export interface ContactVariant {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  infoCards: ContactInfoCardItem[];
  form: ContactFormConfig;
  office: ContactOfficeInfo;
}

export interface ContactSection {
  variants: {
    AgrivitaContact1: ContactVariant;
  };
}

export interface BlogDetailPoint {
  number: string;
  title: string;
  description: string;
}

export interface BlogDetailData {
  fullDate: string;
  author: string;
  categoryLabel: string;
  readTime: string;
  titleLine1: string;
  titleHighlight: string;
  intro: string;
  points: BlogDetailPoint[];
  conclusionTitle: string;
  conclusionText: string;
}

export interface BlogCardItem {
  slug: string;
  day: string;
  monthYear: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  buttonText: string;
  href: string;
  details?: BlogDetailData;
}

export interface BlogsPageSection {
  variants: {
    AgrivitaBlogsPage1: BlogsVariant;
  };
}

export type ServiceBenefitIconName = "chart" | "shield" | "users" | "document";

export interface ServiceBenefitItem {
  icon: ServiceBenefitIconName;
  title: string;
  description: string;
}

export interface ServiceDetailData {
  overviewEyebrow: string;
  overviewTitleLine1: string;
  overviewTitleHighlight: string;
  paragraphs: string[];
  benefitsEyebrow: string;
  benefits: ServiceBenefitItem[];
}

export interface ServiceSidebarContactItem {
  icon: "phone" | "email" | "location";
  title: string;
  subtitle: string;
  href?: string;
}

export interface ServiceDetailSidebar {
  servicesListTitle: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaButtonHref: string;
  assistanceTitle: string;
  assistanceItems: ServiceSidebarContactItem[];
}

export interface ServiceCardItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  buttonText: string;
  href: string;
  details?: ServiceDetailData;
}

export interface ServicesPageVariant extends ServicesVariant {
  sidebar: ServiceDetailSidebar;
}

export interface ServicesPageSection {
  variants: {
    AgrivitaServicesPage1: ServicesPageVariant;
  };
}

export interface TestimonialsPageVariant {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  items: TestimonialItem[];
}

export interface TestimonialsPageSection {
  variants: {
    AgrivitaTestimonialsPage1: TestimonialsPageVariant;
  };
}

export interface PartnerItem {
  name: string;
  image: string;
  imageAlt: string;
}

export interface PartnersVariant {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  items: PartnerItem[];
}

export interface PartnersSection {
  variants: {
    AgrivitaPartners1: PartnersVariant;
  };
}

export type ExpertiseIconName = "chart" | "pie" | "coins" | "document";

export interface TeamExpertiseItem {
  icon: ExpertiseIconName;
  title: string;
  description: string;
}

export interface TeamEducationItem {
  title: string;
  institution: string;
}

export interface TeamContactDetails {
  email: string;
  emailHref: string;
  phone: string;
  phoneHref: string;
  location: string;
  linkedin: string;
  linkedinHref: string;
}

export interface TeamMemberDetails {
  firstName: string;
  lastName: string;
  designation: string;
  paragraphs: string[];
  downloadTitle: string;
  downloadSubtitle: string;
  contact: TeamContactDetails;
  followTitle: string;
  social: SocialLink[];
  expertiseTitle: string;
  expertise: TeamExpertiseItem[];
  educationTitle: string;
  education: TeamEducationItem[];
}

export interface TeamMemberItem {
  slug: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  href: string;
  details: TeamMemberDetails;
}

export interface TeamVariant {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  items: TeamMemberItem[];
}

export interface TeamSection {
  variants: {
    AgrivitaTeam1: TeamVariant;
  };
}

export interface AgrivitaSections {
  Topbar: TopbarSection;
  Header: HeaderSection;
  Hero: HeroSection;
  About: AboutSection;
  Services: ServicesSection;
  Process: ProcessSection;
  Testimonials: TestimonialsSection;
  Blogs: BlogsSection;
  Footer: FooterSection;
  PageBanner: PageBannerSection;
  Team: TeamSection;
  Partners: PartnersSection;
  TestimonialsPage: TestimonialsPageSection;
  ServicesPage: ServicesPageSection;
  BlogsPage: BlogsPageSection;
  Contact: ContactSection;
  FAQ: FAQSection;
}

export interface AgrivitaSiteContent {
  Agrivita: {
    sections: AgrivitaSections;
  };
}
