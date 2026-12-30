const questions = [
  {
    question: "How do I check availability?",
    answer:
      "Call us with your street and area. Availability depends on your address.",
  },
  {
    question: "What does the listed price cover?",
    answer:
      "It is a 30-day prepaid rental. Taxes and a registration charge are extra. Ask for the total before booking.",
  },
  {
    question: "What does FUP mean?",
    answer:
      "FUP means fair usage policy. Your speed may decrease after the plan’s usage limit.",
  },
  {
    question: "Which plans include a telephone connection?",
    answer:
      "Choose Internet + Phone, All in One or an SME plan ending in T.",
  },
  {
    question: "Are OTT channels the same as my cable TV package?",
    answer:
      "Streaming benefits vary by internet plan. Contact us separately for local cable TV packages and rates.",
  },
  {
    question: "Can I ask about an annual plan?",
    answer: "Yes. Call for current annual options and pricing.",
  },
];

export default function Faq() {
  return (
    <section className="section faq-section" id="faqs">
      <div className="container faq-grid">
        <div>
          <p className="section-kicker">Good to know</p>
          <h2 className="section-heading">Frequently asked questions</h2>
          <p className="section-intro">
            Clear answers about local availability, plan benefits and charges.
          </p>
        </div>
        <div className="faq-list">
          {questions.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p className="faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
