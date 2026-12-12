import Link from "next/link";
import NarratedTour from "./NarratedTour";

const rooms = [
  {
    href: "/bible",
    narrate: "bible",
    className: "concept canon",
    wide: true,
    kicker: "00 / Canon",
    title: "Origins Bible",
    body: "Creed, origin night, trinity, sky overlay, Workbench method, the master screenplay, GPT Image 2.5 prompts, merch, and the product map — with the Notion and Drive archive linked, and an honest note on ChatGPT and Claude.",
    cta: "Open the house →",
  },
  {
    href: "/thyself",
    narrate: "thyself",
    className: "concept thy",
    kicker: "01 / Emotional fitness",
    title: "Thyself",
    body: "Turn an unavailable domain and an abstract AI promise into a trusted, repeatable emotional-work practice.",
    cta: "Open concept + SWOT →",
  },
  {
    href: "/blueprint",
    narrate: "blueprint",
    className: "concept bp",
    kicker: "02 / Founder clarity",
    title: "Blueprint Chat",
    body: "Turn a 26-question voice intake into an instantly legible, outcome-first business blueprint experience.",
    cta: "Open concept + SWOT →",
  },
  {
    href: "/scan",
    narrate: "scan",
    className: "concept scan",
    kicker: "03 / Live instrument",
    title: "Blind Spot Scan",
    body: "Four questions. The engine reads how you answer, not just what you answer, and names the one thing you can't see. Every run adds to a living corpus.",
    cta: "Run the scan →",
  },
  {
    href: "/academy",
    narrate: "academy",
    className: "concept lab",
    kicker: "04 / Education",
    title: "LAB Academy",
    body: "Nine phases from unsure to execution — sharpen your vision, reverse-plan your mission, and ship with proof. [ sharpen my vision ]",
    cta: "Start the curriculum →",
  },
];

export default function Home() {
  return (
    <main id="main" className="hub">
      <header className="top">
        <b>EXSUVERA / CONCEPT LAB</b>
        <nav aria-label="On this page">
          <a href="#rooms">Rooms</a>
          <a href="#thesis">Thesis</a>
          <NarratedTour />
        </nav>
      </header>
      <section className="hubHero" data-narrate="hero">
        <p className="tag">Exsuvera presents · Lion Ass Bitch</p>
        <h1>
          Proof before
          <br />
          <em>polish.</em>
        </h1>
        <p className="lead">
          The insult became the universe. Use the Origins Bible for canon, then
          prove the tools: Thyself, Blueprint, the Scan, and LAB Academy.
        </p>
      </section>
      <ul className="conceptIndex" id="rooms" aria-label="Rooms in the house">
        {rooms.map((room) => (
          <li key={room.href} className={room.wide ? "wide" : undefined}>
            <Link href={room.href} className={room.className} data-narrate={room.narrate}>
              <span>{room.kicker}</span>
              <h2>{room.title}</h2>
              <p>{room.body}</p>
              <b>{room.cta}</b>
            </Link>
          </li>
        ))}
      </ul>
      <section className="thesis" id="thesis" data-narrate="thesis">
        <p className="tag">Portfolio thesis</p>
        <h2>
          Thyself builds the person.
          <br />
          Blueprint builds the plan.
          <br />
          The Bible keeps the names true.
        </h2>
        <p>
          The strongest portfolio play is a shared engine with separate category
          stories — and one canon so the insult cannot be renamed by accident.
        </p>
      </section>
    </main>
  );
}
