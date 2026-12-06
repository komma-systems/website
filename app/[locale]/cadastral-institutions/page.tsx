import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n"
import { localeAlternatesMetadata } from "@/lib/metadata/locale-alternates"
import { cadastralMessages } from "@/lib/messages/cadastral"

const description =
  "Programmable cadastral institutions: community-controlled land registries built on self-sovereign relational data. Research under the Ethereum Foundation PhD Fellowship, led by Charlie Fisher with KOMMA Systems."

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: raw } = await params
  const locale: Locale = isLocale(raw) ? raw : defaultLocale
  return {
    title: "KOMMA / Cadastral Institutions",
    description,
    openGraph: {
      title: "KOMMA / Cadastral Institutions",
      description,
      url: "https://komma.systems/cadastral-institutions",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "KOMMA / Cadastral Institutions",
      description,
    },
    ...localeAlternatesMetadata("/cadastral-institutions", locale),
  }
}

/** The Ethereum Foundation ESP round this research is funded under. */
const EF_FELLOWSHIP_URL = "https://esp.ethereum.foundation/rounds/phdfp26"

const proseClasses = "[text-wrap:pretty] text-[1.125rem] leading-[1.8] text-slate-100"
const labelClasses =
  "mb-5 mt-14 font-silkscreen text-base sm:text-lg uppercase tracking-[0.18em] text-cream"
const sideLabel =
  "mt-6 block font-grotesk text-[11px] font-medium uppercase tracking-[0.2em] text-white/40 first:mt-0"
const sideValue = "font-grotesk text-[14.5px] font-light leading-7 text-white/85"
const sideLink =
  "font-grotesk text-[14px] font-light leading-7 text-white border-b border-white/30 hover:text-cream hover:border-cream transition-colors"
const sideSubLink =
  "font-grotesk text-[14px] font-light leading-6 text-white/55 border-b border-white/20 hover:text-cream hover:border-cream transition-colors"
const captionClasses =
  "mt-4 font-grotesk text-[13.5px] font-light leading-6 text-white/50 [text-wrap:pretty]"

/** Renders [text](url) links inside prose strings; everything else stays plain text. */
function renderLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!match) return part
    return (
      <a
        key={i}
        href={match[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/55 border-b border-white/25 transition-colors hover:border-cream hover:text-cream"
      >
        {match[1]}
      </a>
    )
  })
}

/** Diagrams come from the Devcon deck and are drawn on white, so they sit on a white plate. */
function Plate({
  src,
  alt,
  caption,
  notes,
}: {
  src: string
  alt: string
  caption?: string
  notes?: { label: string; body: string }[]
}) {
  return (
    <figure className="mt-8">
      <div className="bg-white p-4 sm:p-6">
        <img src={src} alt={alt} className="w-full" />
      </div>
      {caption ? <figcaption className={captionClasses}>{caption}</figcaption> : null}
      {notes ? (
        <figcaption className="mt-4 grid grid-cols-1 gap-6 border-t border-white/15 pt-4 sm:grid-cols-2">
          {notes.map((note) => (
            <div key={note.label}>
              <p className="font-grotesk text-[11px] font-medium uppercase tracking-[0.2em] text-white/40">
                {note.label}
              </p>
              <p className="[text-wrap:pretty] mt-2 font-grotesk text-[13.5px] font-light leading-6 text-white/60">
                {note.body}
              </p>
            </div>
          ))}
        </figcaption>
      ) : null}
    </figure>
  )
}

type PageProps = { params: Promise<{ locale: string }> }

export default async function CadastralInstitutionsPage({ params }: PageProps) {
  const { locale: raw } = await params
  const locale: Locale = isLocale(raw) ? raw : defaultLocale
  const t = cadastralMessages[locale]

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-black px-6 pb-20 pt-28 font-sourceSerif text-white sm:px-10 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <header className="mb-24 md:ml-[336px]">
            <Link
              href={`/${locale}#initiatives`}
              className="mb-8 inline-block font-silkscreen text-xs uppercase tracking-wider text-white/60 transition-colors hover:text-cream"
            >
              {t.back}
            </Link>
            <h1 className="tf-0 font-silkscreen text-4xl leading-tight tracking-tight sm:text-5xl">
              Programmable
              <br />
              Cadastral Institutions
            </h1>
            <p className="mt-5 text-lg text-slate-200">
              {t.tagline[0]}
              <br />
              {t.tagline[1]}
            </p>
          </header>

          <div className="grid grid-cols-1 gap-x-24 gap-y-12 md:grid-cols-[240px_1fr]">
            {/* Metadata sidebar */}
            <aside className="md:sticky md:top-28 md:self-start">
              <span className={sideLabel}>{t.side.initiative}</span>
              <span className={sideValue}>Weve</span>

              <span className={sideLabel}>{t.side.stage}</span>
              <span className={sideValue}>
                <span className="mr-2 align-[1px] text-[8px]" style={{ color: "#575757" }}>
                  ●
                </span>
                {t.side.stageValue}
              </span>

              <span className={sideLabel}>{t.side.places}</span>
              <span className={sideValue}>
                {t.side.placesValue.map((pl, i) => (
                  <span key={pl}>
                    {i > 0 ? <br /> : null}
                    {pl}
                  </span>
                ))}
              </span>

              <span className={sideLabel}>{t.side.researcher}</span>
              <span className={sideValue}>
                {t.side.researcherValue}
                <br />
                <a
                  href="https://cltweb.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={sideSubLink}
                >
                  {t.side.researcherFellowship}
                </a>
                <br />
                <a
                  href="https://www.brookes.ac.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={sideSubLink}
                >
                  {t.side.researcherUniversity}
                </a>
              </span>

              <span className={sideLabel}>{t.side.supervisor}</span>
              <p className="leading-7">
                <a
                  href="https://ori.earth/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={sideLink}
                >
                  {t.side.supervisorValue}
                </a>
              </p>

              <span className={sideLabel}>{t.side.fellowship}</span>
              <a
                href={EF_FELLOWSHIP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex opacity-80 transition-opacity hover:opacity-100"
              >
                <img
                  src="/Partners/ethereum-foundation-wordmark.svg"
                  alt="Ethereum Foundation"
                  className="h-11 w-auto opacity-80 brightness-0 invert"
                />
              </a>


              <span className={sideLabel}>{t.side.partners}</span>
              <a
                href="https://cltweb.org"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex opacity-80 transition-opacity hover:opacity-100"
              >
                <img
                  src="/Partners/clt-center.svg"
                  alt="International Center for Community Land Trusts"
                  className="h-14 w-auto opacity-80 brightness-0 invert"
                />
              </a>

              <span className={sideLabel}>{t.side.contact}</span>
              <p className="leading-7">
                <Link href={`/${locale}/contact`} className={sideLink}>
                  {t.side.contactCta}
                </Link>
              </p>
            </aside>

            {/* Narrative */}
            {/* -6px lifts the first line's half-leading so it sits level with the sidebar's first label */}
            <div className="max-w-[680px] md:-mt-1.5">
              {t.intro.map((para, i) => (
                <p key={i} className={`${proseClasses}${i > 0 ? " mt-6" : ""}`}>
                  {renderLinks(para)}
                </p>
              ))}

              <p className={labelClasses}>{t.problemLabel}</p>
              {t.problem.map((para, i) => (
                <p key={i} className={`${proseClasses}${i > 0 ? " mt-6" : ""}`}>
                  {para}
                </p>
              ))}

              <p className={labelClasses}>{t.landscapeLabel}</p>
              {t.landscapeLead.map((para, i) => (
                <p key={i} className={`${proseClasses}${i > 0 ? " mt-6" : ""}`}>
                  {renderLinks(para)}
                </p>
              ))}
              <Plate
                src="/cadastral/empty-corner.png"
                alt={t.cornerCaption}
                caption={t.cornerCaption}
              />

              <p className={labelClasses}>{t.whatLabel}</p>
              {t.whatIntro.map((para, i) => (
                <p key={i} className={`${proseClasses}${i > 0 ? " mt-6" : ""}`}>
                  {renderLinks(para)}
                </p>
              ))}
              <p className={`${proseClasses} mb-7 mt-6 text-white`}>{renderLinks(t.whatLead)}</p>
              <div className="space-y-5">
                {t.what.map((step, i) => (
                  <div
                    key={step.title}
                    className="grid grid-cols-1 gap-x-5 gap-y-1 border-l border-white/20 pl-5 sm:grid-cols-[9.5rem_1fr]"
                  >
                    <p
                      className="pt-1 font-grotesk text-[15px] font-medium uppercase tracking-[0.16em]"
                      style={{ color: ["#575757", "#737373", "#9c9c9c"][i] }}
                    >
                      {String(i + 1).padStart(2, "0")} {step.title}
                    </p>
                    <p className="[text-wrap:pretty] text-[1.1rem] leading-[1.75] text-gray-200">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
              <Plate
                src="/cadastral/attestation.svg"
                alt={t.attestationCaption}
                caption={t.attestationCaption}
              />

              <p className={labelClasses}>{t.frameworkLabel}</p>
              <p className={`${proseClasses} mb-7`}>{t.frameworkLead}</p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {t.framework.map((pr) => (
                  <article key={pr.title}>
                    <h3 className="text-lg font-semibold leading-snug text-white/60">{pr.title}</h3>
                    <p className="[text-wrap:pretty] mt-3 text-[0.95rem] leading-relaxed text-white">
                      {pr.body}
                    </p>
                  </article>
                ))}
              </div>

              <p className={labelClasses}>{t.privacyLabel}</p>
              {t.privacy.map((para, i) => (
                <p key={i} className={`${proseClasses}${i > 0 ? " mt-6" : ""}`}>
                  {para}
                </p>
              ))}

              {/* The talk */}
              <div className="mt-20">
                <p className="mb-6 font-silkscreen text-base uppercase tracking-[0.18em] text-cream sm:text-lg">
                  {t.talkLabel}
                </p>
                <div className="border-b border-t border-white/15 pb-2">
                  <div className="aspect-video w-full">
                    <iframe
                      src="https://www.youtube-nocookie.com/embed/06HZ44X_jTs"
                      title="Programmable Cadastral Institutions, Devcon 8 Mumbai"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="h-full w-full border-0"
                    />
                  </div>
                  <p className={`${captionClasses} pb-5`}>{t.talkCaption}</p>
                </div>
              </div>

              {/* Cases */}
              <div className="mt-20">
                <p className="mb-5 font-silkscreen text-base uppercase tracking-[0.18em] text-cream sm:text-lg">
                  {t.casesLabel}
                </p>
                <p className={`${proseClasses} mb-8`}>{t.casesLead}</p>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {t.cases.map((c) => (
                    <article key={c.title} className="border-t border-white/15 pt-4">
                      <h3 className="text-field-wide text-xl font-light tracking-tight sm:text-2xl">
                        {c.title}
                      </h3>
                      <p className="[text-wrap:pretty] mt-2 text-[0.95rem] leading-relaxed text-gray-300">
                        {c.desc}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <p className={labelClasses}>{t.limitsLabel}</p>
              {t.limits.map((para, i) => (
                <p key={i} className={`${proseClasses}${i > 0 ? " mt-6" : ""}`}>
                  {para}
                </p>
              ))}

              {/* Participate */}
              <div className="mt-20">
                <p className="mb-4 font-silkscreen text-base uppercase tracking-[0.18em] text-cream sm:text-lg">
                  {t.askLabel}
                </p>
                <Link href={`/${locale}/contact`} className="group block cursor-pointer">
                  <div className="grid grid-cols-1 gap-x-9 gap-y-3 border-b border-t border-white/25 py-8 transition-colors hover:bg-white/[0.04] sm:grid-cols-[130px_1fr]">
                    <div>
                      <p
                        className="font-silkscreen text-[0.65rem] uppercase tracking-widest"
                        style={{ color: "#737373" }}
                      >
                        {t.ask.tag}
                      </p>
                      <p className="mt-1.5 font-mono text-[13px] leading-relaxed text-white/60">
                        {t.ask.meta}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-light tracking-tight text-white sm:mt-[19px] sm:text-2xl">
                        {t.ask.title}
                      </h3>
                      <p className={`${proseClasses} mt-2 text-gray-300`}>{t.ask.lead}</p>
                      <ul className="mt-4 space-y-3">
                        {t.ask.items.map((item, i) => (
                          <li
                            key={item}
                            className="grid grid-cols-[2.2rem_1fr] gap-x-2 [text-wrap:pretty] text-[1.05rem] leading-[1.7] text-gray-200"
                          >
                            <span
                              className="pt-[3px] font-grotesk text-[14px] font-medium tracking-[0.14em]"
                              style={{ color: ["#575757", "#737373", "#9c9c9c"][i] }}
                            >
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-5">
                        <span className="btn-field inline-block rounded-full px-5 py-2.5 font-mono text-[13px] font-semibold text-white transition-[filter] group-hover:brightness-110">
                          {t.ask.cta}
                        </span>
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          <Link
            href={`/${locale}#initiatives`}
            className="mt-16 inline-block font-silkscreen text-xs uppercase tracking-wider text-white/60 transition-colors hover:text-cream"
          >
            {t.back}
          </Link>
        </div>
      </main>
    </>
  )
}
