import { Booking } from "../booking";
import { Questions } from "../packages";

export const metadata = {
  title: "Contact the studio",
  description: "Talk to Abdul Muneem on WhatsApp or Instagram. Share your shoot date, city and ideas for a custom photography or film quote.",
};

export default function ContactPage() {
  return (
    <div className="inside">
      <Booking page />
      <Questions />
    </div>
  );
}