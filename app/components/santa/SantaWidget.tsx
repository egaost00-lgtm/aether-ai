"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import type { SantaConfig } from "./SantaAssistantConfig";

const SantaAssistant = dynamic(
  () => import("./SantaAssistant"),
  {
    ssr: false,
    loading: () => null,
  }
);

const santaAdapter: NonNullable<SantaConfig["adapter"]> =
  async (messages, signal) => {
    const conversation = messages.slice(-20).map((message) => ({
      role: message.role,
      content: message.text,
    }));
let market: string | null = null;

try {
  const savedMarket = sessionStorage.getItem(
    "aether-pricing-market"
  );

  if (
    savedMarket === "india" ||
    savedMarket === "uk" ||
    savedMarket === "international"
  ) {
    market = savedMarket;
  }
} catch {
  market = null;
}
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      signal,
     body: JSON.stringify({
  messages: conversation,
  assistant: "santa",
  market,
}),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || "Santa AI is temporarily unavailable."
      );
    }

    if (
      typeof data.reply !== "string" ||
      !data.reply.trim()
    ) {
      throw new Error("Empty AI response.");
    }

    return data.reply.trim();
  };

export default function SantaWidget() {
  const pathname = usePathname();

  const hiddenRoutes = [
    "/admin",
    "/login",
    "/client",
    "/reset-password",
  ];

  if (
    !pathname ||
    hiddenRoutes.some(
      (route) =>
        pathname === route ||
        pathname.startsWith(`${route}/`)
    )
  ) {
    return null;
  }

  return (
    <SantaAssistant
      preview={false}
      config={{
        modelUrl: undefined,
        posterUrl: "/santa-preview.webp",
        avatarUrl: "/santa-avatar.webp",
        adapter: santaAdapter,
      }}
    />
  );
}