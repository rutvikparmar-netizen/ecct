import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Benefits } from "@/components/sections/benefits";
import { Conditions } from "@/components/sections/conditions";
import { Devices } from "@/components/sections/devices";
import { Expect } from "@/components/sections/expect";
import { Wear } from "@/components/sections/wear";
import { Stories } from "@/components/sections/stories";
import { Gallery } from "@/components/sections/gallery";
import { Consultation } from "@/components/sections/consultation";

// Section order follows the current ecct-cancer.com homepage.
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <HowItWorks />
      <Benefits />
      <Conditions />
      <Devices />
      <Expect />
      <Wear />
      <Stories />
      <Gallery />
      <Consultation />
    </>
  );
}
