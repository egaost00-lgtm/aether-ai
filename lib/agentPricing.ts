export type Market = "india" | "uk" | "international";

export const agentPricing = {
  whatsapp: {
    name: "WhatsApp AI Agent",
    pricing: {
      india: {
        setup: "₹75,000",
        monthly: "₹15,000",
      },
      uk: {
        setup: "£1,500",
        monthly: "£300",
      },
      international: {
        setup: "$2,000",
        monthly: "$400",
      },
    },
  },

  instagram: {
    name: "Instagram + Lead Agent",
    pricing: {
      india: {
        setup: "₹1,00,000",
        monthly: "₹20,000",
      },
      uk: {
        setup: "£2,000",
        monthly: "£400",
      },
      international: {
        setup: "$2,500",
        monthly: "$550",
      },
    },
  },

  automation: {
    name: "Full Business Automation",
    pricing: {
      india: {
        setup: "₹2,50,000",
        monthly: "₹50,000",
      },
      uk: {
        setup: "£5,000",
        monthly: "£1,000",
      },
      international: {
        setup: "$6,000",
        monthly: "$1,250",
      },
    },
  },
} as const;

export function getAgentPricingKnowledge(): string {
  return Object.values(agentPricing)
    .map((plan) => `
${plan.name}

India (INR)
One-time setup: ${plan.pricing.india.setup}
Monthly service: ${plan.pricing.india.monthly}/month

United Kingdom (GBP)
One-time setup: ${plan.pricing.uk.setup}
Monthly service: ${plan.pricing.uk.monthly}/month

Global (USD)
One-time setup: ${plan.pricing.international.setup}
Monthly service: ${plan.pricing.international.monthly}/month
`)
    .join("\n");
}
