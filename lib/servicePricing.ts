export type ServiceMarket = "india" | "uk" | "international";

export const servicePricing = {
  landingPage: {
    name: "Landing Page",
    indiaPrice: "₹25,000+",
    ukPrice: "£500+",
    internationalPrice: "$750+",
  },
  businessWebsite: {
    name: "Business Website",
    indiaPrice: "₹50,000+",
    ukPrice: "£1,000+",
    internationalPrice: "$1,500+",
  },
  ecommerceWebsite: {
    name: "E-commerce Website",
    indiaPrice: "₹1,25,000+",
    ukPrice: "£2,500+",
    internationalPrice: "$3,500+",
  },
  customWebApplication: {
    name: "Custom Web Application",
    indiaPrice: "₹1,50,000+",
    ukPrice: "£3,000+",
    internationalPrice: "$4,000+",
  },
  bookingPlatform: {
    name: "Booking Platform",
    indiaPrice: "₹1,75,000+",
    ukPrice: "£3,500+",
    internationalPrice: "$4,500+",
  },
  mobileApplication: {
    name: "Mobile Application",
    indiaPrice: "₹2,50,000+",
    ukPrice: "£5,000+",
    internationalPrice: "$6,000+",
  },
  aiAgentDevelopment: {
    name: "AI Agent Development",
    indiaPrice: "₹1,00,000+",
    ukPrice: "£2,000+",
    internationalPrice: "$2,500+",
  },
  aiAutomation: {
    name: "AI Automation",
    indiaPrice: "₹1,25,000+",
    ukPrice: "£2,500+",
    internationalPrice: "$3,500+",
  },
  businessDashboard: {
    name: "Business Dashboard",
    indiaPrice: "₹1,00,000+",
    ukPrice: "£2,000+",
    internationalPrice: "$2,500+",
  },
  launchpadMVP: {
    name: "Launchpad MVP",
    indiaPrice: "₹2,50,000+",
    ukPrice: "£5,000+",
    internationalPrice: "$6,000+",
  },
  scaleProduct: {
    name: "Scale Product",
    indiaPrice: "₹5,00,000+",
    ukPrice: "£10,000+",
    internationalPrice: "$12,000+",
  },
  aiTransformation: {
    name: "AI Transformation",
    indiaPrice: "₹12,00,000+",
    ukPrice: "£25,000+",
    internationalPrice: "$30,000+",
  },
  enterpriseSolutions: {
    name: "Enterprise Solutions",
    indiaPrice: "Custom Quote",
    ukPrice: "Custom Quote",
    internationalPrice: "Custom Quote",
  },
} as const;

export const carePricing = {
  websiteCare: {
    name: "Website Care",
    indiaPrice: "₹5,000",
    ukPrice: "£100",
    internationalPrice: "$150",
  },
  essentialCare: {
    name: "Essential Care",
    indiaPrice: "₹20,000",
    ukPrice: "£300",
    internationalPrice: "$450",
  },
  growthCare: {
    name: "Growth Care",
    indiaPrice: "₹40,000",
    ukPrice: "£750",
    internationalPrice: "$1,000",
  },
  scaleReliability: {
    name: "Scale & Reliability",
    indiaPrice: "₹75,000+",
    ukPrice: "£1,500+",
    internationalPrice: "$2,000+",
  },
} as const;


type Rate = {
  name: string;
  indiaPrice: string;
  ukPrice: string;
  internationalPrice: string;
};

function describeRates(plans: Rate[], monthly = false): string {
  const period = monthly ? "/month" : "";
  return plans.map(plan => [
    plan.name,
    `India (INR): ${plan.indiaPrice}${period}`,
    `United Kingdom (GBP): ${plan.ukPrice}${period}`,
    `Global (USD): ${plan.internationalPrice}${period}`,
  ].join("\n")).join("\n\n");
}

export function getServicePricingKnowledge(): string {
  return `
# OFFICIAL AETHER AI SOLUTIONS PRICING

# DEVELOPMENT AND AI ENGINEERING
One-time project starting prices.

${describeRates(Object.values(servicePricing))}

# MONTHLY CARE AND MAINTENANCE
Recurring monthly starting prices.

${describeRates(Object.values(carePricing), true)}

# MANDATORY COMMERCIAL RULES

- Use only the approved pricing listed above for development and maintenance.
- Respect the selected customer market. Ask which market applies if unclear.
- Never independently convert currencies or derive foreign prices from Indian rates.
- Never invent prices, discounts, bundle totals or included hours.
- Enterprise Solutions always requires a custom quote.
- Development prices are one-time starting estimates. Care plans are recurring monthly services.
- Dedicated AI agent packages have separate pricing. Never confuse custom AI agent development with packaged WhatsApp or Instagram AI agents.
- Never include website development automatically within Full Business Automation.
- Ask whether the customer already has a website before recommending new website development.
- Recommend Landing Page for a single campaign, Business Website for simple multi-page sites and E-commerce Website for online sales. Prefer a suitable business website over an MVP.
- For appointment scheduling use Booking Platform. For a browser-based workflow use Custom Web Application. For a phone app use Mobile Application. Confirm target platforms.
- Use Business Dashboard for reporting, AI Automation for connected workflows and AI Agent Development for a custom assistant.
- Website Care is limited to basic website upkeep. Confirm support hours, coverage, response targets and exclusions in writing. Never promise unlimited work or continuous coverage.
- Confirm final scope, deliverables, timelines and commercial terms in writing.
- Hosting, taxes, subscriptions, payment processing and third-party or AI usage may involve additional charges.
`;
}
