"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Session } from "./sessions";
import Image from "next/image";
import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { ArrowUpRight } from "lucide-react";
import { photoURL, photos, type Shot } from "./portfolio";
import { type Coverage, type Plan, subjects } from "./plans";
import { Planner, type PlannerOptions } from "./planner";

type Enquiry = {
  shoot: string;
  coverage: Coverage;
  firstBooking: boolean;
  plan?: Plan;
  session?: Session & { category: string };
  brief: string;
};

type ContactDetails = { name: string; city: string; date: string; notes: string };

const BookingContext = createContext<{
  enquiry: Enquiry;
  details: ContactDetails;
  setDetails: Dispatch<SetStateAction<ContactDetails>>;
  setEnquiry: Dispatch<SetStateAction<Enquiry>>;
  planShoot: (options: PlannerOptions) => void;
} | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("BookingFlow is missing");
  return context;
}

export function BookingFlow({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [details, setDetails] = useState<ContactDetails>({ name: "", city: "", date: "", notes: "" });
  const [options, planShoot] = useState<PlannerOptions | null>(null);
  const [enquiry, setEnquiry] = useState<Enquiry>({
    shoot: "", coverage: "Both", firstBooking: false, brief: "",
  });

  function continueToBooking(plan?: Plan) {
    setEnquiry(prev => ({
      ...prev, brief: "", firstBooking: options?.claim || prev.firstBooking,
      ...(plan && { plan, session: undefined, shoot: subjects[plan.subject].service, coverage: plan.coverage }),
    }));
    planShoot(null);
    if (pathname !== "/" && pathname !== "/contact") {
      router.push("/contact");
      return;
    }
    requestAnimationFrame(() => {
      document.getElementById("booking-heading")?.focus({ preventScroll: true });
      document.getElementById("booking")?.scrollIntoView();
    });
  }

  return (
    <BookingContext.Provider value={{ enquiry, setEnquiry, planShoot, details, setDetails }}>
      {children}
      {options && (
        <Planner options={{ ...options, claim: options.claim || enquiry.firstBooking }}
          onClose={() => planShoot(null)} onContinue={continueToBooking} />
      )}
    </BookingContext.Provider>
  );
}

export function Offer() {
  const { planShoot } = useBooking();
  const prints: Shot[] = [photos.scarlet, photos.onyx, photos.saffron];
  return (
    <section className="first-offer" id="offer" aria-labelledby="offer-heading">
      <div className="prints" aria-hidden="true">
        {prints.map(shot => (
          <span key={shot.image}>
            <Image fill unoptimized alt="" src={photoURL(shot.image)} style={{objectPosition: shot.focus}} />
          </span>
        ))}
      </div>
      <div className="offer-text">
        <h2 id="offer-heading"><em>10% off</em> your first booking</h2>
        <p>Plan your shoot in three steps and request a quote.</p>
      </div>
      <button className="ink-button" aria-haspopup="dialog" onClick={() => planShoot({claim: true})}>
        Claim 10% off <ArrowUpRight />
      </button>
    </section>
  );
}