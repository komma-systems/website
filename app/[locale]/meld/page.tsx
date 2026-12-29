import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n"
import { localeAlternatesMetadata } from "@/lib/metadata/locale-alternates"
import { meldMessages } from "@/lib/messages/meld"
import { FieldEvents } from "@/components/field-events"

const meldDescription =
  "Meld is a hardware device and spatial AI platform for civic deliberation. Built by KOMMA Systems."

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: raw } = await params
  const locale: Locale = isLocale(raw) ? raw : defaultLocale
  return {
    title: "KOMMA / Meld",
    description: meldDescription,
    openGraph: {
      title: "KOMMA / Meld",
      description: meldDescription,
      url: "https://meld.komma.systems",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "KOMMA / Meld",
      description: meldDescription,
    },
    ...localeAlternatesMetadata("/meld", locale),
  }
}

// Re-render at most daily so past events drop off without a deploy
export const revalidate = 86400

const proseClasses = "[text-wrap:pretty] text-[1.125rem] leading-[1.8] text-slate-100"
const labelClasses = "mb-5 mt-14 font-silkscreen text-base sm:text-lg uppercase tracking-[0.18em] text-cream"

const sideLabel =
  "mt-6 block font-grotesk text-[11px] font-medium uppercase tracking-[0.2em] text-white/40 first:mt-0"
const sideValue = "font-grotesk text-[14.5px] font-light leading-7 text-white/85"
const sideLink =
  "font-grotesk text-[14px] font-light leading-7 text-white border-b border-white/30 hover:text-cream hover:border-cream transition-colors"

const TAG_COLORS: Record<string, string> = {
  Forum: "#575757",
  Event: "#9c9c9c",
  Veranstaltung: "#9c9c9c",
  Participate: "#737373",
  Mitmachen: "#737373",
}

type PageProps = { params: Promise<{ locale: string }> }

export default async function MeldPage({ params }: PageProps) {
  const { locale: raw } = await params
  const locale: Locale = isLocale(raw) ? raw : defaultLocale
  const t = meldMessages[locale]
  const today = new Date().toISOString().slice(0, 10)
  const cardHrefs = ["https://braid.talk/", "https://meld.earth/"]
  const cardImgs = ["/meld/kair.png", "/meld/device.png"]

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
            <h1 className="tf-0 font-silkscreen text-5xl tracking-tight sm:text-6xl">Meld</h1>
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
              <span className={sideValue}>Meld</span>
              <span className={sideLabel}>{t.side.stage}</span>
              <span className={sideValue}>
                <span className="mr-2 align-[1px] text-[8px]" style={{ color: "#575757" }}>●</span>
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
              <span className={sideLabel}>{t.side.projects}</span>
              <p className="leading-7">
                <a href="https://braid.talk/" target="_blank" rel="noopener noreferrer" className={sideLink}>
                  BRAID
                </a>
                <br />
                <a href="https://meld.earth/" target="_blank" rel="noopener noreferrer" className={sideLink}>
                  {t.side.device}
                </a>

              </p>
              <span className={sideLabel}>{t.side.team}</span>
              <span className={sideValue}>
                {t.side.teamValue.map((member, i) => (
                  <span key={member}>
                    {i > 0 ? <br /> : null}
                    {member}
                  </span>
                ))}
              </span>
              <span className={sideLabel}>{t.side.partners}</span>
              <a
                href="https://www.nextlearning.earth/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex opacity-80 transition-opacity hover:opacity-100"
              >
                <img
                  src="/Partners/nextlearning.svg"
                  alt="nextlearning e.V."
                  className="h-7 w-auto brightness-0 invert opacity-80"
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
            <div className="max-w-[680px]">
              {t.intro.map((para, i) => (
                <p key={i} className={`${proseClasses}${i > 0 ? " mt-6" : ""}`}>
                  {para}
                </p>
              ))}

              <p className={labelClasses}>{t.problemLabel}</p>
              {t.problem.map((para, i) => (
                <p key={i} className={`${proseClasses}${i > 0 ? " mt-6" : ""}`}>
                  {para}
                </p>
              ))}

              <p className={labelClasses}>{t.whatLabel}</p>
              <p className={`${proseClasses} mb-7 text-white`}>{t.whatLead}</p>
              <div className="space-y-5">
                {t.what.map((step, i) => (
                  <div key={step.title} className="grid grid-cols-1 sm:grid-cols-[9.5rem_1fr] gap-x-5 gap-y-1 border-l border-white/20 pl-5">
                    <p
                      className="font-grotesk text-[15px] font-medium uppercase tracking-[0.16em] pt-1"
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

              <p className={labelClasses}>{t.principlesLabel}</p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {t.principles.map((pr) => (
                  <article key={pr.title}>
                    <h3 className="text-lg font-semibold leading-snug text-white/60">{pr.title}</h3>
                    <p className="[text-wrap:pretty] mt-3 text-[0.95rem] leading-relaxed text-white">
                      {pr.body}
                    </p>
                  </article>
                ))}
              </div>

              {/* Inside the initiative */}
              <div className="mt-20">
                <p className="mb-6 font-silkscreen text-base sm:text-lg uppercase tracking-[0.18em] text-cream">
                  {t.insideLabel}
                </p>

                <div className="border-t border-b border-white/15 pb-2">
                  <img
                    src="/meld/innover-slide.png"
                    alt={t.featured.imageAlt}
                    className="w-full"
                  />
                  <div className="pt-7">
                    <span className="btn-field-outline inline-block rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em]">
                      {t.featured.pill}
                    </span>
                    <h3 className="text-field mt-3 text-2xl font-light tracking-tight sm:text-3xl">
                      {t.featured.title}
                    </h3>
                    <p className={`${proseClasses} mt-3 text-gray-300`}>
                      {t.featured.body}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {t.cards.map((card, i) => (
                    <a
                      key={card.title}
                      href={cardHrefs[i]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                    >
                      <img src={cardImgs[i]} alt={card.title} className="w-full" />
                      <div className="pt-5">
                        <p className="font-silkscreen text-[0.7rem] uppercase tracking-widest text-white/40">
                          {card.tag}
                        </p>
                        <h3 className="text-field-wide mt-3 text-2xl font-light tracking-tight sm:text-3xl">
                          {card.title}
                          <span className="text-field-wide ml-3 inline-block transition-transform group-hover:translate-x-1">
                            →
                          </span>
                        </h3>
                        <p className={`${proseClasses} mt-3 text-gray-300`}>{card.desc}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* From the field */}
              <div className="mt-20">
                <p className="mb-4 font-silkscreen text-base sm:text-lg uppercase tracking-[0.18em] text-cream">
                  {t.fieldLabel}
                </p>
                <FieldEvents
                  items={t.field.filter((item) => !item.end || item.end >= today)}
                  pastItems={t.field
                    .filter((item) => item.end && item.end < today)
                    .sort((a, b) => (a.end! < b.end! ? 1 : -1))}
                  pastLabel={t.fieldPastLabel}
                  locale={locale}
                />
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
