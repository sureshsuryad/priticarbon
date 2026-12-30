// Starter Knowledge Centre articles. They are seeded as DRAFTS: a qualified
// person must review them (and set "Last reviewed") before they are published.
import { SOURCES } from "./sources";

type Seed = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  isRegulatory: boolean;
  sources: { title: string; url: string }[];
  body: string;
};

export const SEED_ARTICLES: Seed[] = [
  {
    slug: "what-is-a-carbon-credit",
    title: "What is a carbon credit?",
    summary: "A plain-language introduction to carbon credits: what one represents, who issues it, and why its status matters.",
    category: "Explainer",
    isRegulatory: false,
    sources: [SOURCES.verraVv, SOURCES.beeIcm],
    body: `A **carbon credit** is a tradable certificate that represents a reduction or removal of greenhouse-gas emissions, usually one tonne of carbon dioxide equivalent (tCO₂e).

## Where credits come from

Credits are issued by a **carbon programme** (also called a standard or crediting programme) to a project that has:

1. followed an approved methodology for measuring its impact,
2. been validated and registered by the programme, and
3. had its actual results independently verified.

Only after these steps does the programme **issue** credits into a registry account.

## What happens to a credit

A credit can be **transferred** between registry accounts and, finally, **retired**. Retirement permanently takes the credit out of circulation so that the reduction can be claimed by a specific organisation. A retired credit cannot be sold again.

## Why the status matters

An estimate of future reductions is not a credit. Neither is a project that has been registered but not yet verified. When you see a credit quantity, always ask: *has it been issued, and can I see it in the registry?*

## Credits in compliance and voluntary markets

Some credits are used to meet legal obligations in **compliance markets**; others are bought voluntarily. The rules about which credits count differ between the two. Our article on compliance versus voluntary markets explains how.`,
  },
  {
    slug: "how-indias-carbon-credit-trading-scheme-works",
    title: "How does India's Carbon Credit Trading Scheme work?",
    summary: "An overview of the compliance and offset mechanisms of India's Carbon Credit Trading Scheme, and how Carbon Credit Certificates are traded.",
    category: "Indian market",
    isRegulatory: true,
    sources: [SOURCES.beeIcm, SOURCES.beeOffset, SOURCES.cerc, SOURCES.pib],
    body: `> **Draft for review.** Check every statement below against the latest official sources before publishing.

India's Carbon Credit Trading Scheme (CCTS) is the framework for the Indian Carbon Market. The Bureau of Energy Efficiency (BEE) plays a central administrative role. The scheme has two distinct parts.

## 1. The compliance mechanism

Notified **obligated entities** in covered sectors receive greenhouse-gas emission intensity targets. Entities that perform better than their targets may be issued Carbon Credit Certificates (CCCs); entities that do not meet their targets may need to surrender certificates.

## 2. The offset mechanism

BEE describes the offset mechanism as allowing eligible **non-obligated entities** to register projects for the potential issuance of Carbon Credit Certificates. Projects must use an approved methodology and follow the detailed procedure for registration, monitoring, reporting, verification and issuance.

Registration is not automatic: eligibility depends on the project activity, the approved methodologies, and the procedural requirements in force.

## Trading certificates

The Central Electricity Regulatory Commission (CERC) has notified regulations for the purchase and sale of CCCs. They provide a framework for transactions through power exchanges or another mode permitted by CERC, and identify Grid Controller of India as the registry.

## What to do next

- **Companies:** check whether your sector and facilities are notified under the compliance mechanism.
- **Project owners:** check whether your activity matches an approved offset methodology before investing in documentation.

See the official sources linked on this page for the current position.`,
  },
  {
    slug: "compliance-vs-voluntary-carbon-markets",
    title: "Compliance versus voluntary carbon markets",
    summary: "How compliance markets created by regulation differ from voluntary markets driven by organisations' own commitments.",
    category: "Explainer",
    isRegulatory: true,
    sources: [SOURCES.beeIcm, SOURCES.verraVv],
    body: `Carbon markets fall into two broad groups. The difference matters because the rules about which credits count are different.

## Compliance markets

Compliance markets are **created by law or regulation**. Covered entities must meet an emissions cap or intensity target. The regulator decides which instruments can be used and how they are traded. India's Carbon Credit Trading Scheme includes a compliance mechanism of this kind.

## Voluntary markets

In voluntary markets, organisations **choose** to buy and retire credits, for example to support a climate commitment. Independent standards set the rules for projects and credits, and buyers decide which standards they trust.

## Key differences

- **Why organisations buy:** a legal obligation in compliance markets, their own goals in voluntary ones.
- **Who sets the rules:** the regulator in compliance markets, independent standards and buyers in voluntary ones.
- **Which credits count:** regulation decides in compliance markets. In voluntary markets it depends on the standard and the buyer's policy.

## Overlap

Some projects can participate in more than one market, but not automatically. Rules on eligibility, double counting and any required government authorisation need to be checked case by case.`,
  },
  {
    slug: "how-carbon-projects-are-developed",
    title: "How carbon projects are developed",
    summary: "The stages a project goes through, from a first feasibility check to issued and retired credits.",
    category: "Project development",
    isRegulatory: false,
    sources: [SOURCES.verraVv, SOURCES.beeOffset],
    body: `Developing a carbon project is a multi-stage process. Each stage has a different meaning, and a project should never be described as having reached a stage it has not.

## 1. Feasibility

Is there an approved methodology for the activity? Is it likely to be additional, or would it happen anyway without carbon finance? What reductions might it achieve, and is it worth the cost of development?

## 2. Design and documentation

The developer prepares a project design document describing the baseline, the calculation approach and a monitoring plan, with supporting evidence such as land rights and maps.

## 3. Validation

An independent validation/verification body checks the design against the programme rules.

## 4. Registration

The programme reviews the validated project and decides whether to register it.

## 5. Monitoring and verification

The project collects data during a monitoring period. An independent body then verifies the reductions or removals actually achieved.

## 6. Issuance

The programme issues credits for the verified quantity.

## 7. Transfer and retirement

Credits can be sold (transferred) and eventually retired by or on behalf of the buyer.

Timelines vary widely by programme and project type. A preliminary feasibility review is the right first step.`,
  },
  {
    slug: "scope-1-2-3-emissions",
    title: "What are Scope 1, Scope 2 and Scope 3 emissions?",
    summary: "The three scopes used to categorise an organisation's greenhouse-gas emissions, with examples.",
    category: "Corporate",
    isRegulatory: false,
    sources: [],
    body: `Organisations commonly group their greenhouse-gas emissions into three **scopes**, following widely used corporate accounting approaches.

## Scope 1: direct emissions

Emissions from sources the organisation owns or controls. Examples: fuel burned in boilers and generators, company-owned vehicles, and emissions from industrial processes.

## Scope 2: purchased energy

Indirect emissions from the generation of electricity, steam, heating or cooling that the organisation buys and uses.

## Scope 3: value-chain emissions

All other indirect emissions in the value chain, both upstream and downstream. Examples: purchased goods and services, transport by suppliers, business travel, employee commuting, and the use and disposal of sold products.

## Why it matters

For many organisations, Scope 3 is the largest share and the hardest to measure. Customers and investors increasingly ask suppliers for emissions data, so a credible inventory is often the first step in any carbon strategy.`,
  },
  {
    slug: "carbon-credit-validation-and-verification",
    title: "What is carbon-credit validation and verification?",
    summary: "Validation checks a project's design; verification checks its results. Here is why both independent steps matter.",
    category: "Explainer",
    isRegulatory: false,
    sources: [SOURCES.verraVv],
    body: `Independent assurance is what makes a carbon credit credible. Two separate checks are involved.

## Validation: is the design sound?

**Validation** is an independent assessment of a project's design *before* or as it begins: the baseline, the methodology applied, the additionality case and the monitoring plan. A validated project has a design that meets the programme's rules. It has not yet produced verified results.

## Verification: did it deliver?

**Verification** happens after a monitoring period. An independent body checks the monitoring data and confirms the quantity of reductions or removals actually achieved. Credits are issued only for verified quantities.

## Who does the checking?

Programmes accredit or approve independent bodies to carry out this work. Verra, for example, describes validation/verification bodies (VVBs) and treats validation and verification as distinct activities.

## What this means

- A *validated* project has not necessarily produced any credits.
- *Verified* reductions are not credits until the programme *issues* them.`,
  },
  {
    slug: "how-companies-evaluate-carbon-credits",
    title: "How do companies evaluate carbon credits?",
    summary: "The main questions buyers ask about quality, from registry records to additionality and permanence.",
    category: "Buyers",
    isRegulatory: false,
    sources: [SOURCES.verraVv],
    body: `Not all carbon credits are equal. Buyers typically look at the following before purchasing.

## Basic checks

- **Registry record:** Can the credits be found in the programme's public registry, with a serial number range?
- **Status:** Have they been issued, and are they still available (not retired)?
- **Programme:** Which standard issued them, and is it acceptable for your intended use?

## Quality questions

- **Additionality:** Would the activity have happened anyway?
- **Baseline:** Is the reference scenario conservative?
- **Permanence:** For removals such as forestry, how is the risk of reversal managed?
- **Leakage:** Do emissions simply move elsewhere?
- **Safeguards and co-benefits:** Effects on local communities and ecosystems.

## Fit with your claims

Consider what you intend to say about the credits, and whether your chosen credits support that claim under applicable guidance and advertising rules.

## Retirement

Make sure credits are retired in the registry, with your organisation named as beneficiary where possible, and keep the retirement record.`,
  },
  {
    slug: "what-information-should-a-project-developer-prepare",
    title: "What information should a project developer prepare?",
    summary: "A practical checklist of documents and data that help a feasibility review move quickly.",
    category: "Project development",
    isRegulatory: false,
    sources: [SOURCES.beeOffset],
    body: `You don't need everything on this list to start a conversation. But the more you have, the more useful a first assessment can be.

## About the project

- A short description of the activity and what it replaces
- Location, boundaries and maps (KML or shapefiles if available)
- Start date and current implementation status
- Expected size: hectares, capacity, number of units or households

## Rights and ownership

- Evidence of land or facility ownership, lease or usage rights
- Agreements with communities, farmers or partners, where relevant

## Data

- Existing monitoring records: meter readings, fuel logs, survey data, imagery
- Historical data for the period before the project started, for the baseline

## Previous registrations and incentives

- Any registration with a carbon programme
- Any other environmental incentive or certificate scheme that applies to the same activity

## Contacts

- The legal owner of the project, and who has authority to sign agreements

Submitting information to Priti Carbon is not a confirmation of eligibility, registration or future credit issuance.`,
  },
];
