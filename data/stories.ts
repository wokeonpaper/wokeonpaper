export type StoryTable = {
  title: string
  columns: string[]
  rows: string[][]
  // Row indexes to emphasise, e.g. totals
  highlightRows?: number[]
  // Every column holds text, not numbers: left-align and split the width evenly
  textColumns?: boolean
  source?: string
}

export type StoryFigure = {
  src: string
  caption?: string
  // Alt text when it should differ from the caption, e.g. text inside the image
  alt?: string
  // Intrinsic size for cropped figures; defaults to a 1080x1350 slide
  width?: number
  height?: number
}

// Paragraphs, list items and table cells support **bold** text.
export type StorySection = {
  heading: string
  paragraphs: string[]
  list?: string[]
  table?: StoryTable
  quote?: string
  quoteAttribution?: string
  figure?: string
  figureCaption?: string
  figures?: StoryFigure[]
}

export type Story = {
  id: number
  slug: string
  title: string
  dek: string
  tag: string
  cover: string
  images?: string[]
  author: string
  authorHandle: string
  readTime: string
  publishedAt?: string // YYYY-MM-DD
  sections: StorySection[]
}

const allStories: Story[] = [
  {
    id: 1,
    slug: "who-decides-founder-salaries",
    title: "Who Decides the Salary of Founders and Co-Founders of Nonprofits in India?",
    dek: "A quick look at transparency and governance gaps in deciding the salary of nonprofit executives.",
    tag: "Governance & Accountability",
    cover: "/stories/story-1-cover.png",
    images: ["/stories/story-1-support.png"],
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "6 min read",
    publishedAt: "2025-12-10",
    sections: [
      {
        heading: "On Paper, the Board Decides",
        paragraphs: [
          `Under Indian trust and society law, the Board — or a compensation committee — is meant to set and approve the salary of founders and executive directors, based on role, responsibility and market benchmarks, and record the decision in the minutes of a board meeting.`,
          `The basic principle is simple: the person whose salary is being fixed should not be in the room fixing it.`,
        ],
      },
      {
        heading: "A Familiar Scene",
        paragraphs: [
          `Picture the kind of conversation that quietly shapes many Indian nonprofit boards. A founder invites a respected figure — say, a university vice-chancellor — to join the board, promising it will take no more than one meeting a quarter. The invitation is accepted, with one condition attached: that the university's students get internships at the founder's organisation.`,
          `It's a small exchange, but it reveals something important — neither party is fully independent of the other. Mutual interests like these can quietly influence decisions and compromise the objective, unbiased governance a board is supposed to provide.`,
        ],
      },
      {
        heading: "In Reality, Founders Often Decide Their Own Pay",
        paragraphs: [
          `Many Indian NGOs have boards packed with friends, seniors or funders who sign off on what the founder, the executive director, or the organisation's chartered accountant proposes.`,
          `That turns "board approval" into rubber-stamping, not an independent decision.`,
        ],
      },
      {
        heading: "Why It Keeps Happening",
        paragraphs: [
          `Many board members are retired seniors from corporate or government careers. Post-retirement, visibility fades and validation dries up — joining a well-known nonprofit's board restores some of that lost social capital, along with titles, events and networks.`,
          `"Most board members are on boards of multiple organisations, and they don't have much time to get too 'nosy' with tough questions. They mostly approve what we propose. If they get too nosy, nonprofit leadership circles might not recommend them to other boards. Boards keep rotating as per government norms anyway." — Testimony from a co-founder of a Bhopal-based nonprofit, who asked to remain anonymous.`,
        ],
      },
      {
        heading: "The Governance Argument",
        paragraphs: [
          `Governance guides argue that truly independent board members — with no financial dependence on the NGO — are key to fair executive pay. But if everyone on the board owes their social capital to the founder, can they realistically say no to a raise?`,
          `These insights draw on a legal reference document on NGO governance, accounting and regulation, jointly published by FMSF and VANI.`,
        ],
      },
      {
        heading: "The Norm vs the Reality",
        paragraphs: [
          `Good governance practice calls for disclosing the pay of a founder or co-founder who holds an executive position, in the organisation's annual report, board minutes and filings — a basic expectation for a public-purpose institution.`,
          `We reviewed the annual reports of 22 nonprofits with annual budgets above ₹10 crore. Not one disclosed the remuneration of its founder or co-founder, even where that person held a full-time, formal role in the organisation.`,
          `To check whether this opacity is normal, we asked friends working across six different organisations what their senior executives are paid. None of them knew. Our sample is small, limited by our own research capacity — if you know of an organisation that is transparent about leadership compensation, we'd like to hear about it.`,
        ],
      },
      {
        heading: "So, Who Should Decide Founder Salaries?",
        paragraphs: [
          `An independent board or committee — excluding the founder, friends and relatives — using a written policy, market benchmarks and workload data, within legal limits on administrative expense and private benefit, and fully disclosed in reports. Anything less is a transparency problem in the organisation's governance.`,
          `Based on these questions: is your organisation transparent?`,
        ],
      },
      {
        heading: "Two Questions for Founders and Co-Founders",
        paragraphs: [
          `What practical barrier exists to reporting founder or CEO pay, when other financial disclosures are already mandatory?`,
          `If compensation is decided by the board, how are they expected to assess fairness when no organisation reports this information, and there are no transparent benchmarks across the sector?`,
        ],
      },
      {
        heading: "Questions Every Nonprofit Worker Should Ask",
        paragraphs: [
          `Who sets our founder or ED's salary, and where is that decision recorded?`,
          `What is the pay ratio between the highest-paid and lowest-paid employee, especially against frontline staff?`,
          `Is this information available in our annual report or on our website — or is transparency expected only from beneficiaries, never from executive leadership?`,
        ],
      },
    ],
  },
  {
    id: 2,
    slug: "rss-is-not-an-ngo",
    title: "Why the Social Sector Must Reject the Labelling of RSS as an NGO",
    dek: "How a public claim that the RSS is the world's largest NGO undermines the credibility of India's 4.9 lakh registered nonprofits doing real development work.",
    tag: "Power & Politics",
    cover: "/stories/story-2-cover.png",
    images: ["/stories/story-2-support.png"],
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "7 min read",
    publishedAt: "2025-12-15",
    sections: [
      {
        heading: "The Claim",
        paragraphs: [
          `In August 2025, a remark describing the Rashtriya Swayamsevak Sangh (RSS) as the "world's largest NGO" put a spotlight on a basic but important question: what actually makes an organisation an NGO in India, and who gets to call themselves one?`,
        ],
      },
      {
        heading: "What India's Registered NGOs Actually Do",
        paragraphs: [
          `India has close to 4.9 lakh registered NGOs, according to the government's own NGO portal, Darpan. They're registered under the Societies Registration Act, the Trusts Act, or the Companies Act — each carrying its own compliance and reporting requirements.`,
          `Between them, this network serves an estimated 400+ million Indians directly, working across education, healthcare, livelihoods, agriculture and rights — much of it in the remotest parts of the country, where public policy often struggles to reach. That reach has been built over years of sustained work, standing on the accountability and transparency mechanisms that let these organisations answer for how they operate.`,
        ],
      },
      {
        heading: "Why Calling RSS an NGO Is Inaccurate",
        paragraphs: [
          `The RSS is around a century old, yet holds zero formal registration. It is not registered under the Societies Registration Act, the Trusts Act, or the NITI Aayog NGO registry.`,
          `Unlike registered NGOs, it does not publish annual reports, disclose its funding sources, file financial statements, or answer to any regulatory body.`,
          `When the head of government describes an unregistered, unaudited organisation as an NGO, it quietly erodes the years of legitimacy, accountability and public trust that registered NGOs have built through audits and transparency.`,
        ],
      },
      {
        heading: "A Much Larger Network Than It Appears",
        paragraphs: [
          `Investigative reporting by The Caravan magazine has mapped more than 46 affiliated organisations making up what is known as the Sangh Parivar — frontal organisations registered separately, in ways that let each appear independently legitimate. Among them: Vidya Bharati (a registered education network), Seva Bharati (a registered social welfare body), the Bharatiya Kisan Sangh (agrarian mobilisation), the ABVP (a student wing), and the BJP itself, which shares cadre with the RSS — alongside 40-plus other sectoral organisations spanning trade unions, women's wings and youth wings. In total, Caravan's reporting counts more than 2,500 organisations directly tied to the RSS.`,
          `Source: "Unveiling the RSS: Exposing the Largest Far-Right Network in History," The Caravan, December 2025.`,
        ],
      },
      {
        heading: "How the Network Stays Obscured",
        paragraphs: [
          `Researcher Felix Pal's organisational analysis draws a distinction between what he calls the "Cadre RSS" — the visible shakha system used for recruitment — and the "Managerial RSS": more than 2,500 affiliated organisations that are operational but largely hidden from public view.`,
          `This managerial layer runs on shared pracharaks (deployed organisers) moving across frontal organisations, a unified command structure running from the Sarsanghchalak down through joint general secretaries and pramukhs, and what Pal describes as "plausible deniability" achieved by registering each subsidiary individually.`,
          `Source: Felix Pal, "Similarity Heuristics in the Indian Far Right: How the RSS Obscures Its Operational Scale."`,
        ],
      },
      {
        heading: "The Accountability Vacuum",
        paragraphs: [
          `The RSS's unregistered status creates real gaps: no financial transparency, since its funding sources stay outside public scrutiny; no regulatory oversight, since the state has no authority to monitor, audit or enforce compliance on it; and no beneficiary accountability, since there's no mechanism for affected communities to demand answers.`,
          `Its leadership structure compounds this — a central Sarsanghchalak with no democratic accountability, coordinating over 2,500 organisations without any formal governance framework binding them together.`,
        ],
      },
      {
        heading: "A Constitutional Tension",
        paragraphs: [
          `The RSS openly pursues the idea of a Hindu Rashtra — a vision that sits outside, and often against, India's constitutional commitments to secularism, equality and pluralism.`,
          `Registered NGOs, by contrast, operate within that legal and ethical framework, bound by audits, transparency norms and rights-based principles. Equating the RSS with an NGO misrepresents both what an NGO legally is, and what it stands for.`,
        ],
      },
      {
        heading: "Why the Distinction Matters",
        paragraphs: [
          `Equating NGOs with an organisation whose stated mission runs counter to constitutional values misrepresents civil society, and undermines the spirit in which real NGOs serve their communities.`,
          `As people who work in and around the sector, it's worth being precise about this distinction — not as a partisan point, but because the trust communities place in NGOs was built, slowly, through exactly the kind of accountability the RSS has never had to answer to.`,
        ],
      },
    ],
  },
  {
    id: 3,
    slug: "oxfam-halima-begum",
    title: "Is the Oxfam GB Turmoil Really About Dr Halima Begum?",
    dek: "Or is it exposing a deeper crisis in nonprofit work culture?",
    tag: "Work Culture",
    cover: "/stories/story-3-cover.png",
    images: ["/stories/story-3-support-a.png", "/stories/story-3-support-b.png", "/stories/story-3-support-c.png"],
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "6 min read",
    publishedAt: "2025-12-27",
    sections: [
      {
        heading: "A History Before She Arrived",
        paragraphs: [
          `Oxfam GB had a documented history of workplace problems before Dr Halima Begum became involved. An earlier review had already found racism, sexism and what it called "colonial behaviour" embedded in the organisation's culture.`,
          `Begum arrived in 2024 as CEO, into a budget crisis. As a woman of colour leading through that crisis, existing tensions were amplified. One staff member told the BBC that the organisation "preached racial justice publicly but couldn't practice it internally."`,
        ],
      },
      {
        heading: "A Budget Crisis, Inherited",
        paragraphs: [
          `The board asked her to fix the budget shortfall — which meant cutting 250 jobs out of 2,100 staff. Many staff felt traumatised and poorly consulted, and directed their frustration at Begum, while the board's own endorsement of the plan drew far less scrutiny.`,
          `Over 100 staff signed letters criticising senior leadership and the restructuring. The board selectively used those letters to target Begum specifically — despite the crisis, and the plan to address it, predating her arrival.`,
        ],
      },
      {
        heading: "Two Very Different Accounts",
        paragraphs: [
          `Some staff described Begum as bullying, unpredictable and prone to interfering in safeguarding investigations — an independent review of testimony from 32 colleagues backed up parts of this account.`,
          `Others saw it differently: an organisation had brought in a woman of colour, asked her to carry out the hardest restructuring in its history, and was now scapegoating her while the board itself avoided scrutiny.`,
          `Begum's own whistleblowing complaint about racism and sexism at Oxfam complicated the story further, making her both the accused and, in her account, the person raising the alarm.`,
        ],
      },
      {
        heading: "Bully or Bullied?",
        paragraphs: [
          `Begum's lawyers say she faced "hostile, victimising, discriminatory conduct," and she has filed a claim for constructive dismissal after raising concerns about racism and sexism internally.`,
          `So the question the case leaves hanging is simple to ask and hard to answer: is she the bully, or the bullied? The problem, or the symptom? By most accounts, the honest answer is that it depends who you ask — and that dependence is itself the real problem.`,
        ],
      },
      {
        heading: "A Fractured Board",
        paragraphs: [
          `The board chair and Begum reportedly clashed, and trustees disagreed publicly about how to handle the racism complaints — signs of an organisation fractured from the top down.`,
          `Rather than examining its own failures, the board's investigation focused on one person — who happened to be a woman of colour. In an organisation that has built its public identity around fighting for racial justice, that's a hard irony to sit with.`,
          `It's a pattern that shows up well beyond Oxfam: nonprofits that build their brand on equity, dignity and "decolonising" systems, while internally reproducing the same hierarchies they campaign against.`,
        ],
      },
      {
        heading: "More Than One Bad CEO, or One Bad Board",
        paragraphs: [
          `What the Oxfam case really exposes isn't a single villain. It's an organisation that struggled to hold itself accountable for systemic racism while investigating individuals, to let its leadership be diverse without making that diversity itself the issue, and to address real power imbalances without weaponising identity in the process.`,
          `Nonprofit work culture will keep failing people as long as "mission" gets used as an excuse. No cause is good enough to justify an unsafe or unfair workplace.`,
        ],
      },
    ],
  },

  {
    id: 4,
    slug: "why-social-sector-paid-less",
    title: "Why Do You Think People in the Social Sector Are Paid Less?",
    dek: "Understanding the relationship between gender and pay in India's development sector.",
    tag: "Work Culture",
    cover: "/stories/paid-cover.png",
    images: ["/stories/paid-support.png"],
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "6 min read",
    publishedAt: "2025-07-09",
    sections: [
      {
        heading: "Let's Start With the Numbers",
        paragraphs: [
          `A 2015 survey by Dasra examined 328 Social Purpose Organisations across India. Women made up 53% of the workforce — making this a female-dominated sector — yet only 34% of women were in managerial positions, and just 19% of these organisations were led by women.`,
          `The pattern is troubling and familiar: women are doing the work, but not leading the organisations. (Source: Dasra, "Lost in Transition: Barriers to Women's Leadership in the Indian Social Sector," 2015.)`,
        ],
      },
      {
        heading: "What Our Instagram Community Shared",
        paragraphs: [
          `To see whether things had shifted since 2015, we ran a quick Instagram poll and got over 100 responses. 57% said women make up more than half of their team. 64% said their reporting manager is a woman. But only 27% said their co-founder or director is a woman.`,
          `So while the gender ratio looks "balanced" on paper, the decision-making roles often don't reflect that. (These results reflect individual responses and may include overlaps.)`,
        ],
      },
      {
        heading: "A Global Pattern of Gendered Devaluation",
        paragraphs: [
          `Globally, sectors where women form the majority — teaching, caregiving, nursing, social work — are systematically undervalued and underpaid. A UN Women report (2020) found that female-dominated occupations tend to be paid less even when they require similar levels of skill, experience and education as male-dominated professions.`,
          `Society has historically placed lower economic value on roles that are about nurturing, service and community-building — roles women have long been expected to perform for free or at minimal pay.`,
        ],
      },
      {
        heading: "The Real Pay Gap",
        paragraphs: [
          `In India, data from Glassdoor, PayScale and AmbitionBox shows the average monthly salary for a social worker ranges from ₹16,000 to ₹29,000. By contrast, an entry-level corporate associate in a tech or finance firm earns ₹35,000 to ₹50,000 a month, despite often having less emotionally and socially demanding roles.`,
          `Even within the development sector, male-led organisations tend to raise and control more funding, which translates into higher executive compensation and strategic visibility.`,
          `Oxfam's "Time to Care" report (2019) explains how unpaid and underpaid care work is often assigned to women, worsening economic inequalities. The WHO report "Delivered by Women, Led by Men" (2019) found women make up 67% of the global health and social care workforce but hold only 25% of senior roles.`,
        ],
      },
      {
        heading: "The Gendered Cycle of Power and Pay",
        quote: "Men hold the power. Women do the work. And the work stays undervalued.",
        paragraphs: [
          `In the social sector, leadership remains largely male while the workforce is predominantly women. Women make up the majority of those implementing the work — from community engagement to frontline services. But decisions on pay, recognition and direction are still largely made by men in leadership roles.`,
          `The power imbalance creates a cycle: men hold the power, women do the work, and the work stays undervalued. When women are overrepresented in frontline roles but underrepresented in leadership, and when care work is seen as a "natural" extension of a woman's role rather than skilled labour, it's easy to see how gender bias becomes a systemic pay issue.`,
        ],
      },
      {
        heading: "The Cost of Caring",
        paragraphs: [
          `So when we ask why the social sector is paid less, we must also ask: who is doing the work? Who is making the decisions? And whose labour do we value?`,
          `Social workers deserve fair pay for the care and commitment they bring every day.`,
        ],
      },
    ],
  },
  {
    id: 5,
    slug: "who-is-the-annual-report-for",
    title: "Who Is a 100-Page Annual Report Really Accountable To?",
    dek: "Why most NGO annual reports read less like public accountability and more like donor-facing institutional storytelling.",
    tag: "Accountability",
    cover: "/stories/report-cover.png",
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "5 min read",
    publishedAt: "2026-04-29",
    sections: [
      {
        heading: "The Law Assumes Accountability",
        paragraphs: [
          `Under Section 12A and 80G of the Income Tax Act, and as per the FCRA 2010, NGOs in India are required to publish their annual reports on their websites for compliance. The law assumes that a publicly available annual report makes an NGO accountable to the public eye.`,
          `But are NGOs truly accountable to the public?`,
        ],
      },
      {
        heading: "Who the Report Is Really Designed For",
        paragraphs: [
          `When making NGO annual reports, you will often hear questions like: "How should it look?" Or "What will the donor think?" Or "Can we make the impact sound stronger?"`,
          `But no one ever asks: "How should this report be accountable to the community? Can they read it, understand it? Can the people we serve recognise their own reality in these pages?"`,
          `The report is almost always designed with the donor in mind. The tone, structure, proof points, visuals and financial framing are all built to reassure the funder that money was well spent. That already proves a lot.`,
        ],
      },
      {
        heading: "Not Accountable to the Community",
        quote: "They may be consulted. They may be surveyed. They may be photographed. But they rarely get the power to reject the NGO's version of success.",
        paragraphs: [
          `By design, nonprofits are not truly accountable to the communities they work with. The community cannot hold an NGO accountable for programme failures, or for data that does not reflect the reality in which they live.`,
          `They may be consulted. They may be surveyed. They may be photographed. But they rarely get the power to reject the NGO's version of success.`,
          `It proves that NGOs feel most accountable to the person or institution they receive money from. So the annual report becomes less a document for the community and more a performance of reliability for the funder.`,
        ],
      },
      {
        heading: "Evidence, Not Authors",
        paragraphs: [
          `An NGO's annual report is meant to create transparency for all parties involved. Its design should keep in mind the communities, staff, board members, donors, partners and the wider public.`,
          `But communities do not shape the narrative, approve the claims, or define what success should look like. The people most affected by the work are rarely the primary audience for an NGO's annual report. Even when communities appear in the report, they often appear as evidence, not as authors.`,
        ],
      },
      {
        heading: "Why It Reads So Boring",
        quote: "Most annual reports read less like public accountability and more like donor-facing institutional storytelling. They were never made for you.",
        paragraphs: [
          `This is part of a larger structure where upward accountability consistently dominates downward accountability. If the community cannot meaningfully challenge failed outcomes and inflated success claims, then the report is not neutral.`,
          `So who is the annual report really for? Not the community that has to live with the consequences. Not the people who should be able to say: "This did not work." It is mainly for those who fund, govern and legitimise the NGO.`,
          `If NGOs designed their most "transparent" document around community judgment rather than donor comfort, their deepest accountability would be visible in the very document meant to prove otherwise. And that is precisely why most NGO annual reports are so boring to you — they were never made for you.`,
        ],
      },
    ],
  },
  {
    id: 6,
    slug: "fcra-amendments-foreign-funding",
    title: "20,700+ NGOs Lose Foreign Funding Since the 2020 FCRA Amendment",
    dek: "On average, 12 organisations were deregistered every day over five years. What the amendments changed, and who they hit hardest.",
    tag: "Power & Politics",
    cover: "/stories/fcra-cover.png",
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "8 min read",
    publishedAt: "2025-08-03",
    sections: [
      {
        heading: "What Is FCRA?",
        paragraphs: [
          `The Foreign Contribution (Regulation) Act, 2010 regulates how NGOs in India receive and use foreign donations. Its stated aim is to prevent the misuse of foreign funds and safeguard national interest. India has over 30 lakh registered NGOs, playing a vital role in achieving Sustainable Development Goals.`,
        ],
      },
      {
        heading: "The Key Changes Introduced in 2020",
        paragraphs: [
          `The Government of India passed the FCRA Amendment Bill, 2020 on 23 September 2020, with little prior consultation. It brought significant changes: a ban on sub-granting, meaning recipient NGOs can no longer transfer foreign funds to other, often smaller organisations; a reduced administrative expense cap, cut drastically from 50% to 20%; and a mandatory SBI account, requiring all foreign contributions to be received through a designated FCRA account at the State Bank of India's main branch in New Delhi.`,
        ],
      },
      {
        heading: "A 'Reductive' View of Rights",
        paragraphs: [
          `On 8 April 2022, the Supreme Court upheld the constitutionality of the 2020 amendments, asserting that NGOs "do not have a fundamental right to receive foreign funds," and that foreign contribution can have material impact on the socioeconomic structure and polity of the country.`,
          `Advocate-on-Record Abhishek Jebaraj notes that the Court's framing of questions related to fundamental rights is "dangerously reductive of their true scope," and that this is troubling.`,
        ],
      },
      {
        heading: "Stifling the Grassroots",
        quote: "It is smaller grassroots organisations that rely on re-granted money. They lack the wherewithal to access international donors directly.",
        quoteAttribution: "Ingrid Srinath, Director, CSIP",
        paragraphs: [
          `The ban on sub-granting severely impacts smaller, grassroots organisations. As Ingrid Srinath, Director of CSIP, explains, "It is smaller grassroots organisations that rely on re-granted money. They lack the wherewithal to access international donors directly."`,
          `Without sub-grants, NGOs serving minority communities will have to reduce the strength of their grassroots workers, potentially reversing progress on Sustainable Development Goals. The amendment makes collaboration and consortiums nearly impossible.`,
          `The reduction of the administrative expense cap to 20% is proving challenging, because FCRA's definition of administrative expense is broad. As Ms. Srinath argues, "You cannot run a field programme without layers of supervision, management, policy design and strategy. Effectively, the Amendments suggest that those organisations must fund all costs from domestic donors. This makes it near impossible for certain types of work to happen at all."`,
        ],
      },
      {
        heading: "Transparency, or Control?",
        paragraphs: [
          `The government claims the amendments enhance transparency. But critics point to contradictions: electoral bonds permitted political contributions from international entities via an "entirely opaque" instrument; the PM CARES Fund accepts international donations but "is not subject to any scrutiny."`,
          `Between 2020 and 2025, 20,700 NGOs had their FCRA licenses cancelled. Lawyer Aditya Shrivastava suggests many cancellations were due to "mere technicalities, such as failure to file annual returns on deadline," rather than genuine misuse.`,
          `The Union government argued that foreign donations doubled between 2010 and 2019, raising the risk of foreign interference and alleged use for "Naxalite and other activities." However, there is no publicly available data to show the purported magnitude of misuse, raising questions about whether the strict limitations are proportionate to the supposed threat.`,
        ],
      },
      {
        heading: "The Gaps in Domestic Giving",
        paragraphs: [
          `While domestic funding is increasing, it comes with limitations. CSR law is designed to incentivise short-term, easy-to-measure service delivery. Domestic philanthropy prioritises sectors like health and sanitation (₹6,916.66 crore), education (₹6,463.51 crore) and rural development (₹1,671.45 crore) for FY2020-21.`,
          `Neglected causes suffer: NGOs working with marginalised groups such as HIV-AIDS patients, unorganised labour, persons with disabilities, and commercial sex workers are "not popular with Indian donors." This leaves crucial social justice work vulnerable.`,
        ],
      },
      {
        heading: "A Call for Dialogue and Reform",
        paragraphs: [
          `To mitigate the negative impacts, a more balanced approach is needed: a robust grievance redressal mechanism so NGOs aren't forced into tiresome legal battles; clearer guidelines to reduce ambiguity in "category matching" that delays registration; support for a domestic philanthropy ecosystem oriented towards long-term institutional strengthening, not just short-term programmes; and genuine dialogue with civil society, given the initial bill was passed "without any prior consultation."`,
          `The shift towards domestic funding, while positive in some aspects, cannot fully compensate for the specialised funding and operational support that foreign contributions often provide — particularly for less popular causes. A critical re-evaluation is crucial to ensure that regulation does not inadvertently hinder the vital role NGOs play in India's development.`,
        ],
      },
    ],
  },
  {
    id: 7,
    slug: "ncert-textbook-rationalisation",
    title: "How the NCERT Textbook Rationalisation Is Reshaping the Historical Narrative",
    dek: "Recent revisions to NCERT textbooks have sparked concern that curriculum changes go beyond reducing burden.",
    tag: "Power & Politics",
    cover: "/stories/ncert-cover.png",
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "7 min read",
    publishedAt: "2025-07-25",
    sections: [
      {
        heading: "Textbooks Under the Microscope",
        paragraphs: [
          `Recent revisions of NCERT textbooks have sparked concern, with critics alleging a deliberate attempt to erase certain historical facts and figures. While NCERT cites reasons like reducing curriculum load due to COVID-19 and aligning with the National Education Policy 2020's focus on conceptual learning, many argue there is a more profound agenda at play.`,
          `The NEP 2020 advocates for a "rationalised" curriculum. However, critics suggest this rationalisation has been selectively applied, leading to the removal of content that doesn't align with a particular narrative rather than simply reducing burden.`,
        ],
      },
      {
        heading: "The Systematic Removal of Mughal History",
        paragraphs: [
          `One of the most contentious changes is the significant reduction or complete removal of chapters on the Mughal Empire and other Muslim rulers from history textbooks.`,
          `Class 7 textbooks reportedly removed a table detailing the achievements of Mughal emperors. Information on Aurangzeb and the emergence of regional kingdoms after him has been excluded from Class 8 textbooks. A dedicated Class 12 history chapter on Mughal Courts was also removed.`,
        ],
      },
      {
        heading: "Riots, Democracy and Deletions",
        paragraphs: [
          `References to the 1992 Babri Masjid demolition and the 2002 post-Godhra Gujarat riots have been deleted from Class 12 sociology textbooks. This included paragraphs discussing how communal violence leads to residential segregation. Chapters on "Democracy and Diversity" and "Challenges to Democracy" were also removed from the Class 10 political science textbook, raising concerns about the dilution of secular principles.`,
        ],
      },
      {
        heading: "Science vs Ideology",
        quote: "Millions of students won't learn Darwin's theory unless they opt for biology in Class 11 or 12.",
        quoteAttribution: "Pratima Mondal, MP",
        paragraphs: [
          `The removal of Charles Darwin's theory of evolution from Class 9 and 10 science textbooks has been met with widespread condemnation from the scientific community. Initially removed from the examination syllabus, it was later reportedly purged entirely from the textbooks for these grades. TMC MP Pratima Mondal highlighted the grave concern, stating that millions of students won't learn Darwin's theory unless they opt for biology in Class 11 or 12.`,
        ],
      },
      {
        heading: "Whitewashing and Silencing Dissent",
        quote: "The government is assaulting the ethos of India by poisoning the school curriculum.",
        quoteAttribution: "S. Irfan Habib, historian",
        paragraphs: [
          `Sections detailing Hindu extremists' dislike for Gandhi's pursuit of Hindu-Muslim unity, and attempts on his life, were deleted. The Class 12 history textbook's account of Gandhi's assassination no longer details Nathuram Godse as a "Brahmin from Pune who had published Gandhiji as an appeaser of Muslims," retaining only "Nathuram Godse."`,
          `References to Maulana Abul Kalam Azad, India's first education minister and a key figure in India's independence movement, have been removed from the Class 11 political science textbook. Historian S. Irfan Habib remarked that the government is "assaulting the ethos of India by poisoning the school curriculum," highlighting concerns about academic freedom and intellectual integrity.`,
        ],
      },
      {
        heading: "Tighter Control, and a New Void to Fill",
        paragraphs: [
          `Recent CBSE guidelines mandate the use of NCERT textbooks for Classes 9-12 and strongly advise them for Classes 1-8. Schools are now held responsible for ensuring no "objectionable content" in any prescribed books, including supplementary materials. Academicians view this move as an attempt to exert tighter control over educational content.`,
          `Meanwhile, NCERT has established a committee to integrate Indian Knowledge Systems (IKS) into new textbooks. While promoting indigenous knowledge is positive, critics question whether this initiative is part of a larger plan to replace diverse historical narratives with a specific, culturally driven one.`,
        ],
      },
      {
        heading: "Will Future Generations Know Their True History?",
        paragraphs: [
          `The long-term impact on mass education is a critical concern. Critics argue that these revisions risk creating a generation with a fragmented, biased understanding of history and society. This could stifle critical thinking, promote intellectual stagnation, and potentially lead to the indoctrination of a particular ideological viewpoint rather than holistic education.`,
          `By selectively removing and altering historical and scientific content, there's a risk that future generations of Indian students will be deprived of a comprehensive and nuanced understanding of their nation's complex past. This raises serious questions about academic integrity and the foundation of knowledge.`,
        ],
      },
    ],
  },
  {
    id: 8,
    slug: "good-ngo-bad-ngo-narratives",
    title: "How Government and Public Narratives Shape Which NGOs Are Allowed to Exist",
    dek: "An excerpt from the EU System for an Enabling Environment for Civil Society (EU SEE) report on India, 2025.",
    tag: "Power & Politics",
    cover: "/stories/narratives-cover.png",
    images: ["/stories/narratives-support.png"],
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "5 min read",
    publishedAt: "2025-12-29",
    sections: [
      {
        heading: "A Polarised Political Culture",
        paragraphs: [
          `The political culture surrounding civil society is increasingly polarised, with a thin and often blurred line between political activism and the legitimate role of civil society organisations. CSOs have historically contributed to social reform, development and public accountability. But in recent years, their work is often portrayed — particularly in political rhetoric and some sections of the media — as politically motivated or aligned with "anti-national" elements.`,
        ],
      },
      {
        heading: "How the Narrative Is Amplified",
        paragraphs: [
          `This narrative is amplified through certain sections of the media and digital platforms. Mainstream, pro-government media outlets frequently echo official rhetoric, portraying critical voices in civil society as enemies of the state. Terms like "urban naxal" have been used to discredit dissenters, reinforcing suspicion and hostility.`,
          `In contrast, a few independent digital media platforms continue to highlight the value of civil society and expose unlawful state actions — but they face increasing legal and digital pressure themselves.`,
        ],
      },
      {
        heading: "The 'Good NGO' vs 'Bad NGO' Divide",
        paragraphs: [
          `Not all CSOs face the same treatment. Organisations focused on service delivery — sanitation, education, disaster response — are often praised and welcomed, especially when aligned with government programmes. This creates a clear distinction between "acceptable" and "unacceptable" civil society work, determined less by legality and more by political alignment.`,
          `A "good NGO," in this framing, fills gaps where the government is absent, avoids questioning policy or structural inequality, aligns with government schemes, and is perceived as "helping," not "organising." A "bad NGO" works with Dalits, Adivasis, Muslims, LGBTQ+ communities or other socially excluded groups; focuses on rights, advocacy and dissent; challenges state actions or exposes unlawful practices; and uses the language of justice, equity and accountability — which is then framed as "political."`,
        ],
      },
      {
        heading: "Why This Matters",
        paragraphs: [
          `As a result, CSOs that engage in advocacy or work with marginalised populations frequently face barriers to funding, registration and public legitimacy.`,
          `Public attitudes are mixed. In many communities, CSOs are valued for their service where the state is absent. But broader public understanding of advocacy and rights-based work remains limited and easily influenced by dominant political narratives. Organisations supporting Dalits, Adivasis, Muslims and LGBTQ+ rights often encounter both state and societal resistance, reflecting wider patterns of exclusion and majoritarian nationalism. In this context, the role of civil society in upholding pluralism and constitutional rights becomes both more urgent and more vulnerable.`,
        ],
      },
    ],
  },
  {
    id: 9,
    slug: "dba-led-nonprofits-funding-gap",
    title: "The Funding Gap Facing Dalit, Bahujan and Adivasi-Led Nonprofits",
    dek: "Under-funding, lack of reserves and an inability to build operating surpluses fall hardest on nonprofits led by historically marginalised groups.",
    tag: "Funding",
    cover: "/stories/dba-cover.png",
    images: ["/stories/dba-support.png"],
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "4 min read",
    publishedAt: "2025-10-24",
    sections: [
      {
        heading: "Who Bears the Weakness",
        paragraphs: [
          `Under-funding, lack of reserves, and an inability to create operating surpluses are more frequently encountered by nonprofits led by Dalit, Bahujan or Adivasi (DBA) leaders — as well as those not located in major cities.`,
          `70% of DBA-led nonprofits reported no reserve funds, a sign of particularly acute financial weakness for these historically marginalised groups.`,
        ],
      },
      {
        heading: "What Funders Track — and Don't",
        figure: "/stories/dba-support.png",
        figureCaption: "Funders vary widely on whether they track the diversity of their grantee portfolios. Source: Bridgespan Group.",
        paragraphs: [
          `Just 17% of the 77 funders surveyed in India by the Bridgespan Group (2022) — roughly 13 in number — reported tracking the proportion of their funding that goes to nonprofits serving Dalit, Bahujan and Adivasi populations.`,
          `Only 5% of the 77 funders surveyed — roughly 4 — reported that they track the leadership composition of their grantee NGOs with respect to DBA representation. (Source: The Bridgespan Group, survey of 77 funders in India, October 2021–February 2022.)`,
        ],
      },
      {
        heading: "Addressing Systemic Inequities",
        paragraphs: [
          `India has a long history of systemic inequities based on factors such as caste, gender, tribal origin and religion. Nonprofits benefit greatly from having leaders and staff with lived experience of the individuals and communities they serve. This enables them to take into account the distinctive strengths and needs of diverse, historically marginalised communities, helping design more effective programmes that address the root causes of social problems.`,
          `It is crucial for funders to understand the unique contexts of nonprofit partners who may have faced systemic marginalisation — and to go the extra mile in supporting their organisational development and financial resilience.`,
        ],
      },
    ],
  },
  {
    id: 10,
    slug: "academic-publishing-exploitation",
    title: "The Exploitation of Academic Labour in Academia",
    dek: "Academic publishing generates roughly $18 billion a year at profit margins higher than tobacco companies — while researchers work for free.",
    tag: "Power & Knowledge",
    cover: "/stories/academic-cover.png",
    images: ["/stories/academic-support.png"],
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "5 min read",
    publishedAt: "2025-09-17",
    sections: [
      {
        heading: "One of the Most Profitable Industries in the World",
        paragraphs: [
          `Academic publishing represents one of the most exploitative industries globally, generating approximately $18 billion in annual revenue with profit margins of 30–40% — higher than tobacco companies — while systematically exploiting researchers' free labour.`,
          `The system operates on a parasitic model: universities pay researchers to conduct research, write papers and perform peer reviews, then pay again to access their own work. Publishers charge authors Article Processing Charges (APCs), while simultaneously charging institutions subscription fees for access.`,
        ],
      },
      {
        heading: "The Numbers Behind the APC Boom",
        paragraphs: [
          `Global spending on APCs reached $8.349 billion between 2019 and 2023, with annual costs tripling from $910.3 million in 2019 to $2.538 billion in 2023. Major publishers collectively earn billions from APCs annually: MDPI ($681.6 million), Elsevier ($582.8 million) and Springer Nature ($546.6 million) in 2023 alone.`,
          `Publishers like Elsevier achieve profit margins of nearly 40%, surpassing tech giants like Google (21.2%) and Apple (24.5%), by creating a system where academics provide content, peer review and editorial work without compensation.`,
        ],
      },
      {
        heading: "A Captive Market",
        quote: "They are organisms that take something without giving anything back.",
        quoteAttribution: "Alexander Thomas, co-author of 'Against Parasite Publishers'",
        paragraphs: [
          `Academics tolerate this exploitation because career advancement depends on publishing in prestigious journals, creating a captive market. Publishers exploit the "publish or perish" culture, knowing researchers cannot refuse to participate without damaging their careers.`,
          `The exploitation extends beyond publishing to widespread unpaid work throughout academia, disproportionately affecting early-career researchers.`,
        ],
      },
      {
        heading: "Who Gets Locked Out",
        figure: "/stories/academic-journals.png",
        figureCaption: "The prestige journals at the centre of a multi-billion-dollar publishing economy.",
        paragraphs: [
          `Those with privilege — access to funding, mentorship, networks and institutional backing — find it easier to navigate the costly and time-consuming process of research and publication. Meanwhile, marginalised scholars, especially from under-resourced institutions or first-generation backgrounds, struggle to break through these barriers.`,
          `As mathematician Alexander Thomas, co-author of "Against Parasite Publishers," puts it: publishers "are organisms that take something without giving anything back."`,
        ],
      },
    ],
  },
  {
    id: 11,
    slug: "bihar-sir-democracy-under-threat",
    title: "Is Democracy Under Threat in Bihar?",
    dek: "From the state where Gandhi began the Champaran Satyagraha, around 3 crore people now fear losing their right to vote.",
    tag: "Democracy & Rights",
    cover: "/stories/bihar-cover.jpg",
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "6 min read",
    publishedAt: "2025-07-23",
    sections: [
      {
        heading: "A Routine Exercise?",
        paragraphs: [
          `Bihar is going through a **Special Intensive Revision (SIR)** of its electoral rolls, ordered by the Election Commission of India (ECI).`,
          `The ECI calls it a routine measure for the **"purity of rolls"**. Critics are raising serious alarms.`,
        ],
      },
      {
        heading: "What the ECI Says It Is For",
        paragraphs: [`According to the ECI, the SIR is meant to:`],
        list: [
          `**weed out illegal immigrants**`,
          `**update voter lists** for people who have migrated`,
          `**remove deceased voters**`,
        ],
        figures: [
          {
            src: "/stories/bihar-theprint.jpg",
            caption: "ThePrint, 22 July 2025: \"Bihar mimics 19th-century American South. Citizenship is now weaponised to exclude voters\" — Ashutosh Varshney.",
          },
        ],
      },
      {
        heading: "What Civil Society Says It Is",
        paragraphs: [
          `Civil society groups and activists see something very different. They call the exercise an **"audacious attempt at mass disenfranchisement"**, or simply **"votebandi"**.`,
        ],
      },
      {
        heading: "Proof of Citizenship, for the First Time",
        paragraphs: [
          `For the first time, every voter must provide **documentary proof of citizenship** to stay on the list.`,
          `Crucially, the documents most people actually have — **Aadhaar, Voter ID and ration cards — are not accepted** as standalone proof of citizenship for this process.`,
        ],
        figures: [
          {
            src: "/stories/bihar-the-hindu.jpg",
            caption: "The Hindu, 22 July 2025: \"Aadhaar, voter ID and ration cards can't be accepted as 'standalone documents' for SIR: ECI\" — Krishnadas Rajagopal.",
          },
        ],
      },
      {
        heading: "Who Gets Left Out",
        paragraphs: [
          `Strict documentation rules do not hit everyone equally. They fall hardest on **Muslims, Scheduled Castes, Scheduled Tribes and migrant workers**, who often lack access to these specific documents.`,
          `Bihar has **high poverty and migration rates**. Many residents simply do not have the **birth certificates or parental records** now being demanded.`,
          `Experts warn that the new requirements could **disenfranchise around 3 crore voters**, largely from marginalised communities, because of the stringent conditions and short timelines. It is widely seen as an **"anti-poor move"**.`,
        ],
        figures: [
          {
            src: "/stories/bihar-toi-adr.jpg",
            caption: "The Times of India, 7 July 2025: the Association for Democratic Reforms tells the Supreme Court the SIR would disenfranchise lakhs of voters from marginalised sections.",
          },
        ],
      },
      {
        heading: "52 Lakh Names, and Counting",
        paragraphs: [
          `By the ECI's own count, **over 52 lakh names** have already been flagged for removal from Bihar's voter list: **18 lakh** reported dead, **26 lakh** said to have moved to other constituencies, and **7 lakh** found registered in more than one place.`,
          `Another **21 lakh** electors had not returned their enumeration forms. Taken together, that is more than **73 lakh people — over 9% of Bihar's electorate —** whose place on the roll was in question barely a week before the draft roll was due on 1 August.`,
        ],
        table: {
          title: "Bihar SIR: status as of 22 July 2025",
          columns: ["", "Electors", "Share"],
          rows: [
            ["Total electors (as on 24 June 2025)", "7,89,69,844", "100%"],
            ["Enumeration forms received", "7,16,04,102", "90.67%"],
            ["Enumeration forms digitised", "7,13,65,460", "90.37%"],
            ["**Electors not found at their addresses**", "**52,30,126**", "**6.62%**"],
            ["↳ Reported deceased", "18,66,869", "2.36%"],
            ["↳ Permanently shifted", "26,01,031", "3.29%"],
            ["↳ Enrolled at multiple places", "7,50,742", "0.95%"],
            ["↳ Not traceable", "11,484", "0.01%"],
            ["Forms yet to be received", "21,35,616", "2.70%"],
          ],
          highlightRows: [3, 8],
          source: "Election Commission of India, Press Note ECI/PN/261/2025",
        },
        figures: [
          {
            src: "/stories/bihar-india-today.jpg",
            caption: "India Today, 22 July 2025: \"Over 52 lakh names removed from Bihar voter list in ongoing revision: Poll body\".",
          },
          {
            src: "/stories/bihar-eci-press-note.png",
            caption: "The ECI's press note of 22 July 2025, \"Facts revealed from Bihar SIR so far\".",
          },
        ],
      },
      {
        heading: "A Question of Constitutional Power",
        paragraphs: [
          `The SIR faces legal scrutiny for potentially **violating constitutional principles (Articles 324 and 326)** and settled election law such as the Representation of the People Act, 1950. The Supreme Court is hearing petitions challenging the decision.`,
          `Critics argue the ECI is **exceeding its constitutional powers** in two ways: by imposing new eligibility conditions that no existing law lays down, and by running a **mass citizenship inquiry** — a function the Citizenship Act, 1955 reserves for the central government.`,
        ],
        figures: [
          {
            src: "/stories/bihar-explainer.jpg",
            caption: "\"Explainer: Is Bihar SIR in Line With Basic Constitutional Principles and Settled Election Law?\" — Pavan Korada, 21 July 2025.",
          },
        ],
      },
      {
        heading: "The Burden Shifts to the Citizen",
        paragraphs: [
          `The ECI's order moves the responsibility of being on the voters' list **from the state to the individual citizen**. Anyone who fails to submit a fresh enumeration form by **25 July** will automatically be **left out of the draft rolls**.`,
          `The way citizenship is being established, and the documents being demanded, could make this an **exclusionary process** — one that undermines the principle of universal adult franchise and the **fair and inclusive elections** that are the hallmark of Indian democracy.`,
        ],
      },
      {
        heading: "Assurances That Don't Settle the Question",
        paragraphs: [
          `The ECI has assured the Supreme Court that being found **ineligible for the electoral roll under the SIR will not terminate anyone's citizenship**.`,
          `But the suddenness of the exercise has drawn its own criticism. Earlier revisions involved consultation with political parties; this one did not.`,
        ],
        figures: [
          {
            src: "/stories/bihar-criticism.jpg",
            caption: "\"Why Election Commission's Bihar SIR exercise has received widespread criticism\" — Ranjit Bhushan, 8 July 2025.",
          },
        ],
      },
      {
        heading: "Why This Matters Beyond Bihar",
        paragraphs: [
          `What happens in Bihar **could set a precedent** for elections across the country.`,
          `Safeguarding voting rights and keeping democratic processes inclusive is **fundamental to every Indian citizen**. Stay informed, and speak up for fair electoral practices in Bihar.`,
        ],
      },
    ],
  },
  {
    id: 12,
    slug: "why-government-schools-are-shutting-down",
    title: "Why Are Government Schools Shutting Down in India?",
    dek: "Between 2014 and 2024, 89,441 government schools were shut in the name of \"rationalisation\". The children they served are paying the price.",
    tag: "Education & Public Services",
    cover: "/stories/schools-cover.jpg",
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "6 min read",
    publishedAt: "2025-07-04",
    sections: [
      {
        heading: "89,441 Schools, Gone",
        paragraphs: [
          `India has seen a steep decline in government schools. Between 2014–15 and 2023–24, **89,441 government schools were shut** — a drop of **8%**.`,
          `Over the same decade, the number of **private schools rose by nearly 15%**.`,
        ],
        table: {
          title: "Change in the number of schools, 2014–15 to 2023–24",
          columns: ["School type", "2014–15", "2023–24", "Change", "% change"],
          rows: [
            ["Government schools", "11,07,101", "10,17,660", "−89,441", "**−8.0%**"],
            ["Private schools", "2,88,164", "3,31,108", "+42,944", "**+14.9%**"],
          ],
          source: "UDISE+",
        },
        figures: [
          {
            src: "/stories/schools-clippings.jpg",
            caption: "Hindustan Times (3 February 2025) and The Week (27 November 2024) on the decline of government schools and the closures that followed the school rationalisation policy.",
          },
        ],
      },
      {
        heading: "Where the Schools Closed",
        paragraphs: [
          `The closures are concentrated in a handful of states. **Madhya Pradesh and Uttar Pradesh alone lost 54,536 government schools** — about 61% of all closures nationwide.`,
          `In proportion to their size, the hardest hit were Madhya Pradesh, which lost **nearly one in four** of its government schools, and Jammu & Kashmir, which lost **more than one in five**.`,
        ],
        table: {
          title: "States with the most government school closures, 2014–15 to 2023–24",
          columns: ["State/UT", "2014–15", "2023–24", "Schools closed", "% decline"],
          rows: [
            ["Madhya Pradesh", "1,21,849", "92,439", "29,410", "24.1%"],
            ["Uttar Pradesh", "1,62,228", "1,37,102", "25,126", "15.5%"],
            ["Odisha", "58,697", "48,671", "10,026", "17.1%"],
            ["Jharkhand", "41,322", "35,795", "5,527", "13.4%"],
            ["Jammu & Kashmir", "23,874", "18,758", "5,116", "21.4%"],
            ["Uttarakhand", "17,753", "16,201", "1,552", "8.7%"],
            ["Arunachal Pradesh", "3,408", "2,847", "561", "16.4%"],
            ["Nagaland", "2,279", "1,952", "327", "14.4%"],
            ["Goa", "906", "789", "117", "12.9%"],
          ],
          source: "UDISE+",
        },
      },
      {
        heading: "Fewer Schools, Fewer Students",
        paragraphs: [
          `The closures have come alongside a fall in the number of children in school. Total enrolment dropped by **over 1.22 crore students** between 2018–19 and 2023–24.`,
        ],
        list: [
          `Enrolment held steady at around **26 crore** from 2012 to 2022.`,
          `The **drop of 1.22 crore students (about 6%)** between 2018–19 and 2023–24 marks a significant decline.`,
          `2022–23 and **2023–24** were the first years with major **downward shifts** after a decade of stability.`,
        ],
        table: {
          title: "Total student enrolment in Indian schools, Grades 1–12",
          columns: ["Academic year", "Enrolment (crore)", "Change from previous", "Remarks"],
          rows: [
            ["2012–13", "26.3", "—", "Start of UDISE+ data tracking"],
            ["2018–19", "~26.0", "Stable", "Peak/stable period"],
            ["2021–22", "~26.0", "—", "Data released in Nov 2022"],
            ["2022–23", "25.18", "↓ ~0.82 (~3.2%)", "Start of notable decline"],
            ["2023–24", "24.8", "↓ 0.38 (~1.5%)", "**Total drop of 1.22 crore (↓6%)**"],
          ],
          highlightRows: [4],
          source: "UDISE+",
        },
      },
      {
        heading: "What Is School Rationalisation?",
        paragraphs: [
          `So why is the government shutting down its own schools? It calls the policy **rationalisation**.`,
          `Rationalisation means **merging or closing small, under-enrolled government schools** and reallocating their resources to make education delivery more "efficient".`,
        ],
      },
      {
        heading: "Closure Is Not a Transfer",
        paragraphs: [
          `On paper, children from a closed school simply move to a nearby one. In practice, it is not that simple.`,
        ],
        quote: "With the shutting down of schools, parents seek re-admission of their children to another nearby school. It is not an automatic transfer. Students drop out during this process, where parents are not comfortable seeking re-admission because of longer distances.",
        quoteAttribution: "Prof. Mehta, former Head of the Department of EMIS, NIEPA/NUEPA, New Delhi",
      },
      {
        heading: "An Economic Logic, Not an Educational One",
        paragraphs: [
          `Rationalisation is rooted in cost-cutting: fewer teachers, fewer buildings, more centralised resources, less government spending.`,
          `But what is economically viable is **not always socially or morally just**.`,
          `Education is not just a service; it is a **constitutional right**. Cutting corners on education for the poor to reduce the fiscal burden sends a damaging signal.`,
        ],
      },
      {
        heading: "Who Is Hit Hardest",
        paragraphs: [
          `The 2017 MHRD guidelines describe rationalisation as a **"participatory and consultative process"** meant to improve educational quality and make better use of resources.`,
          `In practice, it often means closing schools that serve **remote, tribal and socio-economically marginalised communities**.`,
        ],
        list: [
          `Most closures happen in **remote and tribal areas**, affecting **Dalit and Adivasi** children and those from economically disadvantaged families.`,
          `**Girls** are especially vulnerable: longer distances and safety concerns often lead to **higher dropout rates**.`,
          `Rationalisation risks **deepening existing inequalities** and pushing the most vulnerable children further away from education.`,
        ],
      },
      {
        heading: "On the Ground in Uttar Pradesh",
        paragraphs: [
          `In Uttar Pradesh, where school mergers have triggered protests, parents told Newslaundry that their children **"have been sitting at home since July 1"**.`,
        ],
        quote: "The road fills up with water. Only if there is no rain there is a road to go… We have just been waiting for the court to reverse this order.",
        quoteAttribution: "Avdesh, a parent, speaking to Newslaundry",
        figures: [
          {
            src: "/stories/schools-newslaundry.jpg",
            caption: "Newslaundry ground report: \"'Waiting for our school to reopen': Kids pay the price of UP's school merger policy\" — Samarth Grover.",
          },
        ],
      },
      {
        heading: "What Could Be Done Instead",
        paragraphs: [],
        list: [
          `**Strengthen small schools.** Equip them with multi-grade teaching support, better infrastructure and digital access.`,
          `**Let local context lead.** Any closure must be preceded by a deep local needs assessment.`,
          `**Centre the community.** Let local voices, especially from marginalised groups, lead the decision-making.`,
          `**Keep the spirit of the RTE.** Ensure access, equity and quality — not just structural compliance.`,
        ],
        figures: [
          {
            src: "/stories/schools-closing.jpg",
            caption: "Education is everyone's right. शिक्षा है सबका अधिकार।",
          },
        ],
      },
    ],
  },
  {
    id: 13,
    slug: "before-childhood-became-a-marketplace",
    title: "Before Childhood Became a Marketplace",
    dek: "The internet is nostalgic for an AI-free, less commercialised '90s childhood. What exactly are we missing?",
    tag: "Childhood & Culture",
    cover: "/stories/childhood-cover.jpg",
    author: "WokeOnPaper",
    authorHandle: "wokeonpaper",
    readTime: "5 min read",
    publishedAt: "2026-09-25",
    sections: [
      {
        heading: "The Market Was Already Knocking",
        paragraphs: [
          `For many '90s kids, childhood was **not free from commercialisation**.`,
          `India's economic liberalisation in 1991 opened the economy to greater competition. At the same time, **satellite television and private channels** expanded rapidly, bringing more products, brands and advertising into Indian homes.`,
          `Children were already being recognised as an advertising audience by the late 1980s. But the **scale and reach of marketing** were very different from today.`,
          `The market was opening up. It just had not yet found as many ways to **follow children everywhere**.`,
        ],
        figures: [{ src: "/stories/childhood-02.jpg" }],
      },
      {
        heading: "Advertising Was There, Just Less of It",
        paragraphs: [
          `Advertising was already part of everyday life. We saw it on television, in newspapers and magazines, on billboards and in shops.`,
          `But children encountered **far fewer commercial messages** than they do today. There were no smartphones, social media feeds or personalised platforms constantly competing for their attention.`,
          `Commercial culture existed, but it **occupied much less of a child's everyday world**.`,
        ],
        figures: [{ src: "/stories/childhood-03.jpg" }],
      },
      {
        heading: "We Didn't Need Much to Play",
        paragraphs: [
          `A cricket bat. A ball. Some marbles. And often, things that weren't even toys:`,
        ],
        list: [
          `A cardboard box could become a **house**.`,
          `A stick could become a **sword**.`,
          `A bedsheet could become a **tent**.`,
        ],
        figures: [{ src: "/stories/childhood-04.jpg" }],
      },
      {
        heading: "Imagination Did the Work",
        paragraphs: [
          `Children **made toys with their imagination**.`,
          `Commercialised toys increasingly come with ready-made characters, stories and functions, leaving **little or no room for imagination** and transformation.`,
        ],
      },
      {
        heading: "When a Cartoon Was Just a Cartoon",
        paragraphs: [
          `You liked a cartoon. You watched it. Maybe you had a small toy or a notebook with the character on it. That was often where it ended.`,
          `Today, entertainment companies can extend a character across **toys, clothes, food, games, books and accessories**. Research describes how this kind of **brand licensing** has tied children's products ever more closely to media characters.`,
          `The character you loved gradually became **something you could keep buying**.`,
        ],
        figures: [{ src: "/stories/childhood-05.jpg" }],
      },
      {
        heading: "Selling Aspirations",
        paragraphs: [
          `Today the market sells more than products to children. It sells **aspirations**:`,
        ],
        list: [`What you should look like.`, `What you should wear.`, `What should make you "cool".`],
        figures: [{ src: "/stories/childhood-06.jpg" }],
      },
      {
        heading: "Growing Up Faster",
        paragraphs: [
          `Marketers deliberately used **older children and aspirational images** to influence younger ones.`,
          `Susan Linn describes this as **"aspirational marketing"**: encouraging younger children to want the trappings of an older identity before they are emotionally ready for it.`,
        ],
      },
      {
        heading: "\"Why Don't I Have What Everyone Else Has?\"",
        paragraphs: [
          `A child sees something. Other children have it. An advertisement makes it desirable. So they ask their parents.`,
          `But parents don't have unlimited incomes. The market can keep expanding what children are encouraged to want, **even when family incomes cannot keep pace**.`,
        ],
        quote: "Not just \"I don't have it.\" But \"Why don't I have what everyone else has?\"",
        figures: [{ src: "/stories/childhood-07.jpg" }],
      },
      {
        heading: "The Pressure Falls on Parents, the Comparison on Children",
        paragraphs: [
          `Commercialisation can make **economic differences more visible** to children.`,
          `A family may provide a loving home, a good education and everything they can reasonably afford, yet still struggle to match the lifestyle that advertising and popular culture present as desirable.`,
          `Research has linked commercial culture and materialistic values with **family stress, parent–child conflict and unhappiness**.`,
          `The pressure falls on parents, but **children experience it as comparison**.`,
        ],
        figures: [{ src: "/stories/childhood-08.jpg" }],
      },
      {
        heading: "Sharing Instead of Owning",
        paragraphs: [
          `Many children experienced things **through friends rather than ownership**. One child had a kitchen set. Another had the comics. Someone had a video game. Everyone gathered at the house with the television.`,
          `Sharing allowed children to **participate without every family having to buy everything**.`,
          `Today, when products increasingly become **markers of identity**, simply sharing the experience may not always feel enough.`,
        ],
        figures: [{ src: "/stories/childhood-09.jpg" }],
      },
      {
        heading: "Even Boredom Had Value",
        paragraphs: [`"I'm bored" often meant:`],
        list: [`Go outside.`, `Make something.`, `Invent a game.`],
        figures: [{ src: "/stories/childhood-10.jpg" }],
      },
      {
        heading: "Time Without a Product Attached",
        paragraphs: [
          `Children had more opportunities to fill time **without a product or platform directing their attention**.`,
          `Creative play matters because it supports **learning, creativity, problem-solving** and children's ability to make meaning of their experiences.`,
        ],
      },
      {
        heading: "Not an Idyllic Time",
        paragraphs: [
          `The '90s were hardly an equal or idyllic time. Many children faced **poverty, unsafe spaces, discrimination and limited opportunities**.`,
          `The point is narrower. Commercial culture occupied less of childhood, and many ordinary pleasures remained **inexpensive, shared and locally created**.`,
          `That is the part worth examining — before we turn nostalgia into a claim that everything was better.`,
        ],
        figures: [{ src: "/stories/childhood-11.jpg" }],
      },
      {
        heading: "What We Can Still Protect",
        paragraphs: [
          `We cannot, and probably should not, recreate the '90s. But we can protect some of what made childhood **less dependent on consumption**. Children need:`,
        ],
        list: [
          `**time to play** without instructions`,
          `**places to spend time outdoors**`,
          `**opportunities to create** rather than consume`,
          `**relationships** that don't depend on what they own`,
        ],
        figures: [{ src: "/stories/childhood-12.jpg" }],
      },
      {
        heading: "What the Nostalgia Is Really About",
        paragraphs: [
          `These things don't have to be expensive to be valuable.`,
          `Perhaps our nostalgia isn't really about Doordarshan, cassette tapes, cricket in empty plots or old school photographs. It is about growing up at a time when **many of the things that made childhood enjoyable didn't need to be bought**.`,
          `You could play, belong, create and spend time with others without constantly measuring yourself against what the market had to offer.`,
          `Maybe that's **the part of that childhood we should try to preserve**.`,
        ],
        figures: [{ src: "/stories/childhood-13.jpg" }],
      },
    ],
  },
  {
    id: 14,
    slug: "climate-week-flight-emissions",
    title: "Almost 80,000 People Flew to New York to Talk About Climate Change",
    dek: "Their flights to Climate Week NYC could emit 220,000 tonnes of CO₂e. Would cancelling the event itself be a climate action?",
    tag: "Climate & Power",
    cover: "/stories/climate-week-cover.jpg",
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "5 min read",
    publishedAt: "2026-09-28",
    sections: [
      {
        heading: "Eighteen Climate Weeks Later, the CO₂ Curve Still Has Not Got the Memo",
        paragraphs: [
          `Climate Week began in 2009, when the air held about **387 parts per million** of CO₂. By 2024 it held about **425**. In 2025, fossil fuel emissions hit **another record high**.`,
          `The week keeps growing. So does the curve. Every dot is a year that had a Climate Week.`,
        ],
        figures: [
          {
            src: "/stories/climate-week-02.jpg",
            caption: "CO₂ in the air, 2009–2024. Data from NOAA Mauna Loa annual means, Global Carbon Project 2025, Climate Group.",
            alt: "Line chart of CO₂ in the air in parts per million, rising every year from about 387 in 2009 to about 425 in 2024.",
            width: 1080,
            height: 540,
          },
        ],
      },
      {
        heading: "Saving the Planet Now Requires Everyone Who Can Afford the Flight",
        paragraphs: [
          `Organisers say Climate Week draws **over 100,000 people**. Say 8 in 10 fly in. That makes **80,000 flyers**. Here is what their return trips add up to.`,
          `Change a few guesses and you land **between 200,000 and 235,000 tonnes**.`,
        ],
        table: {
          title: "Estimated emissions from flights to Climate Week NYC",
          columns: ["Where flyers come from", "Tonnes of CO₂e"],
          rows: [
            ["North America", "20,000"],
            ["Europe", "81,000"],
            ["Asia, Africa, Latin America", "99,000"],
            ["Making the jet fuel", "33,000"],
            ["**Total**", "**≈ 233,000**"],
          ],
          highlightRows: [4],
          source: "UK DEFRA 2025 flight factors with contrail effects. Return trips of about 4,000 km, 12,000 km and 22,000 km. One in four long-haul flyers in business class, about 2.9 times the emissions per seat. Private jets not included.",
        },
      },
      {
        heading: "What One Week in New York Looks Like for Common People",
        paragraphs: [],
        figures: [
          {
            src: "/stories/climate-week-04.jpg",
            caption: "Data from Our World in Data (India, 2024) and Communications Sustainability, Nature Portfolio (2026).",
            alt: "100,000 Indians would need a whole year to emit what these flights emit in one week; the average Indian emits about 2.2 tonnes of CO₂ a year. 3 times the flight emissions of every government delegate at COP29 in Baku, which came to 76,931 tonnes; the unofficial week now outflies the official summit. 2.75 tonnes per flyer, on average: more than an average Indian emits in a year, spent on one week of panels.",
            width: 1080,
            height: 835,
          },
        ],
      },
      {
        heading: "And for Those Who Find Airports Tiring",
        paragraphs: [
          `Only about **256,000 people** on Earth fly private. That is 0.003% of humanity.`,
          `A private jet emits **10 to 14 times more CO₂** per passenger than a regular airliner. An average Indian needs nearly 14 years to emit that much.`,
          `**Jeff Bezos flew by private jet to COP26**, the UN Climate Change Conference. Aviation data compiled by WingX found that **118 business jets flew into Glasgow and Edinburgh** around the beginning of COP26, with their combined emissions estimated to exceed 1,400 tonnes of CO₂. At COP27, researchers counted around 315 private jet journeys.`,
        ],
        figures: [
          {
            src: "/stories/climate-week-05.jpg",
            caption: "Data from Institute for Policy Studies, High Flyers 2026, and Bon Pote.",
            alt: "A private jet takes off while a puzzled figure thinks: \"Surprise!! Climate Week NY does not publish its private jet count.\"",
            width: 1080,
            height: 360,
          },
        ],
      },
      {
        heading: "The Price of a Seat at the Table",
        paragraphs: [
          `Want a seat inside The Hub Live, the flagship summit? **$1,100 per person**, by application, two people per organisation.`,
          `**Sponsors talk for free. NGOs pay a late fee to talk about the planet.**`,
        ],
        table: {
          title: "Official Climate Week NYC 2026 event listing fees",
          columns: ["Who is listing", "By 7 August", "From 8 August"],
          rows: [
            ["Companies", "$600", "$1,200"],
            ["NGOs and nonprofits", "$0, donation requested (no travel & stay)", "$300"],
            ["Sponsors and partners", "$0", "$0"],
          ],
          highlightRows: [2],
          source: "Climate Week NYC 2026 terms and conditions and attend page, Emitree event guide",
        },
      },
      {
        heading: "Some Cannot Buy a Seat at Any Price",
        paragraphs: [],
        list: [
          `Since 1 January 2026, the US blocks visitor visas for people from **39 countries**, including Haiti, Chad, Niger, Somalia, Sudan, Zambia and the Pacific island of Tonga. They live the climate crisis. They cannot come and discuss it.`,
          `At the UN Indigenous forum in New York this April, **Indigenous delegates reported visa denials** and open hostility. Some never made it.`,
          `The rest face hotel rooms at **$550 or more a night**. Climate Week offers no hotel blocks.`,
        ],
        figures: [
          {
            src: "/stories/climate-week-07.jpg",
            caption: "Data from US Presidential Proclamation 10998, Council on Foreign Relations, Grist (April 2026), C&EN (September 2026), Climate Week NYC FAQ.",
            alt: "A passport stamped \"Visa refused\".",
            width: 1080,
            height: 300,
          },
        ],
      },
      {
        heading: "The Bigger Questions",
        paragraphs: [
          `But perhaps the bigger questions are not about the 220,000 tonnes alone.`,
          `**What is the carbon footprint of the conference itself? Who gets access, and who gets priced out? Which nonprofits can afford to be part of it? How much of the agenda is shaped by the corporations funding it?**`,
          `And after all those flights, panels and pledges, what measurable change is actually left behind, when the climate crisis is getting worse by the day?`,
        ],
        figures: [{ src: "/stories/climate-week-08.jpg", alt: "", width: 1080, height: 370 }],
      },
    ],
  },
  {
    id: 15,
    slug: "philanthropy-boom-inequality",
    title: "India's Super-Rich Uncles Are Giving More Than Ever. Why Is That Bad News?",
    dek: "Hold the applause for a minute. A philanthropy boom built on wealth piling up at the top is a symptom of inequality, not a cure for it.",
    tag: "Philanthropy & Inequality",
    cover: "/stories/philanthropy-cover.jpg",
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "5 min read",
    publishedAt: "2026-10-10",
    sections: [
      {
        heading: "Donations by India's Super-Rich in FY 2025",
        paragraphs: [],
        table: {
          title: "India's biggest donors, FY 2025",
          columns: ["Donor", "Cause · Company", "Donated"],
          rows: [
            ["Shiv Nadar & family", "Education · HCL Technologies", "**₹2,708 crore**"],
            ["Mukesh Ambani & family", "Education · Reliance Industries", "₹626 crore"],
            ["Bajaj family", "Education · Bajaj Group", "₹446 crore"],
            ["Kumar Mangalam Birla & family", "Healthcare · Aditya Birla", "₹440 crore"],
            ["Gautam Adani & family", "Education · Adani Group", "₹386 crore"],
            ["Nandan Nilekani", "Education · Infosys co-founder", "₹365 crore"],
          ],
          highlightRows: [0],
          source: "EdelGive Hurun India Philanthropy List 2025",
        },
      },
      {
        heading: "And the Sector Claps",
        paragraphs: [
          `Every year, a new philanthropy report comes out. Giving is growing. The rich are generous. Families are stepping up.`,
          `And the sector claps.`,
          `**But nobody asks where the money came from.**`,
        ],
        list: [
          `**192 Indians** donated at least ₹5 crore in 2025.`,
          `**₹10,380 crore** was the total donation in 2025, up **85%** compared with three years ago.`,
        ],
      },
      {
        heading: "Faster Than Anyone Else's Giving",
        paragraphs: [
          `This year's India Philanthropy Report, by Bain & Company and Dasra, says giving by India's super-rich, people worth over ₹1,000 crore, will grow **about 25% every single year**. Faster than anyone else's giving.`,
          `Sounds like great news, right?`,
          `**But have you thought about why it is growing so fast?**`,
        ],
      },
      {
        heading: "India Has Doubled Its Multi-Millionaires in Five Years",
        paragraphs: [
          `In just the last five years, India has gone from **about 800** people worth more than ₹1,000 crore to **about 1,700**. Each figure below is 100 of them.`,
          `That isn't generosity growing. **That's wealth piling up at the top.**`,
        ],
        figures: [
          {
            src: "/stories/philanthropy-millionaires.jpg",
            caption: "Data from India Philanthropy Report 2026, Bain & Company and Dasra. Approximate counts for FY20 and FY25.",
            alt: "Icon chart: 8 figures for about 800 multi-millionaires in FY20, and 17 figures for about 1,700 multi-millionaires in FY25. Each figure is 100 people worth more than ₹1,000 crore.",
            width: 1080,
            height: 650,
          },
        ],
      },
      {
        heading: "A Symptom, Not a Success Story",
        paragraphs: [],
        quote: "When the rich get richer, their giving goes up too. That's a symptom, not a success story. So what is it a symptom of?",
      },
      {
        heading: "Imagine India Is 100 People Who Own ₹100 Between Them",
        paragraphs: [`Here's how that ₹100 is actually shared.`],
        table: {
          title: "If India were 100 people sharing ₹100",
          columns: ["Who", "What they own"],
          rows: [
            ["The richest 10 people", "**₹65**"],
            ["The 40 in the middle", "₹29"],
            ["The poorest 50 people", "₹6, shared between all of them"],
          ],
          highlightRows: [0],
          source: "World Inequality Report 2026, India country sheet. Shares of national wealth, 2024, rounded.",
        },
      },
      {
        heading: "And It Wasn't Always Like This",
        paragraphs: [
          `In 1980, the richest 10% took about **a third** of India's income. Today they take **more than half**.`,
          `The gap between the rich and poor is widening, and the philanthropy boom sits right on top of this curve.`,
        ],
        figures: [
          {
            src: "/stories/philanthropy-inequality-curve.jpg",
            caption: "Share of India's income, 1900–2024. Data from World Inequality Report 2026, India Figure 1. Values traced from the published chart.",
            alt: "Line chart of India's income shares from 1900 to 2024. The richest 10% fall from about 50% to a low near 31% around 1980, then climb to about 58%. The poorest 50% peak near 23% around 1980 and fall to about 15%.",
            width: 1080,
            height: 555,
          },
        ],
      },
      {
        heading: "The Very Thing the Social Sector Exists to Reduce",
        paragraphs: [
          `**Growing philanthropy is a symptom of growing inequality, the very thing the social sector exists to reduce.**`,
          `But here we are, seeing philanthropy reports celebrate giving simply because it means the social sector will have more money to spend.`,
        ],
      },
      {
        heading: "Who Really Pays for India's Schools, Hospitals and Rations?",
        paragraphs: [
          `Out of every ₹100 spent on them, **₹95 is public money. Your taxes.** Just **₹5** comes from all private giving put together.`,
          `The rich add the garnish and take the credit. Ordinary taxpayers pay for the meal.`,
        ],
        table: {
          title: "Out of every ₹100 spent on India's social sector",
          columns: ["Who pays", "Share"],
          rows: [
            ["Public money (your taxes)", "**₹95**"],
            ["All private giving put together", "₹5"],
          ],
          highlightRows: [0],
          source: "India Philanthropy Report 2026, Bain & Company and Dasra. Social sector funding, FY25.",
        },
      },
      {
        heading: "The Math Nobody Talks About at the Philanthropy Summits",
        paragraphs: [
          `Imagine everything India's **350+ billionaires** own is just **₹100**.`,
        ],
        table: {
          title: "If billionaire wealth were ₹100",
          columns: ["What it adds up to", "Out of ₹100"],
          rows: [
            ["Closing India's whole social sector funding gap would cost", "**less than ₹10**"],
            ["A 2% tax on that wealth would raise", "**₹2**"],
            ["Everything India's private donors give in a year", "**86 paise**"],
          ],
          highlightRows: [2],
          source: "India Philanthropy Report 2026, Bain & Company and Dasra. Gap ₹16 lakh crore, private giving ₹1.43 lakh crore, billionaire wealth ₹167 lakh crore. The 2% tax is a WokeOnPaper illustration.",
        },
      },
      {
        heading: "The Money Already Exists",
        paragraphs: [
          `The money to fix India's biggest gaps already exists. It sits with a few hundred billionaires. **A small 2% tax on their wealth would bring in more than all of India's donors give in a whole year.**`,
          `Yet we're asked to celebrate when they give back 86 paise out of every ₹100.`,
        ],
      },
      {
        heading: "Another Layer of Inequality",
        paragraphs: [
          `As giving grows and CSR regulations decide where funding flows, it is creating another layer of inequality.`,
          `**One state gets seven times more CSR money than eleven states put together.**`,
        ],
        figures: [
          {
            src: "/stories/philanthropy-csr-states.jpg",
            caption: "CSR spending, FY 2023-24. Data from the Ministry of Corporate Affairs statement to Parliament.",
            alt: "Two circles: a small one for ₹818 crore shared by eleven states, and a much larger one for ₹6,066 crore to Maharashtra.",
            width: 1080,
            height: 700,
          },
        ],
      },
      {
        heading: "More Giving Isn't the Goal. Less Need for It Is.",
        paragraphs: [
          `**Fund public systems. Tax extreme wealth. Pay workers fairly.** That's how a country stops depending on charity.`,
        ],
        quote: "A sector that celebrates billionaires can't also claim to fight inequality.",
      },
    ],
  },
  {
    id: 16,
    slug: "missing-advocacy",
    title: "Help the Poor, but Don't Ask Why They're Poor",
    dek: "Why is advocacy missing from the social sector? Service delivery gets praised and funded. Organisations that question power get a very different welcome.",
    tag: "Advocacy & Civic Space",
    cover: "/stories/advocacy-cover.jpg",
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "6 min read",
    publishedAt: "2026-10-20",
    sections: [
      {
        heading: "The Treatment of NGOs Has Changed Over the Last Decade",
        paragraphs: [
          `Organisations focused on service delivery, like sanitation, education, healthcare and disaster response, are praised and welcomed. Especially when they align with government programmes.`,
          `**Organisations that question power get a very different welcome.**`,
          `Helping or organising? Guess which one gets funded.`,
        ],
      },
      {
        heading: "The 'Good NGO' vs 'Bad NGO' Divide",
        paragraphs: [],
        table: {
          title: "How the line gets drawn",
          textColumns: true,
          columns: ["The 'good NGO'", "The 'bad NGO'"],
          rows: [
            ["Fills the service delivery gaps where the government is absent", "Works with Dalits, Adivasis, Muslims, LGBTQ+ and other excluded groups"],
            ["Avoids questioning policy or structural inequality", "Focuses on rights, advocacy and dissent"],
            ["Aligns with government schemes", "Challenges state actions and exposes unlawful practices"],
            ["Is seen as helping, not organising", "Speaks of justice, equity and accountability"],
          ],
        },
        quote: "The line is drawn less by legality and more by political alignment.",
      },
      {
        heading: "A Saint or a Communist",
        paragraphs: [
          `NGOs today respond to suffering, but **rarely question the systems that cause it.**`,
        ],
        quote: "When I give food to the poor, they call me a saint. When I ask why the poor have no food, they call me a communist.",
        quoteAttribution: "Dom Hélder Câmara, Archbishop of Olinda and Recife, Brazil",
      },
      {
        heading: "CSR Money Funds Helping, Not Organising",
        paragraphs: [
          `**₹40,794 crore** was spent on CSR in FY25, a record high.`,
          `**Service delivery fits the CSR list neatly. Rights, advocacy and dissent do not.** A CSIP Ashoka study found that rights work in India runs almost entirely on private philanthropy, not CSR or government money.`,
        ],
        table: {
          title: "Where CSR money went in FY25",
          columns: ["Area", "₹ crore"],
          rows: [
            ["Education", "13,877"],
            ["Healthcare", "8,531"],
            ["Everything else", "18,386"],
            ["**Total**", "**40,794**"],
          ],
          highlightRows: [3],
          source: "Bharat CSR Performance Report 2026, CSIP Ashoka University.",
        },
      },
      {
        heading: "Funders Pay for Outputs, Not for Advocacy",
        paragraphs: [
          `Advocacy is not just an NGO's responsibility. When funding work that challenges government policies carries risks, **those risks should not be borne by NGOs alone.**`,
        ],
        list: [
          `**83%** of Indian NGOs cannot pay for the core functions that keep them resilient.`,
          `**5 to 15%** is the indirect cost cap many funders set. Less than half of what NGOs need. (Data from The Bridgespan Group, Pay What It Takes India research.)`,
        ],
        quote: "Funders and corporates must share the responsibility of backing advocacy, even when it means supporting work that those in power may not welcome.",
      },
      {
        heading: "Then Came the FCRA Squeeze",
        paragraphs: [
          `**16,000+** civil society organisations lost their FCRA licence between 2015 and 2024, as per Home Ministry data.`,
        ],
        list: [
          `**The 2020 amendment** capped admin spending at 20% and banned passing foreign grants on to smaller, grassroots groups.`,
          `**Rated 'repressed':** India's civic space rating from CIVICUS Monitor since 2019. Added to its watchlist in July 2026.`,
        ],
        figures: [
          {
            src: "/stories/advocacy-fcra-cartoon.jpg",
            caption: "Data from MHA via The Tribune, CIVICUS Monitor.",
            alt: "Cartoon: a smiling politician holds a sheet marked \"Electoral Bonds\" and a money bag marked \"PM Cares\", saying \"Let me secure my foreign funds...\", while a page marked \"Foreign funds for NGOs\" is swept away.",
            width: 1080,
            height: 500,
          },
        ],
      },
      {
        heading: "So What Counts as Acceptable Civil Society Work Now?",
        paragraphs: [],
        table: {
          title: "After the FCRA crackdown",
          textColumns: true,
          columns: ["Still funded", "Disappearing"],
          rows: [
            ["Service delivery", "Human rights work"],
            ["Work aligned with government schemes", "Defending democratic freedoms"],
            ["Safe, apolitical themes", "Policy advocacy and dissent"],
          ],
          source: "Deccan Herald analysis of funding after the FCRA crackdown.",
        },
        quote: "The government didn't ban advocacy. They just made it unaffordable.",
      },
      {
        heading: "NGOs Have Turned Structural Inequality Into Development Jargon",
        paragraphs: [
          `Anthropologist James Ferguson called development an **anti-politics machine**. It turns questions of power into technical problems.`,
        ],
        table: {
          title: "The problem, and what the proposal calls it",
          textColumns: true,
          columns: ["The problem", "The jargon"],
          rows: [
            ["Hunger", "Nutrition intervention"],
            ["Forced displacement", "Rehabilitation package"],
            ["Caste exclusion", "Inclusion metric"],
            ["Unpaid wages", "Livelihood linkage"],
          ],
        },
        quote: "Once the problem becomes technical, nobody has to be held accountable.",
      },
      {
        heading: "People Saw This Coming",
        paragraphs: [
          `The dangers of turning social change into a funded, managed and professionalised industry were named long ago.`,
        ],
        list: [
          `**Arundhati Roy** warned in 2004 about the NGO-isation of resistance, where public anger gets turned into funded, polite projects.`,
          `**INCITE!**, in their 2007 book The Revolution Will Not Be Funded, named the non-profit industrial complex, where movements end up managed by funders.`,
          `**Anand Giridharadas**, author of Winners Take All (2018), tells how elites fund change that never threatens their own position.`,
        ],
      },
      {
        heading: "Every Right We Celebrate Came From Organising",
        paragraphs: [
          `Not from becoming a delivery arm of government.`,
        ],
        list: [
          `**RTI Act 2005** grew out of MKSS public hearings in Rajasthan led by Aruna Roy, Nikhil Dey and Shankar Singh.`,
          `**NREGA 2005** was pushed by workers' movements and campaigners demanding a legal right to work. (Now replaced by the VB–G RAM G Act, 2025, which came into force on 1 July 2026.)`,
          `**Food Security Act 2013** followed the Right to Food campaign and the PUCL case in the Supreme Court.`,
        ],
        quote: "When NGOs provide essential services like education, healthcare and livelihoods, they act as a sponge, absorbing public pressure on the government to improve its own services.",
      },
      {
        heading: "So What's the Solution? Bringing Advocacy Back",
        paragraphs: [
          `Remember what Lalu Ji once told Mamata Didi during a parliamentary debate over the Railways Ministry? When Mamata Didi said, "Humne nahi maanga tha" (We didn't ask for it), Lalu Ji replied:`,
        ],
        figures: [
          {
            src: "/stories/advocacy-nahi-manga.jpg",
            alt: "Lalu Prasad Yadav in Parliament, with a speech bubble: \"Nahi manga tha, toh nahi milega.\" Beside him: \"If you didn't ask for it, you won't get it now or ever. The lesson is, you need to ask.\"",
            width: 960,
            height: 350,
          },
        ],
      },
      {
        heading: "If You Are an NGO",
        paragraphs: [
          `**Proactively include advocacy in funding proposals** and negotiate with donors to allocate even a modest share of the budget to it, despite potential resistance.`,
        ],
      },
      {
        heading: "And If You Are a Funder or Donor",
        paragraphs: [
          `Remember what Gandhi tells Munna in Lage Raho Munna Bhai?`,
        ],
        figures: [
          {
            src: "/stories/advocacy-munna-bhai.jpg",
            alt: "Gandhi from Lage Raho Munna Bhai, with a speech bubble: \"Jis raah pe tum chal rahe ho beta, ek din buri tarah phasoge...\" Beside him: \"Funders and donors, you are on the wrong path if you are just funding service delivery.\"",
            width: 960,
            height: 440,
          },
        ],
      },
      {
        heading: "Funding Only Delivery Can Do More Harm Than Good",
        paragraphs: [
          `If you support NGOs only to deliver programmes and refuse to fund advocacy, **you risk doing more harm than good.** Your money may reach the communities an NGO directly works with, but advocacy can change policies and systems that affect millions.`,
        ],
      },
      {
        heading: "Service Delivery Feeds People. Advocacy Asks Why They Are Hungry.",
        paragraphs: [
          `The sector needs both. **Right now it is only allowed one.**`,
          `Sources: Bharat CSR Performance Report 2026, The Bridgespan Group, MHA data via The Tribune, CIVICUS Monitor, CSIP Ashoka University, Deccan Herald, James Ferguson (1990), INCITE! (2007).`,
        ],
      },
    ],
  },
  {
    id: 17,
    slug: "pay-parity",
    title: "The Closer You Are to the Ground, the Less You Get Paid",
    dek: "Why does a social sector job pay ₹2 LPA in Jharkhand and ₹8 LPA in Delhi? Kaam wahi, daam wahi.",
    tag: "Workers & Pay",
    cover: "/stories/pay-parity-cover.jpg",
    author: "Social Sector Majdoor Union",
    authorHandle: "wokeonpaper",
    readTime: "6 min read",
    publishedAt: "2026-10-30",
    sections: [
      {
        heading: "Meet Sunita and Arjun. They Work on the Same Project.",
        paragraphs: [
          `Sunita is a field coordinator in Gumla, Jharkhand. She earns **₹18,000 a month**. Arjun is a programme associate in New Delhi. He earns **₹64,000 a month**.`,
          `**Arjun earns about 3.5 times what Sunita does.**`,
          `Who is closer to the problem? Who gets paid for it?`,
        ],
        figures: [
          {
            src: "/stories/pay-parity-sunita-arjun.jpg",
            caption: "Sunita and Arjun are illustrative. Their pay is based on job portal data from Indeed and Glassdoor, 2025 to 2026.",
            alt: "Two cards. Sunita, Field Coordinator, Gumla, Jharkhand: walks to 30 villages a week, speaks Kurukh, Sadri and Hindi, knows every family by name. Arjun, Programme Associate, New Delhi: turns Sunita's field notes into donor reports; fluent English, well known college, great on Zoom.",
            width: 1080,
            height: 630,
          },
        ],
      },
      {
        heading: "What the Job Portals Show",
        paragraphs: [
          `**A field coordinator in Jharkhand earns less than the average salaried man in India.** A programme associate in Delhi earns roughly three to three and a half times more.`,
          `Titles differ and portal data is self-reported, but the pattern repeats across portals.`,
        ],
        figures: [
          {
            src: "/stories/pay-parity-portals.jpg",
            caption: "Monthly pay, in ₹. Data from Indeed (Jharkhand field coordinator, Delhi programme associate), Glassdoor New Delhi median, PLFS Annual Report 2025, MoSPI.",
            alt: "Bar chart of monthly pay: field coordinator, Jharkhand ₹18,000; average salaried man, India ₹24,217; programme associate, Delhi ₹50,393; programme associate, New Delhi ₹64,167.",
            width: 1080,
            height: 490,
          },
        ],
      },
      {
        heading: "“But Delhi Is Expensive, Na?”",
        paragraphs: [
          `Fair. Arjun pays more rent than Sunita. So use the government's own yardstick. Under the 7th Pay Commission, the same central government post gets **30% of basic pay as HRA in Delhi and 10% in a small town**. The city premium is 20% of basic pay, not 200%.`,
        ],
        table: {
          title: "Now let's be generous",
          columns: ["Step", "Monthly pay"],
          rows: [
            ["Arjun in Delhi", "₹64,167"],
            ["Minus 30% for rent, travel, everything", "− ₹19,250"],
            ["**Still on the table**", "**₹44,917**"],
            ["Sunita in Gumla", "₹18,000"],
          ],
          highlightRows: [2],
          source: "HRA rates from Ministry of Finance OM on 7th CPC, revised when DA crossed 50%. The 30% cut is a WokeOnPaper illustration.",
        },
        quote: "₹44,917 vs Sunita's ₹18,000. Still 2.5 times more. Rent explains part of the gap. It doesn't explain the rest.",
      },
      {
        heading: "To Be or Not to Be Grounded?",
        paragraphs: [
          `The logic is simple. In the hierarchy of the development sector, **the further you are from the ground, the more you have.**`,
        ],
        list: [
          `**Better pay.** The further you are from the ground, the better you're paid. The job portal data says so.`,
          `**Better networking status.** Sector events, meetups, panels and dinners happen in cities. Sunita in Gumla rarely makes it into the room.`,
          `**A faster climb up the career ladder.** Networks and visibility get you promoted. Field work is visible. Field workers, not so much.`,
          `**Better work-life balance.** Movies, cafes, yoga classes, live events. Who is more likely to enjoy them, Sunita in Gumla or Arjun in Delhi? You know the answer.`,
        ],
        quote: "Ironically, the ground is where the work is.",
      },
      {
        heading: "Is It the Degree, or the Name on It?",
        paragraphs: [
          `Economist Sheetal Sekhri compared students just above and just below the cutoff for India's elite public colleges. They had the **same** exit test scores at graduation. Yet the elite college graduates earned **higher** salaries.`,
          `**The development sector has its own prestige economy.** Institutions such as Ashoka University, ISDM, Delhi School of Social Work, TISS and others provide influential networks, professional language and sectoral legitimacy. These advantages can improve access to better-paid metropolitan roles.`,
          `Practitioners with comparable skills may face unequal opportunities. Not because they contribute less, but because their credentials carry different market value.`,
          `Source: Sekhri (2020), Prestige Matters, American Economic Journal: Applied Economics.`,
        ],
        quote: "Same marks. Different networks. Different pay.",
      },
      {
        heading: "And Then, the Surname",
        paragraphs: [
          `Same education, same experience, different pay. Oxfam India's Discrimination Report 2022 used government survey data to measure how much of the gap is plain discrimination.`,
        ],
        table: {
          title: "Mean monthly income, 2019-20",
          columns: ["Group", "Income"],
          rows: [
            ["General category", "₹20,346"],
            ["SC and ST", "₹15,312"],
          ],
          source: "Oxfam India, India Discrimination Report 2022, using PLFS 2019-20 and NSS 2004-05 data.",
        },
        list: [
          `**79%** of the earnings gap for urban SC and ST casual workers is down to discrimination.`,
          `**68%** of the salaried job gap for urban Muslims is discrimination, up from 59% in 2004-05.`,
        ],
        quote: "The sector hires from the same market. Why would it be any different?",
      },
      {
        heading: "“But You're Not Here for the Money, Right?”",
        paragraphs: [
          `The sector's favourite line has a name in research. Psychologists call it **passion exploitation**.`,
          `**8 studies. 2,400+ people.** People judged it more acceptable to make passionate workers do extra, unpaid and even demeaning work than workers who were not seen as passionate. Passion became the licence for poor treatment.`,
          `In the social sector, some of the most passionate people are those from the communities themselves. **Who has a greater stake in change than those who live with the consequences of inequality every day?**`,
          `Yet, they are often the very people asked to settle for less.`,
          `Source: Kim, Campbell, Shepherd and Kay (2020), Journal of Personality and Social Psychology.`,
        ],
        quote: "Passion doesn't pay rent. Not in Ranchi, not in Delhi.",
      },
      {
        heading: "At the Very Bottom, They're Not Even Called Workers",
        paragraphs: [
          `**₹3,500 a month.** That is the central government's fixed incentive for an ASHA, India's frontline health activist. It was raised from ₹2,000 in 2025, the first hike in 18 years, for over 10 lakh women.`,
          `**One month of Arjun's pay equals 18 months of an ASHA's fixed incentive.**`,
          `ASHAs also earn task-based incentives and state top-ups. They are still classed as honorary volunteers, not employees.`,
          `Data from Ministry of Health replies in Parliament, 2025. Ratio uses the Glassdoor New Delhi median.`,
        ],
      },
      {
        heading: "The Pay Ladder Looks a Lot Like the Caste and Class Ladder",
        paragraphs: [
          `Field teams like Sunita's are often Adivasi, Dalit, local and first-generation graduates. Headquarters are often metro, English-speaking and elite college. **The pay ladder often mirrors the caste and class ladder.**`,
        ],
        list: [
          `**70%** of NGOs led by Dalit, Bahujan or Adivasi leaders had no operating surplus in three years, against 45% of other NGOs.`,
          `**5%** of funders track who leads the organisations serving marginalised communities.`,
        ],
        quote: "The social sector reproduces the very hierarchy it exists to dismantle.",
      },
      {
        heading: "So What's the Fix? Pay Parity, Backed by Policy and Practice",
        paragraphs: [],
        list: [
          `**If you fund:** treat field staff salaries as core programme costs, not merely project expenses. When grants allocate too little for operational costs, organisations struggle to pay the people doing the actual work. Ask grantees to disclose pay ratios, alongside beneficiary numbers, to understand how resources are distributed.`,
          `**If you run an NGO:** publish salary bands in every job posting to make compensation transparent. Set pay ratios between the highest- and lowest-paid employees to limit disparities. Recognise local language skills and lived experience as professional qualifications, and pay for them accordingly.`,
        ],
      },
      {
        heading: "Kaam Wahi. Daam Wahi.",
        paragraphs: [
          `Same work. Same pay.`,
          `**A sector that pays more the further you get from the ground cannot credibly claim to fight inequality.**`,
          `Sources: Indeed and Glassdoor salary data (2023 to 2026), PLFS Annual Report 2025 (MoSPI), Ministry of Finance HRA orders under the 7th CPC, Sekhri 2020, Oxfam India Discrimination Report 2022, Kim et al. 2020, The Bridgespan Group PWIT India (2021, 2022), Ministry of Health replies in Parliament 2025. Pay ratio examples from Nonprofit Quarterly and FoodShare Toronto.`,
        ],
        figures: [
          {
            src: "/stories/pay-parity-protest.jpg",
            alt: "Silhouetted protesters holding placards reading \"Same work, same pay\", \"Kaam wahi, daam wahi\" and \"Equal pay, fair pay\".",
            width: 520,
            height: 345,
          },
        ],
      },
    ],
  },
]

// Newest first; undated stories go last.
export const stories: Story[] = [...allStories].sort((a, b) =>
  (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "")
)

export function formatStoryDate(date: string) {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}
