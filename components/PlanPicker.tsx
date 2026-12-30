"use client";

import { useEffect, useRef, useState } from "react";
import Enquiry from "@/components/Enquiry";
import { readylinkCatalog } from "@/data/readylink-plans";
import type { Plan, PlanCategory } from "@/data/readylink-plans";

const categoryDescriptions: Record<PlanCategory, string> = {
  internet: "Internet only for home use.",
  phone: "Internet plans with a telephone connection.",
  entertainment: "Internet with selected OTT apps and 300+ live TV channels.",
  all_in_one:
    "Internet, a telephone connection, selected OTT apps and 300+ live TV channels.",
  sme: "Business plans with individual monthly data allowances.",
};

function rentalLabel(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function dataLabel(plan: Plan) {
  return plan.dataGB === null
    ? "Unlimited (fair usage applies)"
    : `${plan.dataGB.toLocaleString("en-IN")} GB / 30 days`;
}

function includedBenefits(plan: Plan) {
  const benefits = [dataLabel(plan)];
  if (plan.telephoneIncluded) benefits.push("Telephone connection");
  if (plan.ottIncluded) {
    benefits.push(
      `Selected OTT apps: ${plan.ottExamples.join(", ")}`,
      `${plan.liveChannels} live TV channels`,
    );
  }
  return benefits;
}

function PlanCard({
  plan,
  onEnquire,
}: {
  plan: Plan;
  onEnquire: (plan: Plan, trigger: HTMLButtonElement) => void;
}) {
  return (
    <article className="plan-card">
      <h3>{plan.name}</h3>
      <p className="plan-speed">
        {plan.downloadMbps} <span>Mbps download</span>
      </p>
      <p className="plan-rental">
        {rentalLabel(plan.rentalINR)} <span>/ {plan.validityDays} days</span>
      </p>
      <ul className="plan-benefits">
        {includedBenefits(plan).map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
      <button
        className="button button-dark"
        type="button"
        onClick={(event) => onEnquire(plan, event.currentTarget)}
      >
        Enquire
      </button>
    </article>
  );
}

function ComparisonTable({
  plans,
  onEnquire,
}: {
  plans: readonly Plan[];
  onEnquire: (plan: Plan, trigger: HTMLButtonElement) => void;
}) {
  return (
    <div
      className="comparison-table"
      role="table"
      aria-label="Internet plan comparison"
    >
      <div className="comparison-row comparison-head" role="row">
        <span role="columnheader">Plan</span>
        <span role="columnheader">Download</span>
        <span role="columnheader">Data</span>
        <span role="columnheader">Included benefits</span>
        <span role="columnheader">Rental</span>
        <span role="columnheader">Enquiry</span>
      </div>
      {plans.map((plan) => (
        <div className="comparison-row" role="row" key={plan.id}>
          <span className="comparison-cell" data-label="Plan" role="cell">
            <strong>{plan.name}</strong>
          </span>
          <span className="comparison-cell" data-label="Download" role="cell">
            {plan.downloadMbps} Mbps
          </span>
          <span className="comparison-cell" data-label="Data" role="cell">
            {dataLabel(plan)}
          </span>
          <span
            className="comparison-cell"
            data-label="Included benefits"
            role="cell"
          >
            {includedBenefits(plan)
              .filter((benefit) => benefit !== dataLabel(plan))
              .join(" · ") || "Internet only"}
          </span>
          <span
            className="comparison-cell comparison-rental"
            data-label="Rental"
            role="cell"
          >
            {rentalLabel(plan.rentalINR)}
            <small>/{plan.validityDays} days</small>
          </span>
          <span
            className="comparison-cell comparison-action"
            data-label="Enquiry"
            role="cell"
          >
            <button
              className="button button-dark"
              type="button"
              onClick={(event) => onEnquire(plan, event.currentTarget)}
            >
              Enquire
            </button>
          </span>
        </div>
      ))}
    </div>
  );
}

export default function PlanPicker() {
  const [activeCategory, setActiveCategory] =
    useState<PlanCategory>("internet");
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const enquiryRef = useRef<HTMLElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement>(null);

  const categoryPlans = readylinkCatalog.plans.filter(
    (plan) => plan.category === activeCategory,
  );
  const selectedPlan =
    readylinkCatalog.plans.find((plan) => plan.id === selectedPlanId) ?? null;
  const homePlans = readylinkCatalog.plans.filter(
    (plan) => plan.category === "internet",
  );
  const startingRental = Math.min(...homePlans.map((plan) => plan.rentalINR));

  useEffect(() => {
    if (enquiryOpen && selectedPlan) enquiryRef.current?.focus();
  }, [enquiryOpen, selectedPlan]);

  function selectPlan(plan: Plan, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setSelectedPlanId(plan.id);
    setEnquiryOpen(true);
  }

  function closeEnquiry() {
    setEnquiryOpen(false);
    lastTriggerRef.current?.focus();
  }

  return (
    <section className="section plans-section" id="plans">
      <div className="container">
        <div className="plans-heading-row">
          <div>
            <p className="section-kicker">Readylink Internet Services Limited</p>
            <h2 className="section-heading">Compare Readylink internet plans</h2>
            <p className="section-intro">
              Home internet starts at {rentalLabel(startingRental)} for 30 days.
              Choose a category to compare speeds and benefits.
            </p>
          </div>
          <div className="starting-price" aria-label="Starting home plan rental">
            <small>From</small>
            <strong>{rentalLabel(startingRental)}</strong>
            <small>per 30 days</small>
          </div>
        </div>

        <p className="fee-note">
          Taxes extra <span aria-hidden="true">·</span> Registration charge
          applies
        </p>

        <div className="category-controls" aria-label="Plan categories">
          {readylinkCatalog.categories.map((category) => (
            <button
              type="button"
              key={category.id}
              aria-pressed={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
        <label className="visually-hidden" htmlFor="plan-category">
          Choose a plan category
        </label>
        <select
          className="category-select"
          id="plan-category"
          value={activeCategory}
          onChange={(event) =>
            setActiveCategory(event.currentTarget.value as PlanCategory)
          }
        >
          {readylinkCatalog.categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>

        <p className="category-description" aria-live="polite">
          {categoryDescriptions[activeCategory]} {categoryPlans.length} plans.
        </p>

        {selectedPlan &&
          (enquiryOpen ? (
            <aside
              className="enquiry-panel"
              aria-live="polite"
              aria-label={`Enquiry details for ${selectedPlan.name}`}
              ref={enquiryRef}
              tabIndex={-1}
            >
              <Enquiry plan={selectedPlan} onClose={closeEnquiry} />
            </aside>
          ) : (
            <button
              className="reopen-enquiry"
              type="button"
              onClick={() => setEnquiryOpen(true)}
            >
              Show enquiry details for {selectedPlan.name}
            </button>
          ))}

        {activeCategory === "internet" ? (
          <div className="plan-cards">
            {categoryPlans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                onEnquire={selectPlan}
              />
            ))}
          </div>
        ) : (
          <ComparisonTable plans={categoryPlans} onEnquire={selectPlan} />
        )}

        {activeCategory === "sme" && (
          <p className="sme-note">
            Dedicated leased lines require a separate feasibility check and
            quotation. Ask the local team.
          </p>
        )}

        <div className="plan-terms">
          <div>
            <p>
              Rentals cover 30 days and are prepaid. Taxes are extra and a
              registration charge applies. Annual options are available on
              request. Availability depends on your address. Confirm the final
              cost with the local team before booking.
            </p>
            <p>
              Download speeds are specified to Readylink&apos;s network node.
              Fair usage applies. Please confirm the speed after the usage
              limit for your plan. Streaming benefits vary by plan and are
              separate from a local cable TV subscription.
            </p>
            <p className="source-date">
              Static tariff snapshot checked {readylinkCatalog.checkedOn}.{" "}
              <a
                className="text-link"
                href={readylinkCatalog.tariffUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Check Readylink&apos;s latest published tariffs (external) ↗
              </a>{" "}
              ·{" "}
              <a
                className="text-link"
                href={readylinkCatalog.termsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Provider terms (external) ↗
              </a>
            </p>
          </div>
          <p className="sme-note">
            Speeds after fair usage can vary by plan. Business plans have their
            own listed data allowances; SME data is not unlimited. Telephone
            connection is included on plans ending in T and All in One plans.
          </p>
        </div>
      </div>
    </section>
  );
}
