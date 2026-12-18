"use client";

import {
  Component,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import ChristmasHero from "./ChristmasHero";
import { seasonalConfig, getSeason } from "./season";

class HolidayBoundary extends Component<{
  children: ReactNode;
  original: ReactNode;
}> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed
      ? this.props.original
      : this.props.children;
  }
}

export default function HolidaySwitch({
  children,
  initialGreeting,
}: {
  children: ReactNode;
  initialGreeting: string | null;
}) {
  const [greeting, setGreeting] =
    useState<string | null>(initialGreeting);

  useEffect(() => {
    const refresh = () => {
      setGreeting(getSeason(seasonalConfig.mode));
    };

    refresh();

    const timer = window.setInterval(refresh, 15000);

    document.addEventListener(
      "visibilitychange",
      refresh
    );

    return () => {
      window.clearInterval(timer);

      document.removeEventListener(
        "visibilitychange",
        refresh
      );
    };
  }, []);

  if (!greeting) return <>{children}</>;

  return (
    <HolidayBoundary original={children}>
      <ChristmasHero greeting={greeting} />
    </HolidayBoundary>
  );
}
