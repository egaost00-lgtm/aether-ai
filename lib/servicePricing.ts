export type ServiceMarket = "india" | "uk" | "international";

export const servicePricing = {
  businessWebsite: {
    name: "Business Website",
    indiaPrice: "₹50,000+",
    ukPrice: "£1,000+",
    internationalPrice: "$1,500+",
  },

  aiAutomation: {
    name: "AI Automation",
    indiaPrice: "₹1,25,000+",
    ukPrice: "£2,500+",
    internationalPrice: "$3,500+",
  },

  aiAgentDevelopment: {
    name: "AI Agent Development",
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

export function getServicePricingKnowledge(): string {
  const development = Object.values(servicePricing)
    .map(
      (plan) => `
${plan.name}
India (INR): ${plan.indiaPrice}
United Kingdom (GBP): ${plan.ukPrice}
Global (USD): ${plan.internationalPrice}
`
    )
    .join("\n");

  const maintenance = Object.values(carePricing)
    .map(
      (plan) => `
${plan.name}
India (INR): ${plan.indiaPrice}/month
United Kingdom (GBP): ${plan.ukPrice}/month
Global (USD): ${plan.internationalPrice}/month
`
    )
    .join("\n");

  return `
# OFFICIAL AETHER AI SOLUTIONS PRICING

# DEVELOPMENT AND AI ENGINEERING

One-time project starting prices.

${development}

# MONTHLY CARE AND MAINTENANCE

Recurring monthly starting prices.

${maintenance}

# MANDATORY COMMERCIAL RULES

- Use only the approved pricing listed above for
  development and maintenance services.
- Never independently convert currencies.
- Never invent prices or discounts.
- Never calculate foreign prices from Indian prices.
- Respect the selected customer market.
- Enterprise Solutions always requires a custom quote.
- Development prices are one-time starting estimates.
- Care plans are recurring monthly services.
- Dedicated AI agent packages have separate pricing.
- Never confuse custom AI agent development with
  packaged WhatsApp or Instagram AI agents.
- Never include website development automatically
  within Full Business Automation.
- Ask whether the customer already has a website
  before recommending new website development.
- Recommend Business Website for suitable simple
  business websites before recommending an MVP.
- Final scope and commercial terms require confirmation.
- Hosting, taxes, subscriptions and third-party usage
  may involve additional charges.
`;
}