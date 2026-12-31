import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Check, Clapperboard, Download, Layers, X } from "lucide-react";
import { photoURL, type Shot } from "./portfolio";
import { buildPlan, coverageLabel, formats, looks, subjects, type Look, type Plan, type Subject } from "./plans";
import { savePlan } from "./save-plan";

export type PlannerOptions = { claim?: boolean; reference?: Shot; plan?: Plan };

type PlannerProps = {
  options: PlannerOptions;
  onClose: () => void;
  onContinue: (plan?: Plan) => void;
};

const questions = ["What are we shooting?", "Which style feels right?", "What would you like?", "Your shoot plan"];
const mediumIcons = { Photography: Camera, Film: Clapperboard, Both: Layers };

function Thumbnail({ shot }: { shot: Shot }) {
  return (
    <span className="plan-thumb">
      <Image fill alt="" unoptimized src={photoURL(shot.image)} style={{objectPosition: shot.focus}} />
    </span>
  );
}

export function Planner({ options, onClose, onContinue }: PlannerProps) {
  const modal = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(options.reference ? 1 : 0);
  const [draft, setDraft] = useState<Plan>(options.plan ?? {
    subject: options.reference?.category ?? "Fashion", look: "Natural",
    coverage: "Photography", reference: options.reference,
  });
  const [download, setDownload] = useState<"ready" | "started" | "failed">("ready");
  const result = buildPlan(draft);
  const picture = draft.reference ?? subjects[draft.subject].image;

  useEffect(() => {
    const dialog = modal.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    modal.current?.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  }, [step]);

  function choose(choice: Partial<Plan>) {
    setDraft(prev => ({...prev, ...choice}));
    setDownload("ready");
    setStep(step + 1);
  }

  return (
    <dialog ref={modal} className="planner" aria-labelledby="planner-title" onCancel={onClose}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="planner-sheet">
        <div className="plan-photo" aria-hidden="true">
          <Image key={picture.image} src={photoURL(picture.image)} fill unoptimized alt="" style={{objectPosition: picture.focus}} />
        </div>
        <div className="plan-body">
          <div className="plan-toolbar">
            {step > 0 && <button className="edit" onClick={() => setStep(step - 1)}><ArrowLeft /> Back</button>}
            <button aria-label="Close planner" className="close-plan" onClick={onClose}><X size={22} /></button>
          </div>
          <div className="plan-progress" aria-hidden="true">
            {[0,1,2].map(i => <span key={i} className={i <= step ? "filled" : ""} />)}
          </div>
          <div className="plan-stage" key={step}>
            <p className="step-label">
              {step < 3 ? "Step " + (step + 1) + " of 3" : <><Check size={15} /> Plan ready</>}
              {options.claim && <span>10% off your first booking</span>}
            </p>
            <h2 ref={title} tabIndex={-1} id="planner-title">{questions[step]}</h2>
            {step === 0 && (
              <div className="subject-grid">
                {(Object.keys(subjects) as Subject[]).map(subject => (
                  <button key={subject} onClick={() => choose({subject, reference: subject === draft.subject ? draft.reference : undefined})}>
                    <Thumbnail shot={subjects[subject].image} />{subjects[subject].title}
                  </button>
                ))}
              </div>
            )}
            {step === 1 && (
              <>
                <p className="plan-selection">{result.title}{draft.reference && " · " + draft.reference.name}</p>
                <div className="plan-options">
                  {(Object.keys(looks) as Look[]).map(look => (
                    <button key={look} onClick={() => choose({look})}>
                      <Thumbnail shot={looks[look].image} />
                      <span>{look}<small>{looks[look].description}</small></span>
                      <ArrowRight />
                    </button>
                  ))}
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <p className="plan-selection">{result.title} · {draft.look}</p>
                <div className="plan-options">
                  {formats.map(coverage => {
                    const Icon = mediumIcons[coverage];
                    return (
                      <button key={coverage} onClick={() => choose({coverage})}>
                        <Icon /> {coverageLabel(coverage)} <ArrowRight />
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {step === 0 && (
              <button className="skip-plan" onClick={() => onContinue()}>Skip to enquiry <ArrowUpRight size={16} /></button>
            )}
            {step === 3 && (
              <>
                <p className="plan-selection">{result.summary}</p>
                <div className="plan-copy">
                  <p>{result.direction}</p>
                  <h3>Shot list</h3>
                  <ol>{result.ideas.map(idea => <li key={idea}>{idea}</li>)}</ol>
                  <h3>Before the shoot</h3>
                  <p>{result.prep}</p>
                  {draft.reference && <p className="plan-source">Reference · {draft.reference.name}</p>}
                </div>
                <div className="plan-buttons">
                  <button className="ink-button" onClick={() => onContinue(draft)}>Request a quote <ArrowUpRight /></button>
                  <button className="text-link" onClick={async () => {
                    setDownload("ready");
                    try {
                      await savePlan(draft, !!options.claim);
                      setDownload("started");
                    } catch {
                      setDownload("failed");
                    }
                  }}>{download === "started" ? <Check /> : <Download />} Save plan</button>
                </div>
                <span className="sr-only" role="status">{download === "started" && "Download started"}</span>
                {download === "failed" && <p role="alert" className="form-note">We couldn’t save the image. You can still copy your shot list above.</p>}
              </>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}