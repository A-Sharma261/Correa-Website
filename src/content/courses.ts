import { pathways, strands } from './training';

const slugs = ['ai-literacy', 'agentic-systems', 'governance-and-ethics', 'observability'];
const codes = ['AIL', 'AMS', 'GEP', 'OTD'];
const strandDescriptions = [
  'Explore AI literacy courses for educators, from safe first use and verification to classroom application and curriculum design.',
  'Explore agentic AI training for education, including human oversight, multi-agent tutoring and source-grounded research workflows.',
  'Explore AI governance training for education leaders, from responsible adoption and ethical impact assessment to institutional auditing.',
  'Explore AI observability training for education teams, covering monitoring, agent evaluation and scalable infrastructure planning.',
];
const progressionNotes = [
  'Start with prompting and verification, apply those skills to classroom materials and feedback, then examine curriculum and assessment design.',
  'Start with agent goals and boundaries, move into tutoring workflows with multiple agents, then apply verification and provenance checks to research.',
  'Start with responsible adoption and decision rights, progress to ethical impact assessment, then examine institutional audit and assurance.',
  'Start with monitoring and alerts, move into evaluation and tracing for education agents, then plan infrastructure capacity, cost and resilience.',
];

export const strandPages = strands.map((strand, index) => ({
  ...strand,
  code: codes[index],
  slug: slugs[index],
  href: '/training-strands/' + slugs[index] + '/',
  metaDescription: strandDescriptions[index],
  progression: progressionNotes[index],
}));

export const catalogueFacets = {
  sector: { schools: 'Schools', vet: 'Vocational education (VET)', university: 'Universities' },
  role: {
    educator: 'Educators and trainers',
    leadership: 'Education and institutional leaders',
    curriculum: 'Curriculum and learning design',
    research: 'Researchers and research support',
    governance: 'Policy, governance and assurance',
    technology: 'IT and education technology',
    support: 'Professional and learner support',
  },
  mode: { online: 'Online', 'face-to-face': 'Face-to-face', blended: 'Blended', 'to-be-confirmed': 'To be confirmed' },
} as const;

export type CourseFacets = {
  [Key in keyof typeof catalogueFacets]: readonly (keyof (typeof catalogueFacets)[Key])[];
};

export interface CourseContent {
  facets: CourseFacets;
  code: string;
  title: string;
  description: string;
  overview: string;
  audience: string;
  prerequisites: string;
  duration: string;
  delivery: string;
  outcomes: string;
  activities: string;
  evidence: string;
  resources: string;
  progression: string[];
}

const courseContent: CourseContent[] = [
  {
    "code": "AIL-101",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['educator', 'leadership', 'support'],
      mode: ['online', 'face-to-face'],
    },
    "title": "AI Literacy 101: Foundations for Educators",
    "description": "Build foundational AI literacy for education through safe first use, practical prompting and verification of AI outputs.",
    "overview": "A non-technical introduction to AI, generative AI and large language models for everyday education work.",
    "audience": "School teachers, VET trainers, university lecturers, professional staff and education leaders.",
    "prerequisites": "Basic computer literacy. No previous AI experience required.",
    "duration": "1 day, 6 contact hours",
    "delivery": "Live online or face-to-face workshop",
    "outcomes": "Distinguish generation from search, refine practical prompts and recognise errors, privacy risks and bias.",
    "activities": "Compare prompts, check generated claims and try lesson-planning and administrative tasks in a supervised setting.",
    "evidence": "A one-week productivity plan with five prompts, verification steps and a responsible-use boundary.",
    "resources": "Educator prompt guide, verification checklist and supervised practice environment.",
    "progression": [
      "AIL-201",
      "GEP-101"
    ]
  },
  {
    "code": "AIL-201",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['educator'],
      mode: ['blended'],
    },
    "title": "Generative AI in the Classroom",
    "description": "Explore how educators can design learning materials, feedback and multimodal activities with generative AI.",
    "overview": "Move from isolated prompts to designing learning materials, feedback and activities that serve a teaching purpose.",
    "audience": "Educators with basic generative AI experience.",
    "prerequisites": "AIL-101 or equivalent practical experience, plus access to an approved AI tool.",
    "duration": "2 weeks, about 4 hours per week",
    "delivery": "Blended modules and live webinars",
    "outcomes": "Write multi-step prompts, critique multimodal materials, design feedback loops and adapt activities for accessibility.",
    "activities": "Storyboard a lesson, develop a rubric and test how learners would disclose and verify AI use.",
    "evidence": "A classroom integration case study with a lesson sequence, prompts, safeguards, an evaluation rubric and a reflection on limitations.",
    "resources": "Prompt patterns, rubric templates, a tool comparison and accessible activity templates.",
    "progression": [
      "AIL-301",
      "GEP-201",
      "AMS-101"
    ]
  },
  {
    "code": "AIL-301",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['leadership', 'curriculum'],
      mode: ['online', 'face-to-face'],
    },
    "title": "Curriculum Development for the AI Era",
    "description": "Explore curriculum redesign, assessment resilience and implementation planning for AI use in education.",
    "overview": "Redesign subjects and programmes so that AI use supports learning goals, inclusive practice and credible assessment.",
    "audience": "Curriculum directors, department heads, faculty leads, instructional designers and academic developers.",
    "prerequisites": "AIL-201 or equivalent curriculum and AI experience.",
    "duration": "3 weeks, about 5 hours per week",
    "delivery": "Online executive programme or face-to-face intensive",
    "outcomes": "Map AI capabilities and risks, identify assessment weaknesses and plan staff development and curriculum changes.",
    "activities": "Redesign an assessment, map AI literacy across a subject and work through a moderation scenario.",
    "evidence": "A curriculum roadmap with redesigned assessment, capability needs, governance dependencies and measures of success.",
    "resources": "Curriculum mapping canvas, assessment templates, competency framework and readiness checklist.",
    "progression": [
      "GEP-101",
      "AMS-101"
    ]
  },
  {
    "code": "AMS-101",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['educator', 'leadership', 'research', 'technology'],
      mode: ['online', 'face-to-face'],
    },
    "title": "Intro to Agentic AI in Learning Environments",
    "description": "Learn how AI agents use goals and tools, and where boundaries, escalation and human checkpoints fit in education workflows.",
    "overview": "Compare conversational AI with agents that use tools and act towards a goal within defined boundaries.",
    "audience": "Education technology leads, university educators, researchers, VET trainers and school leaders.",
    "prerequisites": "Intermediate AI literacy and willingness to use no-code tools.",
    "duration": "1 day, 6 contact hours",
    "delivery": "Live online or face-to-face lab",
    "outcomes": "Distinguish chatbots, workflows and agents. Specify permissions, feedback loops and human approval points.",
    "activities": "Map a goal–action–feedback loop, review an education use case and work through a failure scenario.",
    "evidence": "An agent specification covering purpose, inputs, tools, permissions, success measures and escalation.",
    "resources": "Agent design blueprint, no-code practice environment and risk checklist.",
    "progression": [
      "AMS-201",
      "GEP-101"
    ]
  },
  {
    "code": "AMS-201",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['educator', 'technology'],
      mode: ['online', 'face-to-face'],
    },
    "title": "Building Multi-Agent Tutoring Systems",
    "description": "Explore how multi-agent tutoring systems coordinate roles, hand-offs and permissions, and how teams can evaluate the learner experience.",
    "overview": "Design a tutoring workflow in which agents collaborate in roles such as tutor, critic and resource finder.",
    "audience": "Education technology developers, technical educators, IT staff and technically confident faculty.",
    "prerequisites": "AMS-101 or equivalent. Programming logic is helpful for some activities.",
    "duration": "3 weeks, about 6 hours per week",
    "delivery": "Project-based online lab or face-to-face build sprint",
    "outcomes": "Assign agent roles, set permissions, design hand-offs and evaluate reliability, cost, safety and learner experience.",
    "activities": "Model a writing lab, test hand-off failures and assess the workflow against a tutoring rubric.",
    "evidence": "A prototype or simulation with an architecture description, test cases, controls and a demonstration record.",
    "resources": "Role templates, evaluation rubric, tracing checklist and orchestration practice environment.",
    "progression": [
      "AMS-301",
      "OTD-201"
    ]
  },
  {
    "code": "AMS-301",
    facets: {
      sector: ['university'],
      role: ['research'],
      mode: ['online'],
    },
    "title": "Research Automation with Multi-Agent Models",
    "description": "Explore supervised multi-agent research workflows for source discovery, synthesis, verification and provenance.",
    "overview": "Use supervised agent workflows for literature discovery and synthesis while retaining scholarly judgement and accountability.",
    "audience": "Doctoral candidates, researchers, librarians, research-office staff and supervisors.",
    "prerequisites": "AMS-201 or equivalent, an active research project and familiarity with research ethics and source evaluation.",
    "duration": "4 weeks, about 4 hours per week",
    "delivery": "Online seminar with coaching and supervised project work",
    "outcomes": "Separate discovery, extraction, synthesis and critique. Record source provenance and uncertainty, and assess outputs for bias and accuracy.",
    "activities": "Design a research workflow, check source grounding and citations, and review reproducibility and disclosure.",
    "evidence": "A research workflow and sample output with a verification log, provenance record and research-integrity statement.",
    "resources": "Evidence extraction templates, research workflow blueprints and a provenance checklist.",
    "progression": [
      "OTD-101",
      "GEP-301"
    ]
  },
  {
    "code": "GEP-101",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['leadership', 'governance'],
      mode: ['online', 'face-to-face'],
    },
    "title": "AI Governance for School and Education Leaders",
    "description": "Explore responsible AI adoption in education, including privacy, safety, governance roles and acceptable-use policy.",
    "overview": "Build a foundation for decisions about acceptable use, privacy, intellectual property, bias and duty of care.",
    "audience": "Principals, school executives, VET managers, deans, faculty leaders, board members and policy owners.",
    "prerequisites": "No formal prerequisite. Bring a current or proposed AI use case.",
    "duration": "1 day",
    "delivery": "Executive briefing by online webinar or face-to-face leadership workshop",
    "outcomes": "Identify risks, assign decision rights and escalation routes, and outline acceptable-use rules and communications.",
    "activities": "Triage use cases, map governance roles and draft an acceptable-use policy outline.",
    "evidence": "A governance checklist and policy outline with owners, review points and escalation triggers.",
    "resources": "Governance templates, a risk register and an incident checklist.",
    "progression": [
      "GEP-201",
      "AIL-101"
    ]
  },
  {
    "code": "GEP-201",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['educator', 'curriculum', 'governance', 'support'],
      mode: ['blended'],
    },
    "title": "Ethical Frameworks for Educational AI",
    "description": "Apply ethical frameworks to educational AI and examine equity, accessibility, transparency and stakeholder impact.",
    "overview": "Apply ethical reasoning to decisions about educational tools, assessment, feedback and student agency.",
    "audience": "Educators, student-welfare teams, academic developers, policy officers, and procurement or quality staff.",
    "prerequisites": "GEP-101 or equivalent governance experience.",
    "duration": "2 weeks, about 4 hours per week",
    "delivery": "Blended readings, cases and live seminars",
    "outcomes": "Assess bias, accessibility and digital-divide risks. Document affected stakeholders, mitigations and review responsibilities.",
    "activities": "Analyse a bias case, walk through accessibility risks and draft a disclosure for AI-assisted assessment.",
    "evidence": "An ethical impact assessment with evidence, stakeholder analysis, mitigations and a recommendation.",
    "resources": "Ethical framework comparison, impact assessment canvas and accessibility checklist.",
    "progression": [
      "GEP-301",
      "AIL-301"
    ]
  },
  {
    "code": "GEP-301",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['governance', 'technology', 'leadership'],
      mode: ['online', 'face-to-face'],
    },
    "title": "Institutional AI Auditing and Compliance",
    "description": "Explore how education teams can scope AI audits, assess vendor risks and review controls, evidence and incidents.",
    "overview": "Plan an institutional review of AI use, vendors, records, controls and incident practices. The course covers educational practice and does not provide legal advice.",
    "audience": "Compliance and risk officers, registrars, procurement teams, legal counsel, senior IT staff and governance committees.",
    "prerequisites": "GEP-201 or equivalent risk and compliance experience.",
    "duration": "4 weeks, about 5 hours per week",
    "delivery": "Online programme or face-to-face compliance intensive",
    "outcomes": "Scope an audit, assess vendor and data risks, evaluate controls and report residual risks and corrective actions.",
    "activities": "Run a vendor-audit simulation, map controls, review evidence quality and prioritise remediation.",
    "evidence": "An audit protocol with scope, evidence requests, a sampling approach and reporting template.",
    "resources": "Audit protocol, vendor checklist, control catalogue and incident templates.",
    "progression": [
      "OTD-301"
    ]
  },
  {
    "code": "OTD-101",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['educator', 'technology'],
      mode: ['online', 'face-to-face'],
    },
    "title": "AI Observability for Campus Systems",
    "description": "Learn the fundamentals of AI monitoring, logging, quality indicators and alerts for education systems.",
    "overview": "Understand how education teams monitor AI systems for reliability, cost, safety and user experience.",
    "audience": "Campus IT staff, technical lead teachers, learning platform administrators, digital learning teams and service managers.",
    "prerequisites": "Basic IT systems knowledge. Specialist AI engineering experience is unnecessary.",
    "duration": "1 day, 6 contact hours",
    "delivery": "Online lab or face-to-face technical workshop",
    "outcomes": "Distinguish monitoring, logging and tracing, spot common failure modes and define indicators and escalation paths.",
    "activities": "Review latency, usage and failures, interpret a dashboard and design an issue-reporting workflow.",
    "evidence": "A dashboard or specification with indicators, thresholds, alert owners and actions.",
    "resources": "Indicator library, dashboard template, observability practice environment and incident checklist.",
    "progression": [
      "OTD-201",
      "GEP-101"
    ]
  },
  {
    "code": "OTD-201",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['educator', 'technology'],
      mode: ['online', 'face-to-face'],
    },
    "title": "Performance Monitoring for Education Agents",
    "description": "Explore tracing, evaluation and performance monitoring for AI agents used in education workflows.",
    "overview": "Trace, evaluate and improve agent workflows used in learning platforms and education support services.",
    "audience": "IT administrators, software engineers, learning platform specialists, systems educators and technical EdTech teams.",
    "prerequisites": "OTD-101. Familiarity with APIs, workflows or systems concepts is helpful.",
    "duration": "3 weeks, about 6 hours per week",
    "delivery": "Project-based online lab or face-to-face build sprint",
    "outcomes": "Inspect tool calls and hand-offs, define evaluation datasets and measure quality, cost, latency and failures.",
    "activities": "Replay a session, design an evaluation set and document alerts and remediation for high-risk outputs.",
    "evidence": "A trace report with workflow evidence, quality findings, cost and latency measures and improvement actions.",
    "resources": "Tracing practice environment, evaluation templates, alert rules and incident review guide.",
    "progression": [
      "OTD-301",
      "AMS-201"
    ]
  },
  {
    "code": "OTD-301",
    facets: {
      sector: ['schools', 'vet', 'university'],
      role: ['technology', 'leadership'],
      mode: ['to-be-confirmed'],
    },
    "title": "Scaling and Optimising AI Infrastructure",
    "description": "Explore architecture, security boundaries, capacity, cost and resilience when planning institutional AI infrastructure.",
    "overview": "Plan secure, observable and cost-aware AI services for schools, vocational networks and universities.",
    "audience": "Technology executives, enterprise architects, platform leads, security leaders and senior digital learning staff.",
    "prerequisites": "OTD-201 or equivalent institutional AI infrastructure experience.",
    "duration": "4 weeks, about 4 hours per week",
    "delivery": "Executive workshop with an architecture clinic",
    "outcomes": "Compare deployment options, define data boundaries and model capacity, resilience, costs and service ownership.",
    "activities": "Review architecture trade-offs, simulate capacity needs and plan observability and security requirements.",
    "evidence": "An infrastructure strategy with target architecture, controls, capacity assumptions, risks, ownership and a staged roadmap.",
    "resources": "Architecture canvas, capacity model, security checklist and roadmap template.",
    "progression": []
  }
];

export const courses = strandPages.flatMap((strand) => pathways.map(({ title: level }, index) => {
  const code = strand.code + '-' + (index + 1) + '01';
  const content = courseContent.find((course) => course.code === code);
  if (!content) throw new Error('Missing course content for ' + code);
  return { ...content, strand, level, href: '/course-catalogue/' + code.toLowerCase() + '/' };
}));

export type Course = (typeof courses)[number];
