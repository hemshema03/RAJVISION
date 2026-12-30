import { business } from "@/data/business";
import type { Plan } from "@/data/readylink-plans";
import Icon from "@/components/Icons";

function rentalLabel(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function Enquiry({
  plan,
  onClose,
}: {
  plan: Plan;
  onClose: () => void;
}) {
  return (
    <>
      <div>
        <p className="section-kicker">Selected plan</p>
        <h3>
          {plan.name} · {plan.downloadMbps} Mbps · {rentalLabel(plan.rentalINR)}{" "}
          / {plan.validityDays} days
        </h3>
        <p>Call our local team to check availability and confirm plan details.</p>
        <p className="enquiry-fees">Taxes extra · Registration charge applies</p>
      </div>
      <div className="enquiry-actions" aria-label="Call Raj Vision">
        <a href={business.phones[0].href}>
          <Icon name="phone" size={16} /> {business.phones[0].label}
        </a>
        <button className="enquiry-close" type="button" onClick={onClose}>
          Close details
        </button>
      </div>
    </>
  );
}
