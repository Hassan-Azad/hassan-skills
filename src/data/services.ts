export interface FlowStep {
  kind: "trigger" | "agent" | "decision" | "tool" | "human" | "result";
  label: string;
  detail: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  navLabel: string;
  /** The page's H1. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** One sentence for cards and the nav. */
  summary: string;
  intro: string[];
  capabilities: { title: string; body: string }[];
  useCases: { title: string; body: string }[];
  flowTitle: string;
  flow: FlowStep[];
  oversight: string[];
  deliverables: string[];
  faqs: Faq[];
  primary: boolean;
}

export const services: Service[] = [
  {
    slug: "ai-agent-development",
    navLabel: "AI agent development",
    title: "Custom AI agents that do real work inside your business",
    metaTitle: "AI Agent Development Services: Custom & Multi-Agent",
    metaDescription:
      "Custom AI agent development: single agents and multi-agent systems that use your tools, follow your rules and hand off to people when it matters.",
    summary:
      "Agents that research, qualify, triage and act inside your tools, with guardrails and human approval built in.",
    intro: [
      "An AI agent is software that reads a situation, decides what to do next and uses tools to do it: looking up a customer in your CRM, drafting a reply, creating a ticket, updating a spreadsheet. Unlike a chatbot, it finishes tasks rather than only answering questions.",
      "I design and build agents around one specific job in your business, connect them to the systems that job touches, and put clear limits on what they can do on their own.",
    ],
    capabilities: [
      {
        title: "Single-agent workflows",
        body: "One agent with a focused job and a small set of tools. The fastest route to value for most teams, and the easiest to test and trust.",
      },
      {
        title: "Multi-agent systems",
        body: "Several specialised agents coordinated by an orchestrator, for work that spans research, writing, checking and acting. Used only when one agent genuinely isn't enough.",
      },
      {
        title: "Tool calling and integrations",
        body: "Agents call your APIs, CRM, helpdesk, calendar, database or internal services. I can also expose your systems as MCP servers so any compatible AI client can use them safely.",
      },
      {
        title: "Memory and context",
        body: "Retrieval over your documents and records so the agent answers from your data, plus conversation memory scoped to what the task needs.",
      },
      {
        title: "Guardrails and human approval",
        body: "Permission limits per tool, input and output checks, and approval steps before anything irreversible such as sending, paying or deleting.",
      },
      {
        title: "Monitoring and evaluation",
        body: "Logged traces of every run, test sets built from real cases, and quality checks so you can see what the agent did and why before widening its scope.",
      },
    ],
    useCases: [
      {
        title: "Lead qualification",
        body: "Reads inbound enquiries, enriches them from public sources and your CRM, scores fit against your criteria and routes hot leads to sales with a summary.",
      },
      {
        title: "Research assistant",
        body: "Collects and compares information on companies, markets or suppliers and returns a structured brief with sources your team can check.",
      },
      {
        title: "Customer support triage",
        body: "Classifies tickets, answers common questions from your knowledge base, and escalates the rest with context already gathered.",
      },
      {
        title: "Internal operations",
        body: "Handles routine back-office steps such as data entry between systems, report preparation and follow-up reminders.",
      },
    ],
    flowTitle: "How an agent handles a task",
    flow: [
      { kind: "trigger", label: "Trigger", detail: "A new email, form, ticket or scheduled run" },
      { kind: "agent", label: "Agent reasons", detail: "Reads the input and plans the next step" },
      { kind: "tool", label: "Uses tools", detail: "CRM lookup, search, database, internal APIs" },
      { kind: "decision", label: "Checks rules", detail: "Confidence, permissions and business rules" },
      { kind: "human", label: "Asks a person", detail: "When the action is sensitive or the agent is unsure" },
      { kind: "result", label: "Result", detail: "Task completed and logged for review" },
    ],
    oversight: [
      "Agents only get the tool permissions their job needs.",
      "Sending, paying, deleting or anything customer-facing can require approval.",
      "Low-confidence cases are routed to a person instead of guessed.",
      "Every run is logged, so decisions can be reviewed and improved.",
    ],
    deliverables: [
      "A short design document: scope, tools, data access and approval rules",
      "The working agent, deployed to your infrastructure or a managed host",
      "Integrations with the systems agreed in scope",
      "An evaluation set and a run log you can inspect",
      "Handover notes and a walkthrough for your team",
    ],
    faqs: [
      {
        q: "What's the difference between an AI agent and a chatbot?",
        a: "A chatbot answers questions in a conversation. An agent can also take actions: look things up in your systems, update records, draft and send messages, and move a task forward without someone copying information between tools.",
      },
      {
        q: "Which AI models do you use?",
        a: "Whichever fits the job. I work with models from OpenAI, Anthropic and Google, and open-source models where data or cost requires it. The architecture keeps the model replaceable so you aren't locked in.",
      },
      {
        q: "Can an agent work with our existing software?",
        a: "Usually, yes. If a tool has an API, webhooks or a database the agent can reach, it can be connected. Part of discovery is checking what each of your systems allows.",
      },
      {
        q: "How do you stop an agent from making costly mistakes?",
        a: "By limiting what it can do, checking its outputs against rules, requiring human approval for sensitive actions and testing it on real examples before it goes live.",
      },
    ],
    primary: true,
  },
  {
    slug: "voice-ai-agents",
    navLabel: "Voice AI agents",
    title: "Voice AI agents that answer, qualify and book",
    metaTitle: "Voice AI Agents & AI Voice Assistants for Business",
    metaDescription:
      "Voice AI agents for inbound support, lead qualification and appointment booking, connected to your CRM and calendar, with clear AI disclosure.",
    summary:
      "Real-time voice assistants that pick up calls, answer questions, qualify callers and book appointments.",
    intro: [
      "A voice AI agent holds a natural phone or web conversation in real time: it listens, understands, replies with a natural voice and takes actions during the call, like checking availability or creating a lead.",
      "I build voice agents for specific call types, connect them to your calendar, CRM and phone system, and make sure callers always know they are speaking with AI and can reach a person.",
    ],
    capabilities: [
      {
        title: "Inbound call handling",
        body: "Answers common questions, collects details and routes calls, including outside business hours.",
      },
      {
        title: "Appointment booking",
        body: "Checks real availability in your calendar or booking system, books or reschedules, and sends confirmations.",
      },
      {
        title: "Lead qualification",
        body: "Asks your qualifying questions, records answers in your CRM and passes qualified callers to your team.",
      },
      {
        title: "Real-time conversation",
        body: "Low-latency speech-to-text, language model and text-to-speech pipelines, or native speech-to-speech models, with interruption handling.",
      },
      {
        title: "Telephony and web voice",
        body: "Phone numbers through providers such as Twilio, or a voice widget on your website.",
      },
      {
        title: "Outbound workflows, with consent",
        body: "Reminders and follow-ups to people who have agreed to be contacted, designed around the calling rules in your market.",
      },
    ],
    useCases: [
      {
        title: "After-hours receptionist",
        body: "Captures every call when the office is closed and books callbacks or appointments.",
      },
      {
        title: "Appointment-based businesses",
        body: "Clinics, salons, home services and consultancies that lose bookings to missed calls.",
      },
      {
        title: "Sales enquiry line",
        body: "Qualifies inbound callers and sends structured summaries to sales.",
      },
      {
        title: "Support first line",
        body: "Resolves routine questions and creates tickets with call transcripts for the rest.",
      },
    ],
    flowTitle: "What happens during a call",
    flow: [
      { kind: "trigger", label: "Call starts", detail: "Caller is told they are speaking with an AI assistant" },
      { kind: "agent", label: "Understands", detail: "Speech is transcribed and intent identified in real time" },
      { kind: "tool", label: "Takes action", detail: "Checks calendar, looks up records, creates a lead" },
      { kind: "decision", label: "Decides", detail: "Can this be completed, or should a person take over?" },
      { kind: "human", label: "Hands off", detail: "Transfers the call or schedules a callback" },
      { kind: "result", label: "Summary", detail: "Transcript and outcome saved to your CRM" },
    ],
    oversight: [
      "The assistant identifies itself as AI at the start of every call.",
      "Callers can ask for a person at any point.",
      "Recording and data collection follow consent rules for your region.",
      "Outbound calls go only to people who have given consent.",
    ],
    deliverables: [
      "Call flow design and the assistant's script and rules",
      "A working voice agent on a phone number or your website",
      "Calendar, CRM and notification integrations agreed in scope",
      "Call logs with transcripts and outcomes",
      "Tuning after the first real calls",
    ],
    faqs: [
      {
        q: "Will callers know they are speaking to AI?",
        a: "Yes. I design every voice agent to disclose that it is an AI assistant. It's the right thing to do, and it's increasingly a legal requirement, for example under the EU AI Act's transparency rules.",
      },
      {
        q: "Can it transfer calls to a person?",
        a: "Yes. The agent can transfer live calls, take a message or book a callback, depending on your setup and hours.",
      },
      {
        q: "Can it make outbound calls?",
        a: "It can, but outbound AI calling is regulated in many markets, including the US, where AI-generated voices in calls require prior consent. I build outbound workflows only for contacts who have opted in.",
      },
      {
        q: "Does it work in languages other than English?",
        a: "Most current speech models support many languages. Quality varies by language and accent, so it's tested with real recordings during the project.",
      },
    ],
    primary: true,
  },
  {
    slug: "business-process-automation",
    navLabel: "Business process automation",
    title: "AI business process automation that connects your tools",
    metaTitle: "AI Business Process & Workflow Automation",
    metaDescription:
      "Automate lead capture, CRM updates, follow-ups, ticket handling, document processing and reporting by connecting AI to the software you already use.",
    summary:
      "Workflows that connect AI with your CRM, inbox, documents and spreadsheets so routine work runs on its own.",
    intro: [
      "Many businesses run on people copying information between email, spreadsheets, CRMs and documents. Traditional automation handles predictable steps; AI handles the parts that need reading and judgement, like understanding an email or extracting data from a document.",
      "I combine the two: reliable automation for the fixed steps, AI where interpretation is needed, and a person in the loop where the stakes are high.",
    ],
    capabilities: [
      {
        title: "Lead capture and routing",
        body: "Collects leads from forms, email and chat, enriches and scores them, and assigns them in your CRM.",
      },
      {
        title: "CRM and data updates",
        body: "Keeps records current from emails, calls and meetings without manual data entry.",
      },
      {
        title: "Email follow-ups",
        body: "Drafts personalised follow-ups from context and sends them on schedule or after approval.",
      },
      {
        title: "Document processing",
        body: "Extracts data from invoices, forms, contracts and reports into your systems, with checks for low-confidence fields.",
      },
      {
        title: "Ticket handling",
        body: "Classifies, prioritises and routes support requests, and drafts responses for review.",
      },
      {
        title: "Reporting and notifications",
        body: "Builds recurring reports and sends alerts to Slack, Teams or email when something needs attention.",
      },
    ],
    useCases: [
      {
        title: "Inbox to CRM",
        body: "Enquiries arriving by email become qualified CRM records with a suggested next step.",
      },
      {
        title: "Paperwork intake",
        body: "Uploaded documents are read, validated and filed, with exceptions sent to a person.",
      },
      {
        title: "Weekly operations report",
        body: "Data from several tools is gathered and summarised automatically every week.",
      },
      {
        title: "Internal knowledge assistant",
        body: "Staff ask questions in plain language and get answers sourced from your own documents.",
      },
    ],
    flowTitle: "Trigger, decision, action",
    flow: [
      { kind: "trigger", label: "Trigger", detail: "Form submitted, email received, file uploaded, schedule" },
      { kind: "agent", label: "AI step", detail: "Reads, classifies, extracts or drafts" },
      { kind: "decision", label: "Decision", detail: "Rules and confidence decide the route" },
      { kind: "tool", label: "Tool execution", detail: "Update CRM, send email, create task, write to sheet" },
      { kind: "human", label: "Approval", detail: "Required for payments, contracts and customer messages" },
      { kind: "result", label: "Result", detail: "Work done, logged and reported" },
    ],
    oversight: [
      "Human approval before payments, refunds, contract changes or bulk emails.",
      "Low-confidence extractions are flagged rather than written automatically.",
      "Each workflow has an audit log and an easy way to pause it.",
      "Access uses the minimum permissions each step needs.",
    ],
    deliverables: [
      "A process map of the current and automated workflow",
      "The working automation with error handling and alerts",
      "Integrations with the tools agreed in scope",
      "A run log and a simple way to pause or adjust the workflow",
      "Documentation for your team",
    ],
    faqs: [
      {
        q: "When should we use AI instead of traditional automation?",
        a: "Use traditional automation for predictable, rule-based steps. Add AI where the input is unstructured, like emails, documents or conversations, or where a step needs judgement. Most good workflows use both.",
      },
      {
        q: "Do we need to replace our current tools?",
        a: "No. The goal is to connect the tools you already use. Replacement is only worth discussing if a tool can't be integrated at all.",
      },
      {
        q: "What happens when the automation gets something wrong?",
        a: "Workflows are designed with checks, alerts and approval steps, so uncertain cases go to a person and errors are visible and fixable rather than silent.",
      },
    ],
    primary: true,
  },
  {
    slug: "ai-product-development",
    navLabel: "AI product development",
    title: "Full-stack AI product development, from idea to production",
    metaTitle: "Custom AI Application Development, Full-Stack",
    metaDescription:
      "Custom AI application development: frontend, backend, AI integrations, databases, authentication and deployment, built and maintained by one engineer.",
    summary:
      "Complete AI-powered applications with frontend, backend, data, authentication and deployment, not just prototypes.",
    intro: [
      "Some ideas need more than an agent behind the scenes: they need a product people log into and use. I build complete AI applications, from the interface to the backend, data, integrations and deployment.",
      "Because I work across the whole stack, the AI parts and the product parts are designed together, which avoids the gap between a promising demo and something customers can rely on.",
    ],
    capabilities: [
      { title: "Frontend", body: "Fast, responsive web apps with React and Next.js." },
      { title: "Backend and APIs", body: "Node.js and Python services, background jobs and third-party integrations." },
      { title: "AI integration", body: "Model selection, prompt and tool design, retrieval, structured outputs and evaluation." },
      { title: "Data and authentication", body: "Databases such as Postgres, MongoDB, Supabase and Firebase, user accounts and permissions." },
      { title: "Payments", body: "Subscriptions and usage billing with Stripe." },
      { title: "Deployment and maintenance", body: "Cloud deployment, monitoring and ongoing improvements after launch." },
    ],
    useCases: [
      { title: "AI-first SaaS", body: "A product where AI does the core work, such as generating documents or analysing input." },
      { title: "Internal tools", body: "Custom dashboards and assistants built around your team's workflow." },
      { title: "Customer portals", body: "Self-service portals with AI help built in." },
      { title: "Prototype to production", body: "Taking an existing proof of concept and making it reliable and secure." },
    ],
    flowTitle: "From idea to production",
    flow: [
      { kind: "trigger", label: "Idea", detail: "A problem worth solving and the people who have it" },
      { kind: "agent", label: "Design", detail: "Scope, architecture and the AI's role" },
      { kind: "tool", label: "Build", detail: "Frontend, backend, data and AI integrations" },
      { kind: "decision", label: "Evaluate", detail: "Test with real inputs and users" },
      { kind: "human", label: "Feedback", detail: "Your review before each release" },
      { kind: "result", label: "Launch", detail: "Deployed, monitored and maintained" },
    ],
    oversight: [
      "Secrets and API keys stay on the server, never in the browser.",
      "User data access is scoped by account and role.",
      "AI outputs that matter are validated before they are shown or stored.",
    ],
    deliverables: [
      "A production application deployed to your accounts",
      "Source code in your repository",
      "Deployment and environment documentation",
      "A maintenance plan if you want ongoing support",
    ],
    faqs: [
      {
        q: "Do I own the code?",
        a: "Yes. Code is delivered in a repository you own, deployed to accounts you control.",
      },
      {
        q: "Can you take over an existing prototype?",
        a: "Yes. I start by reviewing it, then propose what to keep, fix or rebuild to make it production-ready.",
      },
    ],
    primary: false,
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
