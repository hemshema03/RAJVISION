import Icon from "@/components/Icons";

const services = [
  {
    icon: "router" as const,
    title: "Fibre Internet",
    copy: "Browse Readylink plans for video calls, online classes and streaming.",
    action: "Compare plans",
    href: "#plans",
  },
  {
    icon: "tv" as const,
    title: "Digital Cable TV",
    copy: "Call us to ask which channels and cable packages are available at your address.",
    action: "Ask about cable TV",
    href: "#contact",
  },
  {
    icon: "bundle" as const,
    title: "Internet + Cable TV",
    copy: "Arrange both services through one local team. Ask for a quote for your home.",
    action: "Talk to our team",
    href: "#contact",
  },
];

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <p className="section-kicker">Services for your home</p>
        <h2 className="section-heading">A little more connected, every day</h2>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-item" key={service.title}>
              <span className="service-icon">
                <Icon name={service.icon} size={25} />
              </span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <a href={service.href}>
                  {service.action} <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
