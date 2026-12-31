"use client";

import { createContext, useContext, useId, useState, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { careersMail, careersPage, company, jobPlaces, jobs, teamPage, type TeamName } from "@/content/site";
import { checkOnLeave, checks, MOST, tidyPhone } from "@/lib/formRules";
import { bringIntoView, sendForm } from "@/lib/sendForm";
import { cx } from "@/lib/site";
import { Icon } from "@/components/shared/Icon";
import { Img } from "@/components/shared/Img";
import { SectionLink } from "@/components/shared/SectionLink";
import { SpamTrap } from "@/components/shared/SpamTrap";
import { followPointer } from "./people";
import { Kicker, primaryBtn, SectionHead } from "./sections";

/* ------------------------------------------------------------------ What the visitor has picked
   Team cards filter the openings, and "Apply" on an opening fills in the form further down the page. */

const ANY_ROLE = "Any suitable role";
/** What can be chosen in the form: the openings, or the teams while there are none. */
const ROLES = jobs.length > 0 ? jobs.map((j) => j.title) : teamPage.functions.map((f) => f.title);

const Picks = createContext<{
  team: TeamName | null;
  setTeam: (team: TeamName | null) => void;
  role: string;
  setRole: (role: string) => void;
} | null>(null);

function usePicks() {
  const picks = useContext(Picks);
  if (!picks) throw new Error("Careers sections must be inside <CareersProvider>");
  return picks;
}

export function CareersProvider({ children }: { children: ReactNode }) {
  const [team, setTeam] = useState<TeamName | null>(null);
  const [role, setRole] = useState("");
  return <Picks value={{ team, setTeam, role, setRole }}>{children}</Picks>;
}

/* ------------------------------------------------------------------ Hero wall */

/** A column has to be taller than the frame, or a gap would drift through it. */
const tall = <T,>(column: readonly T[]) => (column.length < 4 ? [...column, ...column] : column);

/** Drifts on its own and pauses while the pointer is over it. */
export function CareersWall() {
  return (
    <div className="wall-box lg:absolute lg:inset-0">
      <div aria-hidden="true" className="wall grid h-[22rem] grid-cols-2 gap-3 overflow-hidden sm:h-[31rem] sm:gap-4 lg:h-full">
        {careersPage.wall.map(tall).map((column, i) => (
          <div key={i} className="wall-column self-start">
            {[...column, ...column].map((tile, j) => (
              <div key={j} className="pb-3 sm:pb-4">
                {"image" in tile ? (
                  <Img name={tile.image} alt="" priority={j < 4} className="aspect-[4/5] w-full rounded-3xl bg-brand-900 object-cover" />
                ) : (
                  <div className={cx("rounded-3xl p-5 sm:p-7", i === 0 ? "bg-gold-400 text-brand-950" : "bg-brand-700 text-white")}>
                    <p className="display text-h3 sm:text-stat">{tile.value}</p>
                    <p className="mt-2 text-copy font-semibold leading-snug">{tile.label}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Teams */

export function Teams() {
  const { setTeam, setRole } = usePicks();
  return (
    <section id="teams" className="border-t border-white/10">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Where you could fit"
          title={
            <>
              Find <span className="text-gold-400">your team</span>
            </>
          }
        >
          Five teams carry every campaign from the first call to the last day on display. Pick one to {jobs.length > 0 ? "see its openings" : "send us your CV"}
          .
        </SectionHead>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
          {teamPage.functions.map((f) => (
            <li key={f.title} className="reveal">
              <SectionLink
                page="careers"
                section={jobs.length > 0 ? "openings" : "apply"}
                onClick={() => (jobs.length > 0 ? setTeam(f.title) : setRole(f.title))}
                onPointerMove={followPointer}
                className="person-card person-lift group flex h-full flex-col rounded-3xl p-6 sm:p-7"
              >
                <span className="grid size-13 place-items-center rounded-2xl bg-white/[0.08] text-gold-400 transition-colors duration-300 group-hover:bg-gold-400 group-hover:text-brand-950">
                  <Icon name={f.icon} size={24} stroke={1.7} />
                </span>
                <h3 className="mt-6 text-title-s font-semibold leading-tight text-white">{f.title}</h3>
                <p className="mb-6 mt-2.5 text-copy leading-relaxed text-white/70">{f.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 font-semibold text-gold-400">
                  {jobs.length > 0 ? "See openings" : "Send your CV"}
                  <Icon name="arrow-right" size={16} stroke={2.2} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </SectionLink>
            </li>
          ))}
          <li className="reveal">
            <SectionLink
              page="careers"
              section="apply"
              onClick={() => setRole(ANY_ROLE)}
              className="group flex h-full flex-col rounded-3xl bg-gold-400 p-6 text-brand-950 transition-transform duration-500 ease-out-expo hover:-translate-y-2 motion-reduce:translate-none sm:p-7"
            >
              <h3 className="display text-title">Not sure where you fit?</h3>
              <p className="mb-6 mt-3 text-copy leading-relaxed text-brand-950/80">Send us your CV and tell us what you are good at.</p>
              <span className="mt-auto inline-flex items-center gap-2 font-semibold">
                Apply for any role
                <Icon name="arrow-right" size={16} stroke={2.2} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </SectionLink>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Openings */

export function Openings() {
  const { team, setTeam, setRole } = usePicks();
  const [place, setPlace] = useState("");
  const list = jobs.filter((j) => (!team || j.team === team) && (!place || j.place === place));
  const teams = [null, ...teamPage.functions.map((f) => f.title)];

  if (jobs.length === 0) {
    return (
      <section id="openings" className="border-t border-white/10 bg-panel">
        <div className="wrap flex flex-col items-start gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <div>
            <h2 className="display text-h3 text-white">
              No openings <span className="text-gold-400">right now</span>
            </h2>
            <p className="mt-3 text-copy text-white/70">You can still send us your CV and tell us what you would like to do.</p>
          </div>
          <SectionLink page="careers" section="apply" onClick={() => setRole(ANY_ROLE)} className={cx(primaryBtn, "shrink-0")}>
            Send your CV <Icon name="arrow-down" size={17} stroke={2.2} />
          </SectionLink>
        </div>
      </section>
    );
  }

  return (
    <section id="openings" className="border-t border-white/10 bg-panel">
      <div className="wrap py-20 lg:py-28">
        <SectionHead
          kicker="Employment opportunities"
          title={
            <>
              Current <span className="text-gold-400">openings</span>
            </>
          }
        >
          Open a role to see what it involves, then apply on this page.
        </SectionHead>

        <div className="mt-12 flex flex-col gap-5 lg:mt-14 lg:flex-row lg:items-start lg:justify-between">
          <div role="group" aria-label="Filter openings by team" className="flex flex-wrap gap-2">
            {teams.map((t) => (
              <button
                key={t ?? "all"}
                type="button"
                aria-pressed={team === t}
                onClick={() => setTeam(t)}
                className={cx(
                  "rounded-full border px-4 py-2.5 text-note font-semibold transition-colors",
                  team === t ? "border-gold-400 bg-gold-400 text-brand-950" : "border-white/20 text-white/80 hover:border-white/50 hover:text-white",
                )}
              >
                {t ?? "All teams"}
              </button>
            ))}
          </div>
          <select aria-label="Filter openings by place" value={place} onChange={(e) => setPlace(e.target.value)} className="field shrink-0 lg:w-64!">
            <option value="">All locations</option>
            {jobPlaces.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>

        <p aria-live="polite" className="sr-only">
          {list.length} {list.length === 1 ? "opening" : "openings"} shown
        </p>
        <ul className="mt-5 grid gap-3">
          {list.map((job) => {
            const work = teamPage.functions.find((f) => f.title === job.team);
            return (
              <li key={job.id}>
                <details className="group rounded-3xl border border-white/12 bg-night transition-colors open:border-gold-400/60 hover:border-gold-400/60">
                  <summary className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 rounded-3xl p-5 sm:px-8 sm:py-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_minmax(0,1fr)_auto]">
                    <span className="text-title-s font-semibold text-white">{job.title}</span>
                    <span className="col-start-1 text-copy text-white/70 lg:col-start-auto">{job.team}</span>
                    <span className="col-start-1 flex items-center gap-2 text-copy text-white/70 lg:col-start-auto">
                      <Icon name="pin" size={16} className="shrink-0 text-gold-400" /> {job.place}
                    </span>
                    <span className="col-start-2 row-start-1 grid size-10 place-items-center rounded-full border border-white/25 text-white transition-[transform,background-color,color,border-color] duration-300 group-open:rotate-45 group-open:border-gold-400 group-open:bg-gold-400 group-open:text-brand-950 lg:col-start-auto lg:row-start-auto">
                      <Icon name="plus" size={17} stroke={2} />
                    </span>
                  </summary>
                  <div className="grid gap-x-12 gap-y-7 border-t border-white/10 p-5 sm:p-8 lg:grid-cols-[1fr_1fr_auto]">
                    <div>
                      <h3 className="font-semibold text-white">What the team does</h3>
                      <p className="mt-2 text-copy leading-relaxed text-white/70">{work?.text}</p>
                    </div>
                    <div>
                      {job.lookingFor && <h3 className="font-semibold text-white">What we look for</h3>}
                      {job.lookingFor && (
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-copy leading-relaxed text-white/70">
                          {job.lookingFor.map((l) => (
                            <li key={l}>{l}</li>
                          ))}
                        </ul>
                      )}
                      <p className="mt-2 text-copy text-white/70">{[job.experience, job.type].filter(Boolean).join(" · ")}</p>
                    </div>
                    <SectionLink
                      page="careers"
                      section="apply"
                      onClick={() => setRole(job.title)}
                      className="label inline-flex items-center gap-2.5 self-center justify-self-start rounded-full bg-gold-400 px-6 py-4 text-brand-950 transition-colors hover:bg-gold-300"
                    >
                      Apply <Icon name="arrow-right" size={16} stroke={2.2} />
                    </SectionLink>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>

        {list.length === 0 && (
          <div className="mt-5 rounded-3xl border border-dashed border-white/25 p-8 text-center">
            <p className="text-title-s font-semibold text-white">No openings here right now</p>
            <p className="mt-2 text-white/70">
              Try another team or location, or{" "}
              <SectionLink
                page="careers"
                section="apply"
                onClick={() => setRole(ANY_ROLE)}
                className="font-semibold text-gold-400 underline underline-offset-4"
              >
                send us your CV
              </SectionLink>{" "}
              anyway.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Application form */

type FieldName = "name" | "email" | "phone" | "role" | "cv" | "consent";
const MAX_MB = 5;

function wrongCv(cv: File | null | undefined) {
  if (!cv?.name) return "Please attach your CV.";
  if (!/\.(pdf|docx?)$/i.test(cv.name)) return "Please attach a PDF or Word file.";
  if (cv.size > MAX_MB * 1024 * 1024) return `This file is larger than ${MAX_MB} MB. Please attach a smaller one.`;
  if (cv.size === 0) return "This file is empty. Please attach another one.";
}

export function ApplySection() {
  return (
    <section id="apply" className="border-t border-white/10 bg-panel">
      <div className="wrap grid gap-x-16 gap-y-12 py-20 *:min-w-0 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <Kicker>Apply</Kicker>
          <h2 className="display reveal mt-5 text-h2 text-white">
            Come and <span className="text-gold-400">work with us</span>
          </h2>
          <p className="mt-7 max-w-[42ch] text-copy leading-relaxed text-white/75">Tell us who you are and attach your CV.</p>
          <p className="mt-8 text-white/70">Prefer email?</p>
          <a href={careersMail} className="mt-1 inline-flex items-center gap-2.5 break-all text-title-s font-semibold text-white hover:text-gold-400">
            <Icon name="mail" size={18} className="shrink-0 text-gold-400" /> {company.careersEmail ?? company.email}
          </a>
        </div>
        <div className="rounded-3xl border border-white/12 bg-night p-6 sm:p-10 lg:col-span-7">
          <ApplyForm />
        </div>
      </div>
    </section>
  );
}

function ApplyForm() {
  const uid = useId();
  const { role, setRole } = usePicks();
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [state, setState] = useState<"open" | "sending" | "failed">("open");
  const [sent, setSent] = useState<string | null>(null);
  /** Applications have a mailbox of their own. Until the CMS has its address, they are not sent. */
  const connected = !!company.careersEmail;

  function onType(e: FormEvent<HTMLFormElement>) {
    const input = e.target as HTMLInputElement;
    if (input.name === "phone" && input.value !== tidyPhone(input.value)) input.value = tidyPhone(input.value);
    const name = input.name as FieldName;
    if (name === "cv") return; // checked as soon as a file is chosen
    if (errors[name]) setErrors((now) => ({ ...now, [name]: undefined }));
  }
  function onLeave(e: FocusEvent<HTMLFormElement>) {
    const { name } = e.target;
    const wrong = checkOnLeave(e.target);
    if (wrong) setErrors((now) => ({ ...now, [name]: wrong }));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: FieldName) => String(data.get(k) ?? "").trim();
    const cv = data.get("cv") as File | null;
    // in the order of the form, so the first mistake gets the focus
    const next: Partial<Record<FieldName, string>> = {};
    for (const key of ["name", "phone", "email"] as const) {
      const wrong = checks[key](get(key));
      if (wrong) next[key] = wrong;
    }
    if (!get("role")) next.role = "Please choose a role.";
    const cvError = wrongCv(cv);
    if (cvError) next.cv = cvError;
    if (!data.get("consent")) next.consent = "Please tick this so we can reply to you.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (connected) {
      setState("sending");
      const answer = await sendForm("job", data);
      if (answer !== "sent") {
        setState(answer === "cv" ? "open" : "failed");
        if (answer === "cv") {
          setErrors({ cv: "This file does not open as a PDF or Word document. Please attach another one." });
          form.querySelector<HTMLElement>(`[name="cv"]`)?.focus();
        }
        return;
      }
    }
    setSent(get("name").split(" ")[0]);
  }

  const mailLink = (
    <a href={careersMail} className="wrap-anywhere font-semibold text-gold-400 underline underline-offset-4">
      {company.careersEmail ?? company.email}
    </a>
  );

  if (sent) {
    return (
      <div role="status" ref={bringIntoView}>
        <span className="grid size-14 place-items-center rounded-full bg-gold-400 text-brand-950">
          <Icon name="check" size={26} stroke={2.2} />
        </span>
        <h3 className="mt-6 text-title font-semibold text-white">Thank you, {sent}.</h3>
        {connected ? (
          <p className="mt-4 max-w-[52ch] leading-relaxed text-white/75">Your application and your CV have reached us.</p>
        ) : (
          <p className="mt-4 max-w-[52ch] leading-relaxed text-white/75">
            This form cannot send applications yet, so your CV has not reached us. Please e-mail it to {mailLink}.
          </p>
        )}
      </div>
    );
  }

  const label = "mb-1.5 block text-note font-medium text-white";
  const error = (key: FieldName) =>
    errors[key] && (
      <p id={`${uid}-${key}-err`} className="mt-1.5 text-note font-medium text-(--error)">
        {errors[key]}
      </p>
    );
  const field = (key: FieldName) => ({
    id: `${uid}-${key}`,
    name: key,
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${uid}-${key}-err` : undefined,
  });

  return (
    <form onSubmit={submit} onInput={onType} onChange={onType} onBlur={onLeave} noValidate>
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>
            Your name
          </label>
          <input {...field("name")} autoComplete="name" maxLength={MOST.line} className="field" />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={label}>
            Phone or WhatsApp
          </label>
          <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" className="field" />
          {error("phone")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>
            Email
          </label>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" maxLength={MOST.line} className="field" />
          {error("email")}
        </div>
        <div>
          <label htmlFor={`${uid}-role`} className={label}>
            Role
          </label>
          <select {...field("role")} value={role} onChange={(e) => setRole(e.target.value)} className="field">
            <option value="" disabled>
              Choose one
            </option>
            {ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
            <option>{ANY_ROLE}</option>
          </select>
          {error("role")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={`${uid}-cv`} className={label}>
          Your CV
        </label>
        {/* the real file input covers the whole box, so clicking and dropping both work without extra code */}
        <div
          className={cx(
            "relative flex items-center gap-4 rounded-2xl border border-dashed p-5 transition-colors focus-within:border-gold-400 hover:border-gold-400 hover:bg-white/[0.04]",
            errors.cv ? "border-(--error)" : "border-white/30",
          )}
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
            <Icon name={file ? "check" : "file"} size={19} stroke={2} />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold text-white">{file?.name ?? "Choose or drop a file"}</span>
            <span className="block text-note text-white/65">{file ? "Click to choose another file" : `PDF or Word, up to ${MAX_MB} MB`}</span>
          </span>
          <input
            {...field("cv")}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => {
              const cv = e.target.files?.[0];
              setFile(cv ?? null);
              setErrors((now) => ({ ...now, cv: cv && wrongCv(cv) }));
            }}
            className="absolute inset-0 size-full cursor-pointer opacity-0"
          />
        </div>
        {error("cv")}
      </div>

      <div className="mt-5">
        <label htmlFor={`${uid}-msg`} className={label}>
          A little about yourself <span className="font-normal text-white/65">(optional)</span>
        </label>
        <textarea id={`${uid}-msg`} name="message" rows={3} maxLength={MOST.message} className="field resize-y" />
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-note leading-snug text-white/70">
          <input {...field("consent")} type="checkbox" className="mt-0.5 size-[1.05rem] shrink-0 accent-gold-400" />
          <span>I agree that {company.brand} may keep my details and CV to consider me for a job and to contact me about it.</span>
        </label>
        {error("consent")}
      </div>

      <SpamTrap />

      {/* the mail server of the hosting takes about ten seconds for every MB */}
      {state === "sending" && file && file.size > 1024 * 1024 && (
        <p role="status" className="mt-6 rounded-2xl border border-white/20 p-4 leading-relaxed text-white/85">
          Your CV is a large file, so this can take up to a minute. Please keep this page open.
        </p>
      )}
      {state === "failed" && (
        <p role="alert" className="mt-6 rounded-2xl border border-(--error) p-4 leading-relaxed text-white/85">
          Your application could not be sent. Please try again in a few minutes, or e-mail your CV to {mailLink}.
        </p>
      )}

      <button
        type="submit"
        aria-disabled={state === "sending"}
        className="label mt-7 inline-flex items-center gap-3 rounded-full bg-gold-400 px-7 py-[1.15rem] text-brand-950 transition-colors hover:bg-gold-300 aria-disabled:cursor-progress aria-disabled:opacity-60"
      >
        {state === "sending" ? (
          "Sending…"
        ) : (
          <>
            Send application <Icon name="arrow-right" size={17} stroke={2.2} />
          </>
        )}
      </button>
    </form>
  );
}
