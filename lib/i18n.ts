export const LANGUAGES = ["de", "en"] as const;
export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "de";

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && (LANGUAGES as readonly string[]).includes(value);
}

/**
 * All site copy lives here so that German and English stay in lockstep.
 *
 * Facts come from the Artemis Civil Systems executive summary (July 2026) and
 * the ARGUS platform architecture document (August 2026). Nothing is invented —
 * where a personal detail is missing it is left blank rather than filled in.
 */
const de = {
  meta: {
    localeTag: "de_DE",
    htmlLang: "de",
    switchLabel: "Sprache wechseln",
    switchTo: "English",
  },

  nav: {
    home: "Startseite",
    what: "Was wir tun",
    collection: "Datenerfassung",
    insights: "Auswertung",
    roadmap: "Roadmap",
    team: "Team",
    news: "News",
    argus: "ARGUS",
    contact: "Kontakt",
    menu: "Menü öffnen",
    close: "Menü schließen",
    skip: "Zum Inhalt springen",
  },

  hero: {
    eyebrow: "Artemis Civil Systems",
    slogan: "Natur messbar machen.",
    lead: "Wir sind ein Technologieunternehmen für Umweltmonitoring. Wir erfassen Daten in Wäldern und anderen Naturflächen und machen daraus ein verständliches Bild davon, wie sich ein Lebensraum über die Zeit verändert.",
    primaryCta: "Was wir tun",
    secondaryCta: "ARGUS kennenlernen",
    imageAlt:
      "Illustrierte Landschaft: Mischwald an beiden Seiten, dazwischen offenes Wiesenland mit einzelnen Bäumen, ein Bach und sanfte Hügel unter hellem Himmel",
  },

  /* 1 — Was wir tun */
  what: {
    eyebrow: "Umweltmonitoring",
    title: "Technologie für das Monitoring von Wald- und Naturflächen.",
    lead: "Artemis Civil Systems entwickelt Technologie, um Umweltdaten zu erfassen, auszuwerten und nutzbar zu machen. Unser Ziel ist, Wald- und Naturflächen durch Datenerfassung besser zu verstehen und Veränderungen sichtbar zu machen — als Beitrag zu ihrem langfristigen Erhalt.",
    pillars: [
      {
        title: "Erfassen",
        body: "Messwerte dort aufnehmen, wo sie entstehen: auf der Fläche selbst, statt nur aus der Distanz.",
      },
      {
        title: "Auswerten",
        body: "Jede Messung räumlich zuordnen und zu Karten, Zeitverläufen und verständlichen Hinweisen verarbeiten.",
      },
      {
        title: "Vergleichen",
        body: "Dieselben Strecken wiederholt erfassen. Erst dadurch wird aus Momentaufnahmen eine sichtbare Entwicklung.",
      },
      {
        title: "Bauen",
        body: "Die Systeme dafür entwickeln wir selbst — offen angelegt, nicht gebunden an ein einzelnes Gerät.",
      },
    ],
  },

  value: {
    eyebrow: "Warum das zählt",
    title: "Ein Lebensraum ist mehr als seine Fläche.",
    lead: "Ob Wald, Moor, Wiese oder Gewässerrand: Naturflächen sind Lebensraum, Klimapuffer, Wasserspeicher und Rückzugsort zugleich — oft alles auf derselben Fläche. Wer sie erhalten will, muss wissen, wie es ihnen geht.",
    photoAlt:
      "Drei Menschen wandern auf einem schmalen Pfad durch einen hellen, frühlingsgrünen Laubwald",
    items: [
      {
        title: "Lebensraum und Biodiversität",
        body: "Vom Moos am Wegrand bis zur Baumkrone: ein dicht verwobenes Netz aus Pflanzen, Pilzen, Insekten und Tieren. Viele Arten sind auf genau einen Lebensraum angewiesen.",
      },
      {
        title: "Klima und Umwelt",
        body: "Naturflächen speichern Kohlenstoff, kühlen ihre Umgebung, filtern Luft und halten Wasser in der Landschaft. Ihre Wirkung reicht weit über die eigene Fläche hinaus.",
      },
      {
        title: "Gesundheit und Erholung",
        body: "Zeit draußen senkt nachweislich Stress. Für viele Menschen ist die nächste Naturfläche der Ort, an dem der Alltag leiser wird.",
      },
      {
        title: "Persönliche Bedeutung",
        body: "Buden bauen, Pilze suchen, der erste Schnee zwischen den Stämmen: für die meisten von uns hängen die frühesten Erinnerungen an einem Stück Natur.",
      },
    ],
  },

  threats: {
    eyebrow: "Was sich verändert",
    title: "Lebensräume verändern sich schneller, als wir hinsehen können.",
    lead: "Trockenheit, Hitze, Schädlinge und Extremwetter können den Zustand einer Fläche innerhalb weniger Saisons verändern. Das Schwierige daran: Die meisten dieser Veränderungen fangen klein an.",
    items: [
      {
        title: "Trockenheit",
        body: "Längere Trockenphasen und veränderte Niederschlagsmuster setzen den Wasserhaushalt ganzer Flächen unter Druck.",
      },
      {
        title: "Brände",
        body: "Trockenes Material am Boden und heiße Sommer erhöhen die Wahrscheinlichkeit, dass aus einem Funken ein Feuer wird.",
      },
      {
        title: "Schädlinge",
        body: "Geschwächte Pflanzen sind anfälliger. Befall breitet sich häufig aus, bevor er von außen sichtbar wird.",
      },
      {
        title: "Sturmschäden",
        body: "Extremwetter reißt Lücken in eine Fläche — und diese Lücken verändern Licht, Wind und Feuchte für alles, was übrig bleibt.",
      },
      {
        title: "Verlust von Biodiversität",
        body: "Fällt ein Teil des Gefüges aus, verschiebt sich das Gleichgewicht. Artenvielfalt geht meist leise verloren, nicht plötzlich.",
      },
    ],
    outro:
      "Nichts davon ist aussichtslos. Je früher eine Veränderung auffällt, desto mehr Möglichkeiten bleiben. Wir sind überzeugt, dass es dafür Technologie und eine belastbare Datengrundlage braucht — genau dort setzen wir an.",
  },

  /* 2 — Data Collection */
  collection: {
    eyebrow: "Datenerfassung",
    title: "Daten entstehen dort, wo die Fläche ist.",
    lead: "Umweltdaten entstehen auf mehreren Ebenen — von der Satellitenübersicht bis zur Messung direkt am Boden. Jede für sich zeigt nur einen Ausschnitt einer Fläche.",
    gapTitle: "Die Ebenen, die zusammengehören",
    gap: [
      { title: "Satellit", body: "liefert die Übersicht über große Flächen und den Blick über die Zeit." },
      { title: "Luftbild und Drohne", body: "zeigen Kronendach und Bestandsstruktur von oben." },
      { title: "Boden", body: "erfasst Messwerte auf der Fläche selbst — dort, wo der Blick von oben endet." },
      { title: "Feste Sensoren", body: "liefern durchgehende Zeitreihen an ausgewählten Punkten." },
      { title: "Begehung", body: "bringt die fachliche Einordnung, die keine Messung ersetzt." },
    ],
    gapOutro:
      "Keine dieser Ebenen genügt für sich allein. Unser Ziel ist, sie zu einer gemeinsamen, vergleichbaren Datengrundlage zusammenzuführen. Heute erfassen wir davon die Ebene am Boden.",
    whatTitle: "Was wir erfassen",
    what: [
      { label: "Bild", value: "Georeferenzierte Aufnahmen der Fläche" },
      { label: "Akustik", value: "Tonaufnahmen vor Ort" },
      { label: "Mikroklima", value: "Temperatur, Luftfeuchte und Luftdruck" },
      { label: "Luftqualität", value: "VOC-Index, Gaswiderstand, CO₂ und Feinstaub" },
      { label: "Licht", value: "Helligkeit als Lux-Wert" },
      { label: "Position", value: "GNSS, IMU und Fahrzeug-Odometrie" },
    ],
  },

  /* 3 — Data Analysis / Insights */
  insights: {
    eyebrow: "Auswertung",
    title: "Aus Messwerten wird ein Bild.",
    lead: "Einzelne Messungen sagen wenig. Erst wenn sie räumlich zugeordnet, über die Zeit verglichen und mit ihrer Herkunft dokumentiert sind, entsteht daraus etwas, auf das man eine Entscheidung stützen kann.",
    items: [
      {
        title: "Räumlich zugeordnet",
        body: "Jede Messung gehört zu einem konkreten Ort, nicht zu einer ungefähren Fläche.",
      },
      {
        title: "Über die Zeit vergleichbar",
        body: "Dieselben Wege, wiederholt erfasst — so werden Veränderungen sichtbar statt nur Momentaufnahmen.",
      },
      {
        title: "Herkunft dokumentiert",
        body: "Woher ein Wert stammt und wie belastbar er ist, bleibt nachvollziehbar. Das gehört zur Aussage dazu.",
      },
      {
        title: "Verständlich aufbereitet",
        body: "Karten und Zeitverläufe statt Rohdatentabellen — damit die Ergebnisse auch nutzbar sind.",
      },
    ],
    platformTitle: "ATHENE",
    platformExpansion: "Analytical Tool for Holistic Environmental Network Evaluation",
    platformBody:
      "Unsere Daten- und Analyseplattform. Sie ordnet jede Messung räumlich zu, dokumentiert Herkunft und Aussagekraft der Daten und macht Veränderungen über die Zeit vergleichbar.",
    disclaimer:
      "Unsere Daten ersetzen keine fachliche Entscheidung. Sie sollen sie besser machen.",
  },

  /* 4/5 — Technology, with ARGUS as one instrument */
  technology: {
    eyebrow: "Technologie",
    title: "Die Systeme dahinter bauen wir selbst.",
    lead: "Damit Daten vergleichbar werden, muss die Erfassung verlässlich sein. Deshalb entwickeln wir die Systeme dafür selbst — Hardware, Software und Datenpipeline. Offen angelegt, damit weitere Erfassungswege hinzukommen können, ohne dass die Auswertung dahinter neu entworfen werden muss.",
    argusTitle: "ARGUS",
    argusRole: "Mobile Datenerfassung",
    argusBody:
      "Unsere derzeit eingesetzte Plattform zur Datenerfassung. ARGUS fährt auf bestehenden, freigegebenen Wegen und erfasst die Messwerte direkt vor Ort — ohne neue Wege anzulegen und ohne die Fläche zu stören.",
    argusPoints: [
      "Nutzt vorhandene Wege statt neuer Trassen",
      "Erfasst Messwerte direkt auf der Fläche",
      "Ordnet jede Messung eindeutig einem Ort zu",
      "Wiederholbar, damit Veränderungen vergleichbar werden",
    ],
    argusCta: "ARGUS kennenlernen",
    argusImageAlt:
      "ARGUS steht auf dem Laub eines Waldbodens, im Hintergrund grüne Bäume",
    openTitle: "Bewusst offen angelegt",
    openBody:
      "ARGUS ist ein Weg, Daten zu erheben — nicht der einzige. Die Auswertung ist von der Erfassung getrennt, sodass weitere Quellen und Verfahren ergänzt werden können, wenn eine Fragestellung das verlangt.",
  },

  roadmap: {
    eyebrow: "Roadmap",
    title: "Wohin wir unterwegs sind.",
    lead: "Unsere Entwicklung läuft in aufeinander aufbauenden Stufen. Die folgenden Angaben stammen aus unserer internen Planung; wo ein Zeitraum noch offen ist, steht er bewusst unscharf.",
    status: { done: "Abgeschlossen", current: "Aktuell", planned: "Geplant" },
    award: "Finalist · Samsung Solve for Tomorrow 2026",
    milestones: {
      "argus-i": {
        period: "",
        title: "ARGUS I",
        body: "Der erste funktionsfähige Prototyp. Mit ihm wurden Fahrtechnik, Sensorik und Datenerfassung grundsätzlich erprobt.",
      },
      "argus-ii": {
        period: "",
        title: "ARGUS II",
        body: "Die zweite Entwicklungsstufe ist modularer aufgebaut, mit überarbeiteter Mechanik, Energieversorgung, Sensorik und Rechenleistung.",
      },
      feldtests: {
        period: "Restjahr 2026",
        title: "Technische Feldtests",
        body: "Fahrzeug, Sensorik, Datenpipeline und Einsatzablauf werden im realen Bestand geprüft.",
      },
      pilot: {
        period: "Saison 2027",
        title: "Begleiteter Pilotbetrieb",
        body: "Flächen befahren, Ergebnisse in ATHENE bereitstellen und den Nutzen im realen Einsatz prüfen.",
      },
      angebot: {
        period: "Ab 2027/2028",
        title: "Standardisiertes Angebot",
        body: "Ein wiederholbares Monitoring-Angebot mit regelmäßigen Erhebungen, abgeleitet aus dem nachgewiesenen Bedarf.",
      },
    },
  },

  team: {
    eyebrow: "Wer wir sind",
    title: "Meet our Team",
    lead: "Wir sind drei duale Wirtschaftsinformatikstudenten aus Stuttgart. Der Wald hat uns zusammengebracht — jeder von uns hat einen etwas anderen persönlichen Bezug dazu. Unser Anliegen ist inzwischen größer: mit Technologie und guten Daten dazu beizutragen, dass Natur langfristig erhalten bleibt.",
    groupPhotoAlt:
      "Simon, Marc und Selina im Studio, alle in dunklen Poloshirts mit dem Artemis-Logo",
    profileCta: "Profil ansehen",
    backToTeam: "Zurück zum Team",
    roleLabel: "Rolle",
    members: {
      simon: {
        name: "Simon Pulvermüller",
        role: "Technical Lead",
        short: "Verantwortet die technische Architektur und die Entwicklungsplanung.",
        body: "Simon verantwortet bei Artemis Civil Systems die technische Architektur und die Entwicklungsplanung. Sein Schwerpunkt liegt auf Vehicle & Edge Systems: Mechanik, Elektronik, Embedded-Software und die Datenverarbeitung direkt am Gerät.",
        /* Persönlicher Waldbezug — bitte selbst ergänzen. Bleibt sonst ungenutzt. */
        personal: "",
        photoAlt: "Porträt von Simon Pulvermüller",
      },
      marc: {
        name: "Marc Abdel Rahman",
        role: "Operations & Finance",
        short: "Kümmert sich um Einsatzplanung, Prozesse, Finanzierung und Wachstum.",
        body: "Marc verantwortet Einsatzplanung, Prozesse, Finanzierung und Wachstum. Inhaltlich liegt sein Schwerpunkt auf Platform & Customer Product: Gebiete, Missionen, zentrale Datenhaltung, Karten und Auswertungen.",
        personal: "",
        photoAlt: "Porträt von Marc Abdel Rahman",
      },
      selina: {
        name: "Selina Schüßler",
        role: "Public, Customer & Internal Relations",
        short: "Verantwortet Positionierung, Kundenbeziehungen und Kommunikation.",
        body: "Selina verantwortet Positionierung, Kundenbeziehungen, Kommunikation und die interne Abstimmung. Sie sorgt dafür, dass das, was technisch entsteht, auch außerhalb des Teams verständlich bleibt.",
        personal: "",
        photoAlt: "Porträt von Selina Schüßler",
      },
    },
  },

  news: {
    eyebrow: "Aktuelles",
    title: "News",
    lead: "Entwicklungen, Meilensteine und Einblicke aus unserer Arbeit.",
    readMore: "Weiterlesen",
    published: "Veröffentlicht am",
    empty: "Aktuell sind keine Beiträge veröffentlicht.",
    backToNews: "Zurück zur Übersicht",
    latestTitle: "Aktuelles",
    latestCta: "Alle News ansehen",
    followTitle: "Folge Artemis Civil Systems",
    followLead:
      "Laufende Einblicke in Entwicklung, Feldeinsätze und Team gibt es auf unseren Kanälen.",
    socialsMissing:
      "Unsere Social-Media-Kanäle werden hier ergänzt, sobald sie verlinkt sind.",
  },

  contact: {
    eyebrow: "Kontakt",
    title: "Schreib uns.",
    lead: "Fragen zu unserer Technologie, zu unseren Daten oder zu einer möglichen Zusammenarbeit? Wir freuen uns über jede Nachricht.",
    emailLabel: "E-Mail",
    location: "Stuttgart, Deutschland",
  },

  footer: {
    tagline:
      "Technologie für das Monitoring von Wald- und Naturflächen.",
    columnsTitle: { site: "Seite", project: "Projekt", legal: "Rechtliches" },
    imprint: "Impressum",
    rights: "Alle Rechte vorbehalten.",
    followUs: "Folgen",
  },

  argus: {
    back: "Zurück zur Startseite",
    eyebrow: "Datenerfassung",
    title: "ARGUS",
    expansion: "Autonomous Reconnaissance Ground Utilization System",
    lead: "ARGUS ist unsere derzeit eingesetzte Plattform zur Datenerfassung: ein Bodenfahrzeug, das auf freigegebenen Wegen fährt und dort georeferenzierte Bilddaten sowie Klima-, Luft-, Licht- und Audiodaten direkt auf der Fläche erfasst.",
    contextTitle: "Ein Werkzeug, nicht der Zweck",
    contextBody:
      "ARGUS ist ein Instrument innerhalb des größeren Artemis-Ökosystems. Der Kern unserer Arbeit ist die Datengrundlage: erfassen, auswerten, vergleichbar machen. ARGUS ist der Weg, auf dem diese Daten heute entstehen — die Auswertung ist bewusst davon getrennt, damit weitere Erfassungswege ergänzt werden können.",
    heroImageAlt:
      "ARGUS von vorn auf einem schmalen Waldweg, umgeben von dichtem Grün",
    flowTitle: "Von der Fahrt zur Erkenntnis",
    flow: [
      { step: "01", title: "Planung", body: "Gebiet, freigegebene Wege, Fragestellung und Zeitraum werden gemeinsam festgelegt." },
      { step: "02", title: "Befahrung", body: "ARGUS fährt die vereinbarten Wege ab. Sicherheit, Genehmigungen und Einsatzfähigkeit werden vorher geprüft." },
      { step: "03", title: "Auswertung", body: "ATHENE ordnet die Daten räumlich zu, dokumentiert Herkunft und Confidence und bereitet sie verständlich auf." },
      { step: "04", title: "Bereitstellung", body: "Die Ergebnisse werden als Karten und zeitliche Vergleiche bereitgestellt — auf Wunsch mit den Rohdaten." },
    ],
    architectureTitle: "Aufbau",
    architectureLead:
      "ARGUS ist kein einzelner, fest konfigurierter Roboter, sondern ein Baukasten. Welche Hardware tatsächlich verbaut wird, entscheidet die Mission — Gelände, Messziel und Einsatzdauer. Das System besteht aus drei Hauptbaugruppen.",
    architecture: [
      {
        no: "01",
        name: "Head Node",
        tagline: "Wahrnehmung, Daten und Rechenleistung",
        body: "Die Head Node interpretiert die Umgebung, führt Missionslogik und Analysemodelle aus, speichert die Messdaten und bindet die wissenschaftliche Sensorik ein.",
        features: [
          "Kameramodule für Navigation und Vegetationsaufnahmen",
          "Lokalisierung über GNSS, IMU und Odometrie",
          "Onboard-Speicher für Bild-, Audio- und Messdaten",
          "Rechenleistung für Vorverarbeitung und Analyse direkt am Fahrzeug",
        ],
      },
      {
        no: "02",
        name: "Vehicle Control Node",
        tagline: "Echtzeitsteuerung, Telemetrie und Sicherheit",
        body: "Die VCN ist die deterministische Verbindung zwischen Head Node und Fahrzeug. Sie übersetzt abstrakte Fahrbefehle in konkrete Aktuatorbefehle und hält die Sicherheitsfunktionen bewusst außerhalb der Analysesoftware.",
        features: [
          "Echtzeitsteuerung von Motoren und Aktuatorik",
          "Telemetrie zu Energie, Temperatur und Systemzustand",
          "Stromversorgung und geregelte Spannungsebenen",
          "Watchdog, Not-Halt und definierte sichere Zustände",
        ],
      },
      {
        no: "03",
        name: "Mobility Platform",
        tagline: "Die physische Plattform",
        body: "Die Mobility Platform bringt ARGUS über den Weg. Sie umfasst Antriebsstrang, Struktur, Energieversorgung, Fahrwerk und Odometrie und kann je nach Einsatz als Rad-, Ketten- oder Laufplattform ausgeführt werden.",
        features: [
          "Geländegängiges Fahrwerk mit Federung",
          "Hauptenergieversorgung inklusive Batteriemanagement",
          "Radencoder und Bewegungssensorik",
          "Standardisierte Aufnahme für Head Node und Payloads",
        ],
      },
    ],
    sensorTitle: "Was ARGUS misst",
    sensorLead:
      "Die Atmospheric Sensor Payload erfasst die Umgebungsbedingungen unter dem Kronendach. Weitere wissenschaftliche Module lassen sich über eine standardisierte Schnittstelle ergänzen.",
    sensors: [
      { label: "Mikroklima", value: "Lufttemperatur · Luftfeuchte · Luftdruck" },
      { label: "Luftqualität", value: "VOC-Index · Gaswiderstand · CO₂ · Feinstaub" },
      { label: "Lichtumgebung", value: "Helligkeit als Lux-Wert" },
      { label: "Bild", value: "Georeferenzierte RGB-Aufnahmen des Bestands" },
      { label: "Audio", value: "Akustik unter dem Kronendach" },
      { label: "Position", value: "GNSS, IMU und Fahrzeug-Odometrie" },
    ],
    statusTitle: "Entwicklungsstand",
    statusLead:
      "ARGUS entsteht in aufeinander aufbauenden Entwicklungsstufen.",
    status: [
      { label: "ARGUS I", state: "Abgeschlossen", body: "Der erste funktionsfähige Prototyp. Mit ihm haben wir Fahrtechnik, Sensorik und Datenerfassung grundsätzlich erprobt." },
      { label: "ARGUS II", state: "Aktuell", body: "Die zweite Stufe ist modularer aufgebaut und hat eine überarbeitete Mechanik, Energieversorgung, Sensorik und Rechenleistung." },
      { label: "Feldtests", state: "Als Nächstes", body: "Zuverlässigkeit und Einsatz im realen Bestand werden geprüft: Fahrzeug, Sensorik, Datenpipeline und Ablauf." },
    ],
    ctaTitle: "Fragen zum System?",
    ctaBody: "Wenn dich interessiert, wie wir Daten erfassen und auswerten, schreib uns gern.",
    ctaButton: "Kontakt aufnehmen",
  },

  impressum: {
    title: "Impressum",
    sections: {
      provider: "Angaben gemäß § 5 DDG",
      providerBody: "Anschrift und weitere Pflichtangaben werden vor Veröffentlichung ergänzt.",
      contact: "Kontakt",
      responsible: "Verantwortlich für den Inhalt",
      responsibleBody: "Verantwortliche Person im Sinne des § 18 Abs. 2 MStV wird ergänzt, sofern journalistisch-redaktionelle Inhalte angeboten werden.",
      trademark: "Markenhinweis",
      liability: "Haftung für Inhalte",
      liabilityBody: "Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Eine Verpflichtung zur Überwachung übermittelter oder gespeicherter fremder Informationen besteht nur im Rahmen der gesetzlichen Vorgaben. Bei Bekanntwerden konkreter Rechtsverletzungen entfernen wir entsprechende Inhalte umgehend.",
      links: "Haftung für Links",
      linksBody: "Diese Website kann Links zu externen Websites Dritter enthalten, auf deren Inhalte wir keinen Einfluss haben. Für diese fremden Inhalte ist der jeweilige Anbieter oder Betreiber der verlinkten Seiten verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir entsprechende Links umgehend.",
      copyright: "Urheberrecht",
      copyrightBody: "Die auf dieser Website erstellten Inhalte, Texte, Bilder, Grafiken und sonstigen Werke unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung oder sonstige Nutzung außerhalb der Grenzen des Urheberrechts bedürfen der Zustimmung der jeweiligen Rechteinhaber.",
      dispute: "Verbraucherstreitbeilegung",
      disputeBody: "Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen, sofern keine gesetzliche Pflicht besteht.",
    },
  },
};

export type Dictionary = typeof de;

/** English mirror of `de`. The shape must match exactly, or the build fails. */
const en: Dictionary = {
  meta: {
    localeTag: "en_GB",
    htmlLang: "en",
    switchLabel: "Change language",
    switchTo: "Deutsch",
  },

  nav: {
    home: "Home",
    what: "What we do",
    collection: "Data collection",
    insights: "Analysis",
    roadmap: "Roadmap",
    team: "Team",
    news: "News",
    argus: "ARGUS",
    contact: "Contact",
    menu: "Open menu",
    close: "Close menu",
    skip: "Skip to content",
  },

  hero: {
    eyebrow: "Artemis Civil Systems",
    slogan: "Making nature measurable.",
    lead: "We are a technology company for environmental monitoring. We record data in forests and other natural areas and turn it into a clear picture of how a habitat changes over time.",
    primaryCta: "What we do",
    secondaryCta: "Meet ARGUS",
    imageAlt:
      "Illustrated landscape: mixed woodland on both sides, open meadowland with scattered trees between them, a stream and gentle hills under a bright sky",
  },

  what: {
    eyebrow: "Environmental monitoring",
    title: "Technology for monitoring forests and natural areas.",
    lead: "Artemis Civil Systems builds technology to record, analyse and make use of environmental data. Our aim is to understand forests and natural areas better through data, and to make change visible — as a contribution to preserving them in the long term.",
    pillars: [
      {
        title: "Record",
        body: "Taking readings where they arise: on the ground itself, rather than only from a distance.",
      },
      {
        title: "Analyse",
        body: "Placing every measurement spatially and turning it into maps, time series and findings people can read.",
      },
      {
        title: "Compare",
        body: "Covering the same routes repeatedly. Only then do snapshots become a visible development.",
      },
      {
        title: "Build",
        body: "We develop the systems for it ourselves — laid out openly, not tied to a single device.",
      },
    ],
  },

  value: {
    eyebrow: "Why it matters",
    title: "A habitat is more than its area.",
    lead: "Woodland, bog, meadow or riverbank: natural areas are habitat, climate buffer, water store and refuge all at once — often on the very same ground. Preserving them means knowing how they are doing.",
    photoAlt:
      "Three people walking a narrow path through a bright, spring-green deciduous wood",
    items: [
      {
        title: "Habitat and biodiversity",
        body: "From the moss at the path's edge to the treetops: a densely woven network of plants, fungi, insects and animals. Many species depend on one habitat alone.",
      },
      {
        title: "Climate and environment",
        body: "Natural areas store carbon, cool their surroundings, filter air and hold water in the landscape. Their effect reaches well beyond their own boundaries.",
      },
      {
        title: "Health and recreation",
        body: "Time outdoors measurably lowers stress. For many people the nearest patch of nature is where everyday life gets quieter.",
      },
      {
        title: "Personal meaning",
        body: "Building dens, hunting for mushrooms, the first snow between the trunks: for most of us, the earliest memories are tied to a patch of nature.",
      },
    ],
  },

  threats: {
    eyebrow: "What is changing",
    title: "Habitats change faster than we can look.",
    lead: "Drought, heat, pests and extreme weather can change the condition of an area within a few seasons. The difficult part: most of these changes start small.",
    items: [
      { title: "Drought", body: "Longer dry spells and shifting rainfall patterns put the water balance of entire areas under pressure." },
      { title: "Fire", body: "Dry material on the ground and hot summers raise the odds that a single spark becomes a fire." },
      { title: "Pests", body: "Weakened plants are more vulnerable. Infestations often spread before anything is visible from the outside." },
      { title: "Storm damage", body: "Extreme weather tears gaps in an area — and those gaps change light, wind and moisture for everything left standing." },
      { title: "Loss of biodiversity", body: "When one part of the fabric drops out, the balance shifts. Species diversity is usually lost quietly rather than suddenly." },
    ],
    outro:
      "None of this is hopeless. The earlier a change is noticed, the more options remain. We are convinced that this takes technology and a dependable body of data — and that is exactly where our work begins.",
  },

  collection: {
    eyebrow: "Data collection",
    title: "Data arises where the area is.",
    lead: "Environmental data arises on several layers — from the satellite overview down to readings taken on the ground. Each on its own shows only a fragment.",
    gapTitle: "The layers that belong together",
    gap: [
      { title: "Satellite", body: "gives the overview of large areas and the view across time." },
      { title: "Aerial and drone", body: "show the canopy and the structure of the stand from above." },
      { title: "Ground level", body: "records readings on the area itself — where the view from above ends." },
      { title: "Fixed sensors", body: "provide continuous time series at selected points." },
      { title: "Field survey", body: "brings the expert judgement no measurement replaces." },
    ],
    gapOutro:
      "None of these layers is sufficient on its own. Our goal is to bring them together into one comparable body of data. Today we record the ground layer ourselves.",
    whatTitle: "What we record",
    what: [
      { label: "Imagery", value: "Georeferenced captures of the area" },
      { label: "Acoustics", value: "Audio recordings on site" },
      { label: "Microclimate", value: "Temperature, humidity and air pressure" },
      { label: "Air quality", value: "VOC index, gas resistance, CO₂ and particulates" },
      { label: "Light", value: "Brightness in lux" },
      { label: "Position", value: "GNSS, IMU and vehicle odometry" },
    ],
  },

  insights: {
    eyebrow: "Analysis",
    title: "Readings become a picture.",
    lead: "Individual measurements say little. Only once they are placed spatially, compared over time and documented with their origin do they become something a decision can rest on.",
    items: [
      { title: "Placed spatially", body: "Every measurement belongs to a specific location, not to an approximate area." },
      { title: "Comparable over time", body: "The same routes, recorded repeatedly — so change becomes visible rather than just snapshots." },
      { title: "Origin documented", body: "Where a value came from and how dependable it is stays traceable. That is part of the statement." },
      { title: "Prepared to be understood", body: "Maps and time series rather than raw data tables — so the results can actually be used." },
    ],
    platformTitle: "ATHENE",
    platformExpansion: "Analytical Tool for Holistic Environmental Network Evaluation",
    platformBody:
      "Our data and analysis platform. It places every measurement spatially, documents the origin and confidence of the data, and makes change comparable over time.",
    disclaimer: "Our data does not replace expert judgement. It is meant to improve it.",
  },

  technology: {
    eyebrow: "Technology",
    title: "We build the systems behind it ourselves.",
    lead: "For data to be comparable, collection has to be dependable. So we build the systems for it ourselves — hardware, software and data pipeline. Laid out openly, so that further collection methods can be added without redesigning the analysis behind them.",
    argusTitle: "ARGUS",
    argusRole: "Mobile data collection",
    argusBody:
      "Our currently deployed data collection platform. ARGUS travels existing, approved routes and records readings on site — without cutting new routes and without disturbing the area.",
    argusPoints: [
      "Uses existing routes rather than new tracks",
      "Records readings on the area itself",
      "Ties every measurement to a precise location",
      "Repeatable, so that change becomes comparable",
    ],
    argusCta: "Meet ARGUS",
    argusImageAlt: "ARGUS standing on the leaf litter of a forest floor, green trees behind it",
    openTitle: "Deliberately open",
    openBody:
      "ARGUS is one way of collecting data — not the only one. Analysis is kept separate from collection, so further sources and methods can be added when a question calls for it.",
  },

  roadmap: {
    eyebrow: "Roadmap",
    title: "Where we are heading.",
    lead: "Our development runs in successive stages. The following comes from our internal planning; where a period is still open, it is deliberately left vague.",
    status: { done: "Complete", current: "Current", planned: "Planned" },
    award: "Finalist · Samsung Solve for Tomorrow 2026",
    milestones: {
      "argus-i": {
        period: "",
        title: "ARGUS I",
        body: "The first working prototype. With it we tested the fundamentals of driving, sensing and data capture.",
      },
      "argus-ii": {
        period: "",
        title: "ARGUS II",
        body: "The second development stage is more modular, with reworked mechanics, power supply, sensors and compute.",
      },
      feldtests: {
        period: "Remainder of 2026",
        title: "Technical field tests",
        body: "Vehicle, sensors, data pipeline and procedure are tested in a real stand.",
      },
      pilot: {
        period: "2027 season",
        title: "Supported pilot operation",
        body: "Covering sites, providing results in ATHENE and establishing the value in real deployment.",
      },
      angebot: {
        period: "From 2027/2028",
        title: "Standardised offering",
        body: "A repeatable monitoring offering with regular surveys, derived from demonstrated demand.",
      },
    },
  },

  team: {
    eyebrow: "Who we are",
    title: "Meet our Team",
    lead: "We are three work-study business informatics students from Stuttgart. The forest brought us together — each of us has a slightly different personal connection to it. Our concern has since grown wider: using technology and good data to help nature survive in the long term.",
    groupPhotoAlt:
      "Simon, Marc and Selina in the studio, all wearing dark polo shirts with the Artemis logo",
    profileCta: "View profile",
    backToTeam: "Back to the team",
    roleLabel: "Role",
    members: {
      simon: {
        name: "Simon Pulvermüller",
        role: "Technical Lead",
        short: "Responsible for the technical architecture and development planning.",
        body: "Simon is responsible for the technical architecture and development planning at Artemis Civil Systems. His focus is vehicle and edge systems: mechanics, electronics, embedded software and the data processing that happens on the device itself.",
        personal: "",
        photoAlt: "Portrait of Simon Pulvermüller",
      },
      marc: {
        name: "Marc Abdel Rahman",
        role: "Operations & Finance",
        short: "Looks after deployment planning, processes, funding and growth.",
        body: "Marc is responsible for deployment planning, processes, funding and growth. His focus is the platform and customer product: sites, missions, central data, maps and analysis.",
        personal: "",
        photoAlt: "Portrait of Marc Abdel Rahman",
      },
      selina: {
        name: "Selina Schüßler",
        role: "Public, Customer & Internal Relations",
        short: "Responsible for positioning, customer relationships and communication.",
        body: "Selina is responsible for positioning, customer relationships, communication and internal coordination. She makes sure that what is built technically stays understandable outside the team.",
        personal: "",
        photoAlt: "Portrait of Selina Schüßler",
      },
    },
  },

  news: {
    eyebrow: "Latest",
    title: "News",
    lead: "Developments, milestones and glimpses of our work.",
    readMore: "Read more",
    published: "Published on",
    empty: "No posts are published at the moment.",
    backToNews: "Back to all news",
    latestTitle: "Latest news",
    latestCta: "See all news",
    followTitle: "Follow Artemis Civil Systems",
    followLead:
      "Ongoing glimpses of development, field work and the team are on our channels.",
    socialsMissing: "Our social channels will appear here once they are linked.",
  },

  contact: {
    eyebrow: "Contact",
    title: "Get in touch.",
    lead: "Questions about our technology, our data, or working together? We are glad to hear from you.",
    emailLabel: "Email",
    location: "Stuttgart, Germany",
  },

  footer: {
    tagline: "Technology for monitoring forests and natural areas.",
    columnsTitle: { site: "Site", project: "Project", legal: "Legal" },
    imprint: "Legal notice",
    rights: "All rights reserved.",
    followUs: "Follow",
  },

  argus: {
    back: "Back to home",
    eyebrow: "Data collection",
    title: "ARGUS",
    expansion: "Autonomous Reconnaissance Ground Utilization System",
    lead: "ARGUS is our currently deployed data collection platform: a ground vehicle that travels approved routes, recording georeferenced image data along with climate, air, light and audio readings directly on the area.",
    contextTitle: "A tool, not the purpose",
    contextBody:
      "ARGUS is one instrument within the wider Artemis ecosystem. The core of our work is the data itself: recording it, analysing it, making it comparable. ARGUS is how that data arises today — analysis is deliberately kept separate, so further collection methods can be added.",
    heroImageAlt: "ARGUS seen head-on along a narrow forest track, surrounded by dense green",
    flowTitle: "From a run to an insight",
    flow: [
      { step: "01", title: "Planning", body: "Area, approved routes, the question to answer and the time frame are agreed together." },
      { step: "02", title: "Survey run", body: "ARGUS covers the agreed routes. Safety, permits and readiness are checked beforehand." },
      { step: "03", title: "Analysis", body: "ATHENE places the data spatially, documents origin and confidence, and prepares it so it can be understood." },
      { step: "04", title: "Delivery", body: "Results are provided as maps and time comparisons — with the raw data on request." },
    ],
    architectureTitle: "How it is built",
    architectureLead:
      "ARGUS is not a single, fixed robot but a modular kit. The mission decides which hardware is actually fitted — terrain, measurement goal and duration. The system is made up of three main assemblies.",
    architecture: [
      {
        no: "01",
        name: "Head Node",
        tagline: "Perception, data and compute",
        body: "The head node interprets the surroundings, runs mission logic and analysis models, stores the measurement data and integrates the scientific sensors.",
        features: [
          "Camera modules for navigation and vegetation imagery",
          "Localisation via GNSS, IMU and odometry",
          "Onboard storage for image, audio and sensor data",
          "Compute for pre-processing and analysis on the vehicle itself",
        ],
      },
      {
        no: "02",
        name: "Vehicle Control Node",
        tagline: "Real-time control, telemetry and safety",
        body: "The VCN is the deterministic link between head node and vehicle. It translates abstract driving commands into concrete actuator commands and deliberately keeps safety functions outside the analysis software.",
        features: [
          "Real-time control of motors and actuators",
          "Telemetry for power, temperature and system state",
          "Power supply and regulated voltage rails",
          "Watchdog, emergency stop and defined safe states",
        ],
      },
      {
        no: "03",
        name: "Mobility Platform",
        tagline: "The physical platform",
        body: "The mobility platform carries ARGUS along the route. It covers drivetrain, structure, power supply, suspension and odometry, and can be built as a wheeled, tracked or legged system depending on the deployment.",
        features: [
          "All-terrain running gear with suspension",
          "Main power supply including battery management",
          "Wheel encoders and motion sensing",
          "Standardised mounting for head node and payloads",
        ],
      },
    ],
    sensorTitle: "What ARGUS measures",
    sensorLead:
      "The atmospheric sensor payload captures conditions beneath the canopy. Further scientific modules can be added through a standardised interface.",
    sensors: [
      { label: "Microclimate", value: "Air temperature · humidity · pressure" },
      { label: "Air quality", value: "VOC index · gas resistance · CO₂ · particulates" },
      { label: "Light", value: "Brightness in lux" },
      { label: "Imagery", value: "Georeferenced RGB captures of the stand" },
      { label: "Audio", value: "Acoustics beneath the canopy" },
      { label: "Position", value: "GNSS, IMU and vehicle odometry" },
    ],
    statusTitle: "Development status",
    statusLead: "ARGUS is being built in successive development stages.",
    status: [
      { label: "ARGUS I", state: "Complete", body: "The first working prototype. With it we tested the fundamentals of driving, sensing and data capture." },
      { label: "ARGUS II", state: "Current", body: "The second stage is more modular, with reworked mechanics, power supply, sensors and compute." },
      { label: "Field tests", state: "Next", body: "Reliability and real deployment are being tested: vehicle, sensors, data pipeline and procedure." },
    ],
    ctaTitle: "Questions about the system?",
    ctaBody: "If you are curious about how we record and analyse data, do get in touch.",
    ctaButton: "Contact us",
  },

  impressum: {
    title: "Legal notice",
    sections: {
      provider: "Information pursuant to § 5 DDG",
      providerBody: "The postal address and remaining mandatory details will be added before publication.",
      contact: "Contact",
      responsible: "Responsible for content",
      responsibleBody: "The person responsible under § 18 (2) MStV will be named should journalistic or editorial content be offered.",
      trademark: "Trademark notice",
      liability: "Liability for content",
      liabilityBody: "As a service provider we are responsible for our own content on these pages under general law. We are not obliged to monitor transmitted or stored third-party information beyond what the law requires. Where we become aware of a specific infringement, we remove the content concerned without delay.",
      links: "Liability for links",
      linksBody: "This website may contain links to external third-party websites over whose content we have no influence. The respective provider or operator of the linked pages is responsible for that content. Where we become aware of infringements, we remove the links concerned without delay.",
      copyright: "Copyright",
      copyrightBody: "The content, texts, images, graphics and other works created on this website are subject to German copyright law. Reproduction, adaptation, distribution or any other use beyond the limits of copyright requires the consent of the respective rights holders.",
      dispute: "Consumer dispute resolution",
      disputeBody: "We are neither obliged nor willing to take part in dispute resolution proceedings before a consumer arbitration body unless legally required to do so.",
    },
  },
};

export const dictionaries: Record<Language, Dictionary> = { de, en };

export function getDictionary(language: Language): Dictionary {
  return dictionaries[language] ?? dictionaries[DEFAULT_LANGUAGE];
}
