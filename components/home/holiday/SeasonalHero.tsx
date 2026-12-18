import { connection } from "next/server";
import HeroFigma from "../HeroFigma";
import HolidaySwitch from "./HolidaySwitch";
import { getSeason, seasonalConfig } from "./season";

export default async function SeasonalHero() {
  await connection();

  const greeting = getSeason(seasonalConfig.mode);

  return (
    <HolidaySwitch initialGreeting={greeting}>
      <HeroFigma />
    </HolidaySwitch>
  );
}
