import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Heart, Minus, Plus } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { TerminalWindow } from "../ui/TerminalWindow";
import { cn } from "../../utils/cn";
import { submitRsvp } from "../../data/rsvpService";
import type { RsvpEvent, RsvpPayload } from "../../data/rsvpService";

type Status = "idle" | "submitting" | "success" | "error";

const EVENT_OPTIONS: { id: RsvpEvent; label: string }[] = [
  { id: "wedding", label: "Wedding Ceremony" },
  { id: "reception", label: "Reception" },
];

export function RSVPSection() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<RsvpPayload["attending"] | null>(null);
  const [events, setEvents] = useState<Set<RsvpEvent>>(new Set());
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState("");
  const [nameError, setNameError] = useState("");
  const [attendingError, setAttendingError] = useState("");
  const [eventsError, setEventsError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [lastWish, setLastWish] = useState<{ name: string; message: string } | null>(null);

  const toggleEvent = (id: RsvpEvent) => {
    setEvents((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    if (eventsError) setEventsError("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    let hasError = false;

    if (!trimmedName) {
      setNameError("required field.");
      hasError = true;
    } else {
      setNameError("");
    }

    if (!attending) {
      setAttendingError("select a response.");
      hasError = true;
    } else {
      setAttendingError("");
    }

    if (attending === "yes" && events.size === 0) {
      setEventsError("select at least one event.");
      hasError = true;
    } else {
      setEventsError("");
    }

    if (hasError) return;

    setStatus("submitting");
    const result = await submitRsvp({
      name: trimmedName,
      attending: attending!,
      events: attending === "yes" ? Array.from(events) : [],
      guestCount: attending === "yes" ? guestCount : 0,
      message: message.trim(),
    });

    if (result.success) {
      setStatus("success");
      if (message.trim()) {
        setLastWish({ name: trimmedName, message: message.trim() });
      }
    } else {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setName("");
    setAttending(null);
    setEvents(new Set());
    setGuestCount(1);
    setMessage("");
    setStatus("idle");
  };

  return (
    <section id="rsvp" className="relative bg-void px-6 py-24 md:py-32">
      <SectionHeading eyebrow="// respond" title="RSVP" />

      <div className="mx-auto mt-14 max-w-xl">
        <TerminalWindow title="rsvp.sh">
          {status === "success" ? (
            <div className="flex flex-col items-center gap-5 px-8 py-14 text-center">
              <Heart className="h-7 w-7 text-cyan" strokeWidth={1.25} />
              <p className="font-mono text-sm text-green">✓ response committed{name.trim() ? ` — ${name.trim()}` : ""}</p>
              <p className="max-w-sm text-sm text-ink-dim">
                Your response has been received. We're so glad to have you with us as we celebrate.
              </p>
              {lastWish && (
                <blockquote className="mt-2 max-w-sm border-l border-cyan/40 pl-4 text-left text-sm italic text-ink-dim">
                  "{lastWish.message}"
                  <span className="mt-2 block font-mono text-xs not-italic uppercase tracking-[0.2em] text-ink-dim/70">
                    — {lastWish.name}
                  </span>
                </blockquote>
              )}
              <button
                onClick={resetForm}
                className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-cyan underline-offset-4 hover:underline"
              >
                submit another response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-7 p-6" noValidate>
              <div>
                <label htmlFor="rsvp-name" className="mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                  --name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError) setNameError("");
                  }}
                  placeholder="full name"
                  className="w-full rounded border border-line bg-panel-light px-4 py-3 font-mono text-sm text-ink placeholder:text-ink-dim/50 focus:border-cyan focus:outline-none"
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? "rsvp-name-error" : undefined}
                />
                {nameError && (
                  <p id="rsvp-name-error" className="mt-2 font-mono text-xs text-amber">
                    error: {nameError}
                  </p>
                )}
              </div>

              <div>
                <span className="mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-cyan">--attending</span>
                <div className="flex gap-3">
                  {(["yes", "no"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setAttending(option);
                        if (attendingError) setAttendingError("");
                      }}
                      className={cn(
                        "flex-1 rounded border px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] transition-colors",
                        attending === option
                          ? "border-cyan bg-cyan text-void"
                          : "border-line text-ink-dim hover:border-cyan/60"
                      )}
                      aria-pressed={attending === option}
                    >
                      <span className="inline-flex items-center justify-center gap-2">
                        {attending === option && <Check size={14} />}
                        {option === "yes" ? "true // joining" : "false // regret"}
                      </span>
                    </button>
                  ))}
                </div>
                {attendingError && <p className="mt-2 font-mono text-xs text-amber">error: {attendingError}</p>}
              </div>

              {attending === "yes" && (
                <>
                  <div>
                    <span className="mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-cyan">--events</span>
                    <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
                      {EVENT_OPTIONS.map((option) => {
                        const checked = events.has(option.id);
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => toggleEvent(option.id)}
                            aria-pressed={checked}
                            className={cn(
                              "flex flex-1 items-center gap-3 rounded border px-4 py-3 text-left font-mono text-xs uppercase tracking-[0.1em] transition-colors",
                              checked ? "border-cyan bg-cyan/10 text-cyan" : "border-line text-ink-dim hover:border-cyan/60"
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border",
                                checked ? "border-cyan bg-cyan text-void" : "border-line"
                              )}
                            >
                              {checked && <Check size={11} strokeWidth={3} />}
                            </span>
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                    {eventsError && <p className="mt-2 font-mono text-xs text-amber">error: {eventsError}</p>}
                  </div>

                  <div>
                    <span className="mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-cyan">--guests</span>
                    <div className="flex items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                        aria-label="Decrease guest count"
                        className="flex h-9 w-9 items-center justify-center rounded border border-cyan/40 text-cyan transition-colors hover:bg-cyan/10"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center font-mono text-xl text-ink">{guestCount}</span>
                      <button
                        type="button"
                        onClick={() => setGuestCount((c) => Math.min(8, c + 1))}
                        aria-label="Increase guest count"
                        className="flex h-9 w-9 items-center justify-center rounded border border-cyan/40 text-cyan transition-colors hover:bg-cyan/10"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </>
              )}

              <div>
                <label htmlFor="rsvp-message" className="mb-2 block font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                  --message (optional)
                </label>
                <textarea
                  id="rsvp-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="share your blessing or well wishes..."
                  className="w-full rounded border border-line bg-panel-light px-4 py-3 font-mono text-sm text-ink placeholder:text-ink-dim/50 focus:border-cyan focus:outline-none"
                />
              </div>

              {status === "error" && (
                <p className="font-mono text-sm text-amber">error: submission failed. please try again.</p>
              )}

              <Button type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? "submitting..." : "submit response"}
              </Button>
            </form>
          )}
        </TerminalWindow>
      </div>
    </section>
  );
}
