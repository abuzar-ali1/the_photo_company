import { Booking } from "./booking";
import { Cinema } from "./cinema";
import { Offer } from "./flow";
import { Hero } from "./hero";
import { Work } from "./work";
import { Studio } from "./studio";
import { Stories } from "./stories";
import { JournalPreview } from "./journal";

export default function Home() {
  return (
    <>
      <Hero />
      <Offer />
      <Work />
      <Cinema />
      <Studio />
      <Stories />
      <JournalPreview />
      <Booking />
    </>
  );
}