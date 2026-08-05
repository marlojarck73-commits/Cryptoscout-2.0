import type { Metadata } from "next";
import AccessClient from "@/components/AccessClient";
import { SectionHeading, Panel } from "@/components/ui";

export const metadata: Metadata = {
  title: "Zugang & Stufen",
  description:
    "Das Freemium-Modell von ASCENDANCY: Spielwissen bleibt dauerhaft kostenlos, bezahlt wird nur für Speicher, Analyse und Gildenwerkzeuge.",
};

const FAQ = [
  {
    q: "Was genau ist kostenlos — und für immer?",
    a: "Die komplette Empire Forge inklusive Regelwerk und Validierung, der gesamte Meta-Codex mit allen Begründungen, alle Live-Daten und News, sowie Lesen und Schreiben im Holo-Net. Es gibt keine Wissens-Paywall: nichts, was dir hilft, besser zu spielen, liegt hinter der Kasse.",
  },
  {
    q: "Wofür zahle ich dann?",
    a: "Für Dinge, die tatsächlich Serverkosten oder Betreuungsaufwand verursachen: unbegrenzter Build-Speicher, der Vergleichsmodus, Patch-Alarme per Mail, private Gildenräume und Turnierwerkzeuge.",
  },
  {
    q: "Was passiert mit meinen Builds, wenn ich kündige?",
    a: "Sie bleiben erhalten und bleiben lesbar. Du kannst über das Limit hinaus keine neuen mehr anlegen, verlierst aber nichts Bestehendes. Exportieren und Teilen per Link funktioniert auf jeder Stufe unbegrenzt.",
  },
  {
    q: "Gibt es Werbung?",
    a: "Auf der freien Stufe höchstens dezente Eigenwerbung für die bezahlten Stufen. Keine Drittanbieter-Werbenetzwerke, kein Tracking über die Seite hinaus.",
  },
  {
    q: "Ist das offiziell von Paradox?",
    a: "Nein. ASCENDANCY ist ein von Fans gebautes, inoffizielles Projekt ohne Verbindung zu Paradox Interactive oder Valve. Live-Zahlen kommen aus der öffentlichen Steam-Web-API, die Tierlisten sind community-kuratiert.",
  },
  {
    q: "Kann ich das ausprobieren, ohne zu bezahlen?",
    a: "Ja — und ohne Konto. Auf dieser Seite kannst du jede Stufe im Demo-Modus aktivieren und direkt sehen, was sie freischaltet. Alles läuft lokal in deinem Browser.",
  },
];

export default function AccessPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8">
      <SectionHeading
        align="center"
        kicker="Zugangsstufen"
        title="Freemium ohne Wissens-Paywall"
        lead="Eine Regel bestimmt dieses Modell: Alles, was dich besser spielen lässt, ist kostenlos. Bezahlt wird für Speicher, Analyse und Werkzeuge für Gilden."
      />

      <AccessClient />

      {/* ------------------------------------------------------------ vergleich */}
      <section className="mt-28">
        <SectionHeading
          kicker="Ehrlicher Vergleich"
          title="Was die freie Stufe absichtlich kann"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Kein Limit auf Wissen",
              body: "Jede Tierliste, jede Begründung, jedes Regeldetail ist auf der freien Stufe vollständig sichtbar. Kein Teaser, kein Blur, kein „Weiterlesen ab 4,90 €“.",
            },
            {
              title: "Kein Limit auf Teilen",
              body: "Builds werden zu Links. Diese Links funktionieren für jeden, überall, ohne Konto und ohne Zählwerk. Auch auf der freien Stufe, auch unbegrenzt.",
            },
            {
              title: "Kein Limit auf Mitreden",
              body: "Schreiben im Holo-Net ist kostenlos. Bezahlte Stufen bekommen ein Abzeichen — aber keine bevorzugte Sichtbarkeit und keine lautere Stimme.",
            },
          ].map((entry) => (
            <Panel key={entry.title} ticks className="p-7">
              <h3 className="font-display text-base font-bold text-ion">{entry.title}</h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-ghost">{entry.body}</p>
            </Panel>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ faq */}
      <section className="mt-28">
        <SectionHeading kicker="Häufige Fragen" title="Bevor du irgendwas anklickst" />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {FAQ.map((entry) => (
            <Panel key={entry.q} className="p-6">
              <h3 className="font-display text-base font-bold leading-snug text-white">{entry.q}</h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-ghost">{entry.a}</p>
            </Panel>
          ))}
        </div>
      </section>
    </div>
  );
}
