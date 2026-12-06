import type { Locale } from "@/lib/i18n"

export type CadastralMessages = {
  back: string
  tagline: [string, string]
  side: {
    initiative: string
    stage: string
    stageValue: string
    places: string
    placesValue: string[]
    researcher: string
    researcherValue: string
    researcherFellowship: string
    researcherUniversity: string
    supervisor: string
    supervisorValue: string
    fellowship: string
    partners: string
    contact: string
    contactCta: string
  }
  intro: string[]
  problemLabel: string
  problem: string[]
  landscapeLabel: string
  landscapeLead: string[]
  cornerCaption: string
  whatLabel: string
  whatIntro: string[]
  whatLead: string
  what: { title: string; body: string }[]
  attestationCaption: string
  frameworkLabel: string
  frameworkLead: string
  framework: { title: string; body: string }[]
  privacyLabel: string
  privacy: string[]
  casesLabel: string
  casesLead: string
  cases: { title: string; desc: string }[]
  talkLabel: string
  talkCaption: string
  limitsLabel: string
  limits: string[]
  askLabel: string
  ask: { tag: string; meta: string; title: string; lead: string; items: string[]; cta: string }
}

const en: CadastralMessages = {
  back: "← Back to KOMMA",
  tagline: ["Land rights and sovereign data", "for informal settlements"],
  side: {
    initiative: "Initiative",
    stage: "Stage",
    stageValue: "Research",
    places: "Places",
    placesValue: ["Cape Town, ZA", "India", "Brazil"],
    researcher: "Researcher",
    researcherValue: "Charlie Fisher",
    researcherFellowship: "ICCLT Fellow",
    researcherUniversity: "Oxford Brookes University",
    supervisor: "EF Mentor",
    supervisorValue: "Ori Shimony",
    fellowship: "Fellowship",
    partners: "Partners",
    contact: "Contact",
    contactCta: "Contribute to the research →",
  },
  intro: [
    "We are developing programmable cadastral institutions for informal settlements, as a response to a question that long predates any of the technology involved: who is allowed to prove they belong where they live. The research is led by Charlie Fisher, who holds the [Ethereum Foundation PhD Fellowship 2026](https://esp.ethereum.foundation/rounds/phdfp26) for this work, with Komma as its home. The registry that comes out of it records land as the agreements between the people who hold it, so that a community can govern its own record of who is where without that record becoming a public map of who holds what.",
  ],
  problemLabel: "The Problem",
  problem: [
    "About a billion people live in informal settlements, roughly one in eight people alive today. Communities customarily hold at least half of the world's land, and about 11% of it is legally recognised. Tenure that is entirely real on the ground stays invisible to the register.",
    "Formal titling is the usual prescription, and its record is mixed to harmful. A register makes a poor community legible to speculators and to the state at the same moment it makes them legible to the law. Digitisation does not settle the question either, because the hard part of a land record has never been the database: it is adjudication, legitimacy and governance.",
    "Two decades of participatory mapping have produced tools that work: STDM, Cadasta, OpenStreetMap, and still none of them bridges community-collected data to legal recognition, so the data stays only advocacy material.",
  ],
  landscapeLabel: "Stewardship",
  landscapeLead: [
    "Every blockchain land registry so far has repeated the assumptions of the system it meant to replace. Georgia hashed a centralised state database. Zambia's Medici put names, identity numbers and photographs into a state record. Dubai put every title on-chain with deeds trading, optimised for market liquidity, which is the opposite of what a settlement needs.",
    "The agreement these communities need is stewardship: a right to use, to manage and to stay, with selling deliberately left out. Its three features are possession, custom and inalienability, and inalienability already works in law, in the Mietshäuser Syndikat (tenement syndicate) in Freiburg and in Fundació Emprius in Catalonia. The work here is to make that commitment programmable and portable.",
  ],
  cornerCaption:
    "Existing land registries, placed by how they are governed and how legible they make a community. Commodification runs as a diagonal across both, since a register that makes land easy to read also tends to make it easy to trade. The corner nothing occupies is decentralised, low-legibility and decommodified while still recognised in law, and that is what this research tries to build.",
  whatLabel: "Research Proposal",
  whatIntro: [
    "What this research sets out to build is the bridge between those two things: a way for a settlement to collect its own land record and have that record carry evidential weight with a court or a registry, on terms the community itself sets. Making a claim should not require a household to expose who they are and what they hold to anyone who asks, so control over who can read a record, and when, is part of the design rather than something added afterwards.",
  ],
  whatLead:
    "A boundary agreement is a verifiable credential conforming to the LADM and STDM domain model, linking a party, a right and a spatial unit.",
  what: [
    {
      title: "Attest",
      body: "Two neighbours agree the boundary between their homes. That agreement is written into both of their data stores, so the map is built from the bottom up through mutual consent.",
    },
    {
      title: "Hold",
      body: "Claims live in cryptographic data stores controlled by each household, a phone in practice. Cryptographic hashing gives an audit trail that no institution can quietly rewrite.",
    },
    {
      title: "Pool",
      body: "When a community decides to seek recognition, members pool their own records into a single collective, verifiable submission that can meet an evidentiary standard.",
    },
  ],
  attestationCaption: "A single boundary agreement, the unit the whole registry is built from.",
  frameworkLabel: "The Framework",
  frameworkLead:
    "The contribution is a taxonomy: which rules in a land registry should be fixed in infrastructure, which should be tunable by the community, and which must stay with human judgement.",
  framework: [
    {
      title: "Immutable",
      body: "The provenance of an attestation is fixed once it is made, so the fact that a community assembly attested to a claim on a given date cannot be rewritten later.",
    },
    {
      title: "Adjustable",
      body: "Verification thresholds are tuned to the context, so a community sets how many attestations a boundary needs without an administrator stepping in.",
    },
    {
      title: "Discretionary",
      body: "Contested claims stay with a human community panel, because automating a dispute end to end would risk doing injustice to the people inside it.",
    },
  ],
  privacyLabel: "Privacy",
  privacy: [
    "Privacy here means control over who can read a claim and when, rather than invisibility. The cadastre links a plot to an anonymous identifier, and a separate private layer links that identifier to a person, so that being recognised and being safe no longer pull against each other. There is never a public map of who holds what, because that document is what enables mass eviction.",
  ],
  casesLabel: "Where We Are Testing It",
  casesLead:
    "Three places, chosen for how differently the law meets informal tenure in each. Conversations are under way and nothing is established yet. The precedent we study throughout is Caño Martín Peña in Puerto Rico, the first community land trust formed in an informal settlement in Latin America and the Caribbean, where collective tenure won legal standing under Act 489 of 2004 and survived an attempt to revoke it.",
  cases: [
    { title: "Cape Town", desc: "South Africa, with the ICCLT and a local partner." },
    { title: "Brazil", desc: "Scoping, partner to be confirmed." },
    { title: "India", desc: "Scoping, site to be confirmed." },
  ],
  talkLabel: "The Talk",
  talkCaption:
    "Clara Gromaches presented the research and plan at the Ethereum Foundation's Devcon in Mumbai, November 2026, as the fellowship began.",
  limitsLabel: "Honest Limits",
  limits: [
    "The design of the protocol will have to solve a set of problems that none of this technology removes on its own: the oracle problem, because nothing written to a ledger knows what is true on the ground; enforcement, which still depends on a state that is willing to act; adjudication, which is slow and human and should stay that way; faked claims and the exclusion of a community's own members; and the plain question of who maintains a register across decades.",
    "Ostrom showed that communities govern shared land for generations without any central title, and the work here is to take a few of those commitments and encode them as credible ones, in a form that outlives the people who made them. A register built by an administration flattens what it records, while living and commons systems hold their complexity, and this research sits in that tension rather than claiming to resolve it.",
  ],
  askLabel: "Contribute to the research",
  ask: {
    tag: "Participate",
    meta: "Ongoing",
    title: "Who we want to hear from",
    lead: "We are looking to have initial conversations with three groups.",
    items: [
      "Community land trusts and informal-settlement organisations willing to act as comparator or replication sites.",
      "Builders working on attestation, self-sovereign identity and spatial data.",
      "Legal readers and researchers willing to give critical feedback on the framework.",
    ],
    cta: "Talk to us about the research →",
  },
}

const de: CadastralMessages = {
  back: "← Zurück zu KOMMA",
  tagline: ["Landrechte und souveräne Daten", "für informelle Siedlungen"],
  side: {
    initiative: "Initiative",
    stage: "Phase",
    stageValue: "Forschung",
    places: "Orte",
    placesValue: ["Kapstadt, ZA", "Indien", "Brasilien"],
    researcher: "Forschungsleitung",
    researcherValue: "Charlie Fisher",
    researcherFellowship: "ICCLT Fellow",
    researcherUniversity: "Oxford Brookes University",
    supervisor: "EF Mentor",
    supervisorValue: "Ori Shimony",
    fellowship: "Fellowship",
    partners: "Partner",
    contact: "Kontakt",
    contactCta: "An der Forschung mitwirken →",
  },
  intro: [
    "Wir entwickeln programmierbare Katasterinstitutionen für informelle Siedlungen, als Antwort auf eine Frage, die jeder beteiligten Technologie weit vorausgeht: Wer darf beweisen, dorthin zu gehören, wo das eigene Zuhause steht? Die Forschung wird von Charlie Fisher geleitet, der dafür das [Ethereum Foundation PhD Fellowship 2026](https://esp.ethereum.foundation/rounds/phdfp26) erhalten hat, und ist bei Komma angesiedelt. Das Register, das daraus hervorgeht, erfasst Land als die Vereinbarungen zwischen den Menschen, die es halten, damit eine Gemeinschaft ihre eigene Aufzeichnung darüber führen kann, wer wo lebt, ohne dass diese Aufzeichnung zu einer öffentlichen Karte darüber wird, wer was hält.",
  ],
  problemLabel: "Das Problem",
  problem: [
    "Etwa eine Milliarde Menschen leben in informellen Siedlungen, ungefähr jeder achte Mensch. Gemeinschaften halten gewohnheitsrechtlich mindestens die Hälfte des Landes weltweit, rechtlich anerkannt sind davon rund 11%. Landbesitz, der vor Ort vollkommen real ist, bleibt für das Register unsichtbar.",
    "Die formale Vergabe von Eigentumstiteln ist das übliche Rezept, und ihre Bilanz reicht von gemischt bis schädlich. Ein Register macht eine arme Gemeinschaft für Spekulanten und für den Staat genau in dem Moment lesbar, in dem es sie für das Recht lesbar macht. Auch Digitalisierung löst die Frage nicht, denn das Schwierige an einem Landregister war nie die Datenbank: Es sind Rechtsfeststellung, Legitimität und Governance.",
    "Zwei Jahrzehnte partizipativer Kartierung haben funktionierende Werkzeuge hervorgebracht: STDM, Cadasta, OpenStreetMap, und noch immer schlägt keines davon die Brücke von gemeinschaftlich erhobenen Daten zur rechtlichen Anerkennung, also bleiben die Daten bloßes Material für Advocacy (Interessenvertretung).",
  ],
  landscapeLabel: "Stewardship",
  landscapeLead: [
    "Jedes Blockchain-Landregister hat bisher die Annahmen des Systems wiederholt, das es ersetzen sollte. Georgien schrieb lediglich Hashwerte einer zentralen staatlichen Datenbank in die Blockchain. Sambias Medici schrieb Namen, Ausweisnummern und Fotos in ein staatliches Register. Dubai brachte jeden Titel on-chain, mit handelbaren Urkunden, optimiert für Marktliquidität, also das Gegenteil dessen, was eine Siedlung braucht.",
    "Die Vereinbarung, die diese Gemeinschaften brauchen, ist Stewardship (treuhänderische Obhut): ein Recht zu nutzen, zu verwalten und zu bleiben, wobei der Verkauf bewusst ausgenommen bleibt. Ihre drei Merkmale sind Besitz, Gewohnheit und Unveräußerlichkeit, und die Unveräußerlichkeit funktioniert rechtlich bereits, im Mietshäuser Syndikat in Freiburg und in der Fundació Emprius in Katalonien. Die Arbeit besteht darin, diese Bindung programmierbar und übertragbar zu machen.",
  ],
  cornerCaption:
    "Bestehende Landregister, eingeordnet danach, wie sie verwaltet werden und wie lesbar sie eine Gemeinschaft machen. Die Kommodifizierung verläuft als Diagonale über beide Achsen, denn ein Register, das Land leicht lesbar macht, macht es meist auch leicht handelbar. Die Ecke, die niemand besetzt, ist dezentral, gering lesbar und dekommodifiziert und dennoch rechtlich anerkannt, und genau das will diese Forschung bauen.",
  whatLabel: "Forschungsvorhaben",
  whatIntro: [
    "Was diese Forschung bauen will, ist genau diese Brücke: ein Weg, auf dem eine Siedlung ihre eigene Landaufzeichnung erhebt und diese Aufzeichnung vor einem Gericht oder einem Grundbuchamt Beweiskraft entfaltet, zu Bedingungen, die die Gemeinschaft selbst setzt. Einen Anspruch geltend zu machen sollte von einem Haushalt nicht verlangen, jedem Fragenden offenzulegen, wer er ist und was er hält. Die Kontrolle darüber, wer eine Aufzeichnung lesen darf und wann, ist deshalb von Anfang an Teil des Entwurfs und nicht etwas nachträglich Hinzugefügtes.",
  ],
  whatLead:
    "Eine Grenzvereinbarung ist ein Verifiable Credential (überprüfbarer Nachweis) nach dem LADM- und STDM-Domänenmodell, das Partei, Recht und Raumeinheit verknüpft.",
  what: [
    {
      title: "Bezeugen",
      body: "Zwei Nachbarn einigen sich auf die Grenze zwischen ihren Häusern. Diese Vereinbarung wird in beide Datenspeicher geschrieben, sodass die Karte von unten durch beiderseitige Zustimmung entsteht.",
    },
    {
      title: "Halten",
      body: "Ansprüche liegen in kryptografischen Datenspeichern, die jeder Haushalt selbst kontrolliert, in der Praxis also auf einem Telefon. Kryptografisches Hashing liefert eine Prüfspur, die keine Institution unbemerkt umschreiben kann.",
    },
    {
      title: "Bündeln",
      body: "Beschließt eine Gemeinschaft, Anerkennung zu suchen, bündeln die Mitglieder ihre eigenen Aufzeichnungen zu einer kollektiven, überprüfbaren Eingabe, die einem Beweismaßstab genügen kann.",
    },
  ],
  attestationCaption: "Eine einzelne Grenzvereinbarung, der Baustein, aus dem das ganze Register aufgebaut ist.",
  frameworkLabel: "Der Rahmen",
  frameworkLead:
    "Der Beitrag ist eine Taxonomie: welche Regeln eines Landregisters in der Infrastruktur festgeschrieben gehören, welche die Gemeinschaft einstellen können soll und welche beim menschlichen Urteil bleiben müssen.",
  framework: [
    {
      title: "Unveränderlich",
      body: "Die Herkunft einer Bezeugung steht fest, sobald sie erfolgt ist, sodass sich die Tatsache, dass eine Gemeinschaftsversammlung an einem bestimmten Datum einen Anspruch bezeugt hat, nachträglich nicht umschreiben lässt.",
    },
    {
      title: "Einstellbar",
      body: "Prüfschwellen werden auf den Kontext eingestellt, sodass eine Gemeinschaft selbst festlegt, wie viele Bezeugungen eine Grenze braucht, ohne dass eine Verwaltung eingreift.",
    },
    {
      title: "Ermessensabhängig",
      body: "Strittige Ansprüche bleiben bei einem menschlichen Gemeinschaftsgremium, denn einen Streitfall durchgehend zu automatisieren birgt die Gefahr, den beteiligten Menschen Unrecht zu tun.",
    },
  ],
  privacyLabel: "Privatsphäre",
  privacy: [
    "Privatsphäre heißt hier Kontrolle darüber, wer einen Anspruch lesen darf und wann, und nicht Unsichtbarkeit. Das Kataster verknüpft ein Grundstück mit einer anonymen Kennung, und eine getrennte, private Ebene verknüpft diese Kennung mit einer Person, sodass Anerkennung und Sicherheit nicht länger gegeneinander ziehen. Es gibt nie eine öffentliche Karte darüber, wer was hält, denn genau dieses Dokument ermöglicht Massenvertreibungen.",
  ],
  casesLabel: "Wo wir es erproben",
  casesLead:
    "Drei Orte, ausgewählt danach, wie unterschiedlich das Recht dort auf informellen Besitz trifft. Gespräche laufen, festgelegt ist noch nichts. Der Präzedenzfall, den wir durchgehend untersuchen, ist Caño Martín Peña in Puerto Rico, der erste Community Land Trust, der in einer informellen Siedlung in Lateinamerika und der Karibik entstand, wo kollektiver Besitz durch das Gesetz 489 von 2004 Rechtsgeltung erlangte und einen Widerrufsversuch überstand.",
  cases: [
    { title: "Kapstadt", desc: "Südafrika, mit dem ICCLT und einem lokalen Partner." },
    { title: "Brasilien", desc: "In Klärung, Partner noch offen." },
    { title: "Indien", desc: "In Klärung, Ort noch offen." },
  ],
  talkLabel: "Der Vortrag",
  talkCaption:
    "Clara Gromaches stellte die Forschung und den Plan im November 2026 auf der Devcon der Ethereum Foundation in Mumbai vor, zum Beginn des Fellowships.",
  limitsLabel: "Ehrliche Grenzen",
  limits: [
    "Das Design des Protokolls wird eine Reihe von Problemen lösen müssen, die keine dieser Technologien von sich aus beseitigt: das Orakelproblem, denn nichts, was in ein Ledger geschrieben wird, weiß, was vor Ort wahr ist; die Durchsetzung, die weiterhin von einem handlungsbereiten Staat abhängt; die Rechtsfeststellung, die langsam und menschlich ist und es bleiben sollte; gefälschte Ansprüche und der Ausschluss der eigenen Leute durch eine Gemeinschaft; und die schlichte Frage, wer ein Register über Jahrzehnte pflegt.",
    "Ostrom hat gezeigt, dass Gemeinschaften gemeinsames Land über Generationen ohne zentralen Titel verwalten, und die Arbeit besteht darin, einige dieser Zusagen als glaubwürdige Bindungen zu kodieren, in einer Form, die die Menschen überdauert, die sie gegeben haben. Ein von einer Verwaltung gebautes Register verflacht, was es erfasst, während lebendige und gemeinschaftliche Systeme ihre Komplexität halten, und diese Forschung steht in dieser Spannung, statt sie aufzulösen.",
  ],
  askLabel: "An der Forschung mitwirken",
  ask: {
    tag: "Mitmachen",
    meta: "Laufend",
    title: "Mit wem wir sprechen möchten",
    lead: "Wir möchten erste Gespräche mit drei Gruppen führen.",
    items: [
      "Community Land Trusts und Organisationen aus informellen Siedlungen, die als Vergleichs- oder Replikationsstandort mitwirken möchten.",
      "Entwicklerinnen und Entwickler im Bereich Attestierung, Self-Sovereign Identity und Raumdaten.",
      "Juristische Leserinnen und Leser sowie Forschende, die kritisches Feedback zum Rahmen geben möchten.",
    ],
    cta: "Sprechen Sie mit uns über die Forschung →",
  },
}

export const cadastralMessages: Record<Locale, CadastralMessages> = { en, de }
