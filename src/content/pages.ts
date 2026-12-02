interface ShellPage {
  slug: string;
  title: string;
  description: string;
  pending?: string;
}

export const pages: ShellPage[] = [
  { slug: 'about', title: 'About', description: 'Correa is an Australian AI education and professional learning provider. We support schools, vocational education providers and universities through courses, workshops, coaching and institutional training.', pending: 'Further details about Correa will be added here.' },
  { slug: 'training-strands', title: 'Training Strands', description: 'Explore four areas of professional learning, each with Beginner, Intermediate and Advanced pathways.' },
  { slug: 'course-catalogue', title: 'Course Catalogue', description: 'Preview the areas of learning that will shape the Correa catalogue.', pending: 'Individual course listings, dates and enrolment details are pending.' },
  { slug: 'institutional-solutions', title: 'Institutional Solutions', description: 'Correa provides workshops, coaching and institutional training for schools, vocational education providers and universities.', pending: 'Institutional programme details and enquiry submission are pending.' },
  { slug: 'pricing-and-booking', title: 'Pricing and Booking', description: 'This page is reserved for course pricing, bookings and discovery calls.', pending: 'Pricing and availability are pending. Online bookings and discovery call scheduling are unavailable.' },
  { slug: 'resources', title: 'Resources', description: 'This page is reserved for AI education and professional learning resources.', pending: 'Resource listings are pending.' },
  { slug: 'faqs', title: 'FAQs', description: 'This page is reserved for common questions about professional learning with Correa.', pending: 'FAQs will be added as course and booking details are confirmed.' },
  { slug: 'contact', title: 'Contact', description: 'This page is reserved for general and institutional enquiries.', pending: 'Contact details and enquiry submission are pending.' },
  { slug: 'learner-area', title: 'Learner Area', description: 'This page is reserved for learner access.', pending: 'Sign-in and access to course materials are unavailable in this phase.' },
  { slug: 'privacy-policy', title: 'Privacy Policy', description: 'This page is reserved for the Correa privacy policy.', pending: 'The privacy policy is pending approval.' },
  { slug: 'terms-and-conditions', title: 'Terms and Conditions', description: 'This page is reserved for the terms and conditions for using Correa services.', pending: 'The terms and conditions are pending approval.' },
  { slug: 'accessibility', title: 'Accessibility', description: 'Correa aims to make AI professional learning accessible. This site uses semantic headings, keyboard-accessible navigation and responsive layouts.', pending: 'A full accessibility statement and feedback contact are pending.' },
];

export const primaryLinks = [
  { href: '/about/', label: 'About' },
  { href: '/training-strands/', label: 'Training Strands' },
  { href: '/course-catalogue/', label: 'Course Catalogue' },
  { href: '/institutional-solutions/', label: 'Institutional Solutions' },
];
