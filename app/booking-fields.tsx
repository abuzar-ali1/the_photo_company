"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import {
  Aperture, BookOpen, Box, BriefcaseBusiness, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight,
  Clapperboard, Flower2, Heart, MessageCircle, PartyPopper, ScanFace, Shirt, UsersRound,
} from "lucide-react";

const shoots = [
  ["Fashion campaign", Shirt], ["Lookbook", BookOpen],
  ["Product", Box], ["Portrait", ScanFace],
  ["Team portraits", UsersRound], ["Brand film", Clapperboard],
  ["Corporate event", BriefcaseBusiness], ["Wedding", Heart],
  ["Bridal portrait", Flower2], ["Family celebration", PartyPopper],
  ["Other", MessageCircle],
] as const;

type FieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

// Anchor both pickers to their field. Reserve space for the fixed navigation
// and keep the choices scrollable on short screens or when zoomed in.
function usePicker(trigger: FieldProps["triggerRef"]) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    if (!open) return;
    const field = trigger.current!.parentElement!;
    const menu = panel.current!;
    const header = document.querySelector(".masthead");
    function position() {
      const box = field.getBoundingClientRect();
      const headerHeight = header?.getBoundingClientRect().bottom ?? 0;
      const above = box.top - headerHeight - 18;
      const below = window.innerHeight - box.bottom - 18;
      // Measure the entire field, including its label and validation message.
      const space = window.innerHeight - headerHeight - box.height - 28;
      menu.style.setProperty("--available", Math.max(96, space) + "px");
      const height = menu.offsetHeight;
      const up = below < height && above >= height;
      menu.dataset.side = up ? "top" : "bottom";
      if (!up && height > below) {
        menu.scrollIntoView({block: "nearest", inline: "nearest"});
      }
    }
    position();
    const resize = new ResizeObserver(position);
    resize.observe(menu);
    window.addEventListener("resize", position);
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", position);
    };
  }, [open, trigger]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !trigger.current?.parentElement?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open, trigger]);

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function escape(event: KeyboardEvent) {
    if (open && event.key === "Escape") {
      event.preventDefault();
      close();
    }
  }

  return { id, panel, open, setOpen, close, escape };
}

export function ShootField({ value, onChange, error, triggerRef }: FieldProps) {
  const { id, panel, open, setOpen, close, escape } = usePicker(triggerRef);
  const [active, setActive] = useState(0);
  const typed = useRef({ text: "", time: 0 });
  const selected = shoots.findIndex(([name]) => name === value);
  const Icon = shoots[selected]?.[1] ?? Aperture;

  useLayoutEffect(() => {
    if (!open) return;
    const menu = panel.current!;
    const option = menu.children[active] as HTMLElement;
    if (option.offsetTop < menu.scrollTop) menu.scrollTo(0, option.offsetTop);
    if (option.offsetTop + option.offsetHeight > menu.scrollTop + menu.clientHeight) {
      menu.scrollTo(0, option.offsetTop + option.offsetHeight - menu.clientHeight);
    }
  }, [open, active, panel]);

  function choose(index: number) {
    onChange(shoots[index][0]);
    close();
  }

  function onKey(event: KeyboardEvent<HTMLButtonElement>) {
    const key = event.key;
    if (event.ctrlKey || event.metaKey || key === "Escape") return;
    if (key === "Tab") {
      setOpen(false);
      return;
    }

    const last = shoots.length - 1;
    let next = active;
    if (key === "Enter" || key === " ") {
      if (!open) return;
      event.preventDefault();
      choose(active);
      return;
    } else if (key === "Home") next = 0;
    else if (key === "End") next = last;
    else if (key.startsWith("Arrow")) {
      const forward = key === "ArrowDown" || key === "ArrowRight";
      const columns = panel.current && getComputedStyle(panel.current).gridTemplateColumns.split(" ").length;
      const step = (key === "ArrowDown" || key === "ArrowUp") && columns === 2 ? 2 : 1;
      next = open ? active + (forward ? step : -step) : selected >= 0 ? selected : forward ? 0 : last;
    } else if (key.length === 1) {
      const input = typed.current;
      input.text = (event.timeStamp - input.time < 650 ? input.text : "") + key.toLowerCase();
      input.time = event.timeStamp;
      next = shoots.findIndex(([name]) => name.toLowerCase().startsWith(input.text));
      if (next === -1) return;
    } else return;
    event.preventDefault();
    setActive(Math.max(0, Math.min(last, next)));
    setOpen(true);
  }

  return (
    <div className="choice-field" onKeyDown={escape}>
      <label id={id + "-label"} htmlFor={id}>Type of shoot</label>
      <button id={id} type="button" ref={triggerRef} className="field-trigger" role="combobox"
        aria-labelledby={id + "-label"} aria-expanded={open} aria-controls={open ? id + "-menu" : undefined}
        aria-activedescendant={open ? id + "-" + active : undefined} aria-required="true"
        aria-invalid={!!error} aria-describedby={error ? id + "-error" : undefined}
        onKeyDown={onKey} onClick={() => { setActive(Math.max(0, selected)); setOpen(!open); }}>
        <Icon /><span key={value} className={value ? "" : "prompt"}>{value || "Choose a shoot"}</span><ChevronDown />
      </button>
      {error && <p className="field-error" id={id + "-error"}>{error}</p>}
      {open && (
        <div className="field-popup shoot-choices" ref={panel} id={id + "-menu"} role="listbox" aria-labelledby={id + "-label"}>
          {shoots.map(([name, Glyph], i) => (
            <div key={name} id={id + "-" + i} role="option" aria-selected={value === name}
              data-active={active === i} onMouseMove={() => setActive(i)}
              onMouseDown={event => event.preventDefault()} onClick={() => choose(i)}>
              <Glyph /> {name}{value === name && <Check />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function studioToday() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Karachi" }).format(new Date());
}

const monthFormat = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
const fullDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "full" });
const dateOf = (value: string) => new Date(value + "T12:00:00");
const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join("-");

function Calendar({ value, onChange }: Pick<FieldProps, "value" | "onChange">) {
  const today = studioToday();
  const [cursor, setCursor] = useState(value >= today ? value : today);
  const focusDay = useRef(true);
  const dayButton = useRef<HTMLButtonElement>(null);
  const current = dateOf(cursor);
  const year = current.getFullYear();
  const month = current.getMonth();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const monthKey = cursor.slice(0, 7);

  useLayoutEffect(() => {
    if (focusDay.current) {
      dayButton.current?.focus({preventScroll: true});
      focusDay.current = false;
    }
  }, [cursor]);

  function move(date: Date, focus = true) {
    const next = iso(date);
    focusDay.current = focus;
    setCursor(next < today ? today : next);
  }

  function stepMonth(delta: number, focus = false) {
    const last = new Date(year, month + delta + 1, 0).getDate();
    move(new Date(year, month + delta, Math.min(current.getDate(), last)), focus);
  }

  function navigate(event: KeyboardEvent) {
    const weekday = (current.getDay() + 6) % 7;
    const shifts: Record<string, number> = {
      ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -weekday, End: 6 - weekday,
    };
    if (event.key === "PageDown" || event.key === "PageUp") stepMonth(event.key === "PageDown" ? 1 : -1, true);
    else if (event.key in shifts) move(new Date(year, month, current.getDate() + shifts[event.key]));
    else return;
    event.preventDefault();
  }

  return (
    <>
      <div className="calendar-head">
        <button type="button" aria-label="Previous month" disabled={monthKey <= today.slice(0, 7)} onClick={() => stepMonth(-1)}><ChevronLeft /></button>
        <h3 aria-live="polite">{monthFormat.format(current)}</h3>
        <button type="button" aria-label="Next month" onClick={() => stepMonth(1)}><ChevronRight /></button>
      </div>
      <div className="calendar-days" onKeyDown={navigate} key={monthKey}>
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(label => <span key={label}>{label}</span>)}
        {Array.from({length: days}, (_, i) => {
          const day = monthKey + "-" + pad(i + 1);
          return (
            <button type="button" key={day} disabled={day < today} tabIndex={day === cursor ? 0 : -1}
              ref={day === cursor ? dayButton : undefined} style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
              aria-label={fullDate.format(dateOf(day))} aria-current={day === today ? "date" : undefined}
              aria-pressed={day === value} onClick={() => onChange(day)}>
              {i + 1}
            </button>
          );
        })}
      </div>
      <div className="calendar-foot">
        <button type="button" onClick={() => onChange("")}>Keep date flexible</button>
        <button type="button" onClick={() => onChange(today)}>Today</button>
      </div>
    </>
  );
}

export function DateField({ value, onChange, error, triggerRef }: FieldProps) {
  const { id, panel, open, setOpen, close, escape } = usePicker(triggerRef);
  return (
    <div className="choice-field date-choice" onKeyDown={escape}>
      <label htmlFor={id}>Preferred date <small>(optional)</small></label>
      <button type="button" className="field-trigger" ref={triggerRef} id={id}
        aria-expanded={open} aria-haspopup="dialog" aria-controls={open ? id + "-calendar" : undefined}
        data-invalid={!!error} aria-describedby={error ? id + "-error" : id + "-date"}
        onClick={() => setOpen(!open)}>
        <CalendarDays /><span key={value} id={id + "-date"} className={value ? "" : "prompt"}>{value ? dateFormat.format(dateOf(value)) : "Select a date"}</span><ChevronDown />
      </button>
      {error && <p className="field-error" id={id + "-error"}>{error}</p>}
      {open && (
        <div className="field-popup calendar" id={id + "-calendar"} ref={panel} role="dialog" aria-label="Choose a date">
          <Calendar value={value} onChange={date => { onChange(date); close(); }} />
        </div>
      )}
    </div>
  );
}