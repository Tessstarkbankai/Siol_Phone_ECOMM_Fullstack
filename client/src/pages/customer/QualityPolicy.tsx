import { LegalPageLayout, LegalSectionBlock } from "../../components/legal/LegalPageLayout";

const SECTIONS = [
  { id: "our-promise", title: "Our promise" },
  { id: "our-commitments", title: "Our commitments" },
  { id: "our-objectives", title: "Our objectives" },
];

const COMMITMENTS = [
  {
    title: "Customer first.",
    text: "We listen to our customers and keep their needs at the centre of every decision, from product design to after-sales service.",
  },
  {
    title: "Reliable, long-lasting products.",
    text: "We test our products thoroughly so they perform as promised on day one and keep performing for years.",
  },
  {
    title: "Honest communication.",
    text: "We give clear and accurate information on features, pricing and warranty, with no hidden terms.",
  },
  {
    title: "Responsive service.",
    text: "We make support easy to reach and resolve complaints quickly and fairly, keeping customers informed at every step.",
  },
  {
    title: "Continued care after purchase.",
    text: "We support our products with timely software updates, genuine spare parts and trained service partners.",
  },
  {
    title: "Continuous improvement.",
    text: "We learn from customer feedback and field data to keep improving our products, processes and service.",
  },
  {
    title: "Safety and compliance.",
    text: "We meet all applicable quality, safety and regulatory standards.",
  },
  {
    title: "Responsibility.",
    text: "We protect our customers' data and work to reduce the environmental impact of our products.",
  },
  {
    title: "People who own quality.",
    text: "We train and empower every member of the SIOL team to take ownership of quality in their work.",
  },
];

const OBJECTIVES = [
  "Keep improving customer satisfaction, measured through regular feedback.",
  "Reduce product defects in the field year on year.",
  "Resolve service requests within committed timelines.",
  "Deliver products to customers and partners on time.",
];

export function QualityPolicyPage() {
  return (
    <LegalPageLayout
      title="Quality Policy"
      eyebrow="Quality & Trust"
      subtitle="Reliable products, honest communication and service that treats every customer with care and respect."
      lastUpdated="December 6, 2026"
      sections={SECTIONS}
    >
      <LegalSectionBlock
        id="our-promise"
        title="Our promise"
        summary="We at SIOL are committed to earning and keeping the trust of every customer."
        isFirst={true}
      >
        <p>
          We design and deliver mobile technology products that are reliable, built to last and backed by service that
          treats every customer with care and respect, so that everyone who chooses SIOL is glad they did.
        </p>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="our-commitments"
        title="Our commitments"
        summary="These principles guide how we design, build and support every SIOL product."
      >
        <ul className="space-y-4 list-disc pl-5 marker:text-[#0071e3]">
          {COMMITMENTS.map((item) => (
            <li key={item.title}>
              <span className="font-semibold text-[#1d1d1f]">{item.title}</span> {item.text}
            </li>
          ))}
        </ul>
      </LegalSectionBlock>

      <LegalSectionBlock
        id="our-objectives"
        title="Our objectives"
        summary="We measure our progress against clear, customer-focused goals."
      >
        <ul className="space-y-3 list-disc pl-5 marker:text-[#0071e3]">
          {OBJECTIVES.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </LegalSectionBlock>
    </LegalPageLayout>
  );
}

export default QualityPolicyPage;
