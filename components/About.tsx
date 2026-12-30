import Image from "next/image";

const reasons = [
  "Direct local contact",
  "Help comparing internet plans",
  "Cable package enquiries",
  "Connection assistance",
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-photo-wrap">
          <Image
            className="about-photo"
            src="/images/about-home.jpg"
            alt="People working together at a laptop"
            width={1200}
            height={800}
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </div>
        <div className="about-copy">
          <p className="section-kicker">Local service, personal help</p>
          <h2 className="section-heading">
            Your local team in Vellamadai, Coimbatore
          </h2>
          <p>
            Raj Vision is based in Vellamadai, Coimbatore. We help households
            choose cable TV packages and arrange Readylink fibre internet
            connections.
          </p>
          <h3>Why choose us?</h3>
          <ul className="why-choose">
            {reasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
