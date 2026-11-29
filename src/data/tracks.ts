import { CertificationTrack, TrackId } from '../types/curriculum';

export const CERTIFICATION_TRACKS: Record<TrackId, CertificationTrack> = {
  'CCAO-F': {
    id: 'CCAO-F',
    code: 'CCAO-F',
    shortTitle: 'Associate – Foundations',
    fullTitle: 'Claude Certified Associate – Foundations',
    level: 'Foundations',
    targetAudience:
      'Professionals in operations, marketing, project management, consulting, and delivery who translate business objectives into effective Claude workflows.',
    idealRoles: [
      'Consultant & Delivery Lead',
      'Business Analyst',
      'Operations & Program Lead',
      'Product Manager',
    ],
    examFormat: {
      questionCount: 60,
      durationMinutes: 120,
      passingScorePercent: 72,
      scaledPassingScore: '720 / 1,000',
      feeUsd: 99,
      deliveryMethod: 'Pearson VUE Online / Test Center (Closed Book)',
    },
    prerequisites:
      'None required. Recommended regular hands-on experience using Claude in a professional setting.',
    overview:
      'Validates applying Claude to complete business and productivity tasks with minimal guidance: evaluating outputs for hallucinations and omissions, structuring workflows in Projects, anonymizing sensitive data before upload, and recognizing when to escalate technical integration work to a Developer or Architect.',
    domains: [
      {
        id: 'ccao-d1',
        trackId: 'CCAO-F',
        number: 'Domain 1',
        title: 'Output Evaluation and Validation',
        weightPercentage: 21,
        summary:
          'Checking outputs for accuracy and completeness, catching fabricated citations and material omissions, and routing consequential outputs to human review.',
      },
      {
        id: 'ccao-d2',
        trackId: 'CCAO-F',
        number: 'Domain 2',
        title: 'Workflow Integration and Solution Design',
        weightPercentage: 16,
        summary:
          'Mapping business processes into division of labor between Claude and humans, building durable Project workflows, and escalating custom integrations.',
      },
      {
        id: 'ccao-d3',
        trackId: 'CCAO-F',
        number: 'Domain 3',
        title: 'Governance, Risk, and Responsible Use',
        weightPercentage: 15,
        summary:
          'Anonymizing or removing regulated PII/PHI before upload, respecting Commercial vs. Consumer data boundaries, and enforcing human accountability.',
      },
      {
        id: 'ccao-d4',
        trackId: 'CCAO-F',
        number: 'Domain 4',
        title: 'Prompting and Task Execution',
        weightPercentage: 14,
        summary:
          'Writing structured prompts with role, audience, ordered sections, constraints, format examples, and step-by-step task decomposition.',
      },
      {
        id: 'ccao-d5',
        trackId: 'CCAO-F',
        number: 'Domain 5',
        title: 'Product and Model Selection',
        weightPercentage: 12,
        summary:
          'Matching Haiku, Sonnet, and Opus to workload complexity, volume, latency, and cost requirements across Claude surfaces.',
      },
      {
        id: 'ccao-d6',
        trackId: 'CCAO-F',
        number: 'Domain 6',
        title: 'Configuration and Knowledge Management',
        weightPercentage: 12,
        summary:
          'Maintaining Project Instructions and Project Knowledge, replacing stale uploaded documents rather than accumulating conflicting versions.',
      },
      {
        id: 'ccao-d7',
        trackId: 'CCAO-F',
        number: 'Domain 7',
        title: 'Troubleshooting and Optimization',
        weightPercentage: 10,
        summary:
          'Diagnosing what changed (knowledge base, source document, or prompt) when output quality regresses before rewriting prompts.',
      },
    ],
    cheatSheet: {
      goldenRules: [
        'Verify anything specific and consequential: citations, numbers, dates, and section references are where models fabricate.',
        'Self-reported confidence proves nothing: asking Claude how sure it is never validates a factual claim.',
        'Omission counts as failure: a summary that drops a material caveat is wrong even if every sentence in it is true.',
        'Anonymize, then analyze: strip regulated identifiers before upload; telling the model to "ignore that column" is not a control.',
        'Match the model to the task: fast and cheap for routine volume; capable for genuine reasoning.',
        'Structure beats intensifiers: role, audience, sections, constraints, and an example fix bad output; "be detailed" does not.',
        'Decompose compound requests: ask for categorized themes first, then top three, then proposed actions.',
        'Projects hold what repeats: durable instructions and reference knowledge live in the Project; per-task specifics live in the prompt.',
        'Project knowledge is maintained by you: replace stale uploaded documents rather than accumulating conflicting versions.',
        'Diagnose the change first: when a working workflow degrades, inspect what changed in knowledge or inputs before rewriting prompts.',
        'Escalate integrations: connecting Claude to internal databases or APIs is Developer and Architect territory.',
        'Answer the business question with a division of labor: what Claude drafts, what humans judge, and where the review gate sits.',
      ],
      decisionTable: [
        {
          situation: 'Output bound for a customer, executive, legal team, or regulator',
          rightInstinct: 'Verify every cited fact against the primary source, then require human sign-off',
        },
        {
          situation: 'High-volume, routine short replies with occasional hard escalations',
          rightInstinct: 'Fastest, lowest-cost model for routine volume; escalate complex cases to a more capable model',
        },
        {
          situation: 'Sensitive PII/PHI or regulated data in the input spreadsheet',
          rightInstinct: 'Remove or pseudonymize identifiers before uploading to Claude',
        },
        {
          situation: 'Recurring monthly reporting or variance commentary workflow',
          rightInstinct: 'Dedicated Project with persistent Project Instructions and prior exemplars in Knowledge',
        },
        {
          situation: 'Output format or tone keeps missing the target template',
          rightInstinct: 'State required sections in order, specify tone, and attach a concrete format example',
        },
        {
          situation: 'A workflow that worked last month now produces wrong answers',
          rightInstinct: 'Check what changed in uploaded Project Knowledge or input documents before editing prompts',
        },
      ],
      traps: [
        'Accepting a specific-looking section citation (e.g., "Section 14.2") without checking the source document.',
        'Asking Claude to report its confidence score as a substitute for factual verification.',
        'Defaulting to the largest model for every routine task or the smallest model for complex multi-constraint reasoning.',
      ],
      clockStrategy: [
        '60 items in 120 minutes (2 minutes per item).',
        'First pass (~70 minutes): Answer what you know immediately; if an item takes >90 seconds, select your best choice, flag it, and move on.',
        'Second pass (~30 minutes): Review flagged items—later items often clarify the exam’s framing.',
        'Final 20 minutes: Verify multiple-response selection counts and ensure zero unanswered questions.',
      ],
    },
  },
  'CCDV-F': {
    id: 'CCDV-F',
    code: 'CCDV-F',
    shortTitle: 'Developer – Foundations',
    fullTitle: 'Claude Certified Developer – Foundations',
    level: 'Foundations',
    targetAudience:
      'AI/ML engineers, full-stack developers, and technical leads who build, integrate, and ship production applications, agents, and MCP tools on the Claude platform.',
    idealRoles: [
      'AI Application Engineer',
      'Senior Software Engineer',
      'Backend / Platform Developer',
      'Technical Lead',
    ],
    examFormat: {
      questionCount: 53,
      durationMinutes: 120,
      passingScorePercent: 72,
      scaledPassingScore: '720 / 1,000',
      feeUsd: 125,
      deliveryMethod: 'Pearson VUE Online / Test Center (Closed Book)',
    },
    prerequisites:
      'Proficiency in Python or TypeScript, REST APIs, CLI tools, and 6+ months building with the Claude API, Agent SDK, and MCP.',
    overview:
      'Validates building production applications with the Claude Messages API, Agent SDK, Claude Code, and Model Context Protocol (MCP): handling stop_reason loops, enforcing JSON schemas via tool use, ordering prefixes for prompt caching, batching asynchronous volume, and defeating prompt injection structurally.',
    domains: [
      {
        id: 'ccdv-d1',
        trackId: 'CCDV-F',
        number: 'Domain 1',
        title: 'Applications and Integration',
        weightPercentage: 33.1,
        summary:
          'Messages API lifecycle, streaming SSE events, stop_reason handling, structured outputs with tool schemas, validation retries, and version pinning.',
      },
      {
        id: 'ccdv-d2',
        trackId: 'CCDV-F',
        number: 'Domain 2',
        title: 'Model Selection and Optimization',
        weightPercentage: 16.8,
        summary:
          'Message Batches API (50% savings, 24h window, custom_id), prompt caching prefix ordering, latency vs. capability routing, and token budgeting.',
      },
      {
        id: 'ccdv-d3',
        trackId: 'CCDV-F',
        number: 'Domain 3',
        title: 'Agents and Workflows',
        weightPercentage: 14.7,
        summary:
          'Choosing deterministic workflows for known paths vs. agents for unknown paths, subagent context isolation, and loop termination safeguards.',
      },
      {
        id: 'ccdv-d4',
        trackId: 'CCDV-F',
        number: 'Domain 4',
        title: 'Prompt and Context Engineering',
        weightPercentage: 11.0,
        summary:
          'System prompt architecture, XML structuring, few-shot examples for format compliance, context pruning, compaction, and long-context grounding.',
      },
      {
        id: 'ccdv-d5',
        trackId: 'CCDV-F',
        number: 'Domain 5',
        title: 'Tools and MCPs',
        weightPercentage: 10.6,
        summary:
          'Designing distinct tool descriptions, MCP server primitives (Tools, Resources, Prompts), cross-application reuse, and structured isError responses.',
      },
      {
        id: 'ccdv-d6',
        trackId: 'CCDV-F',
        number: 'Domain 6',
        title: 'Security and Safety',
        weightPercentage: 8.1,
        summary:
          'Structural prompt injection defense, separating untrusted data from instructions, and enforcing least privilege by removing dangerous tools.',
      },
      {
        id: 'ccdv-d7',
        trackId: 'CCDV-F',
        number: 'Domain 7',
        title: 'Claude Code',
        weightPercentage: 3.1,
        summary:
          'CLAUDE.md configuration, Skills vs. MCP servers, plan mode review gates, and headless automation.',
      },
      {
        id: 'ccdv-d8',
        trackId: 'CCDV-F',
        number: 'Domain 8',
        title: 'Eval, Testing, and Debugging',
        weightPercentage: 2.6,
        summary:
          'Localizing faults with execution traces (retrieval defect vs. model reasoning defect) and building regression suites.',
      },
    ],
    cheatSheet: {
      goldenRules: [
        'stop_reason drives the loop: tool_use means execute the tool, append the tool_result, and call again; end_turn means done.',
        'Batches for latency-tolerant volume: 50% cost reduction, 24-hour window, custom_id correlation, no multi-turn tool calling inside a batch.',
        'Cache the stable prefix: static tools, system prompt, and reference corpus first; variable content last; cache_control enabled.',
        'Enforce structure, then validate, then retry with the validation error: use tool use + JSON schema rather than hoping for valid JSON in prose.',
        'Known path = workflow; unknown path = agent: autonomy earns its complexity only when the model must choose the route dynamically.',
        'Subagents isolate context: delegation keeps verbose intermediate file reads and search output out of the parent context window.',
        'Pin model versions in production: upgrades become evaluated changes rather than overnight surprises.',
        'Injection is defeated structurally: separate untrusted content from instructions and deny consequential tools—never rely on prompt wording alone.',
        'Least privilege on tools: a capability the agent does not hold cannot be misused; removal beats confirmation dialogs and logging.',
        'MCP server for reuse across applications: custom tool for one app, Skill for reusable instructions, built-ins for file/shell basics.',
        'Tool descriptions are the selection mechanism: overlapping, vague descriptions cause wrong tool picks—differentiate or consolidate.',
        'Context hygiene beats a bigger window: prune verbose tool outputs, compact history, and isolate subtasks.',
        'Few-shot fixes format and edge cases: adding concrete input/output examples works where repeating instructions fails.',
        'Traces localize the fault: coherent reasoning over the wrong documents is a retrieval defect, not a model defect.',
      ],
      decisionTable: [
        {
          situation: 'High-volume batch processing where results are needed tomorrow',
          rightInstinct: 'Message Batches API (50% discount, up to 24-hour processing, correlated via custom_id)',
        },
        {
          situation: 'Repeated calls sharing the same long system preamble or reference corpus',
          rightInstinct: 'Order static content first for a stable prefix and enable prompt caching',
        },
        {
          situation: 'Downstream code requires guaranteed machine-parseable JSON output',
          rightInstinct: 'Enforce JSON schema via tool use (or structured output schema) plus validation retry loop',
        },
        {
          situation: 'Tool integration needs to be shared across Claude Desktop, Claude Code, and custom agents',
          rightInstinct: 'Expose the integration as an MCP server',
        },
        {
          situation: 'Agent must never perform a destructive database delete',
          rightInstinct: 'Remove delete permissions/tools entirely (least privilege at the tool boundary)',
        },
        {
          situation: 'Fixed 5-step document processing pipeline with predictable stages',
          rightInstinct: 'Deterministic workflow orchestrating focused model calls, not an open-ended agent',
        },
      ],
      traps: [
        'Selecting the largest model to solve a latency, cost, or retrieval problem.',
        'Adjusting temperature to fix a JSON schema, security boundary, or factual accuracy issue.',
        'Using a try/catch block that silently swallows tool errors instead of returning structured isError feedback.',
      ],
      clockStrategy: [
        '53 items in 120 minutes (~2.25 minutes per item).',
        'Applications & Integration (33.1%) and Model Selection & Optimization (16.8%) make up half the entire exam.',
        'First pass (~65 minutes): Do not let a long code snippet consume 5 minutes; flag and keep moving.',
        'Second pass (~35 minutes): Resolve flagged API and architecture trade-off questions.',
      ],
    },
  },
  'CCAR-F': {
    id: 'CCAR-F',
    code: 'CCAR-F',
    shortTitle: 'Architect – Foundations',
    fullTitle: 'Claude Certified Architect – Foundations (CCA-F)',
    level: 'Foundations',
    targetAudience:
      'Solution architects and lead engineers who design and implement multi-agent orchestration, Claude Code team workflows, MCP architectures, and structured extraction pipelines.',
    idealRoles: [
      'AI Solutions Architect',
      'Staff / Principal Engineer',
      'Platform Architect',
      'Engineering Tech Lead',
    ],
    examFormat: {
      questionCount: 60,
      durationMinutes: 120,
      passingScorePercent: 72,
      scaledPassingScore: '720 / 1,000',
      feeUsd: 125,
      deliveryMethod: 'Pearson VUE Online / Test Center (4 Scenarios from Bank of 6)',
    },
    prerequisites:
      '6+ months hands-on experience designing production systems across the Claude API, Agent SDK, Claude Code, and MCP.',
    overview:
      'Framed around 4 scenario blocks drawn from 6 published production patterns (Support Resolution Agent, Claude Code for Dev Teams, Multi-Agent Research, Developer Productivity Tooling, Claude Code in CI/CD, and Structured Data Extraction). Tests agent loop termination, subagent provenance handoffs, Agent SDK hooks, CLAUDE.md hierarchy, and validation retry loops.',
    domains: [
      {
        id: 'ccar-d1',
        trackId: 'CCAR-F',
        number: 'Domain 1',
        title: 'Agentic Architecture & Orchestration',
        weightPercentage: 27,
        summary:
          'Agentic loop termination, coordinator-subagent context passing, explicit handoff contracts, Agent SDK hooks (PreToolUse/PostToolUse), and session forking/resumption.',
      },
      {
        id: 'ccar-d2',
        trackId: 'CCAR-F',
        number: 'Domain 2',
        title: 'Tool Design & MCP Integration',
        weightPercentage: 18,
        summary:
          'Differentiating tool descriptions, structured MCP error responses (isError + category + retryable flag), role-scoped tool distribution, and built-in tool selection.',
      },
      {
        id: 'ccar-d3',
        trackId: 'CCAR-F',
        number: 'Domain 3',
        title: 'Claude Code Configuration & Workflows',
        weightPercentage: 20,
        summary:
          'CLAUDE.md hierarchy (user, project, directory), path-scoped rules in .claude/rules/, SKILL.md frontmatter (context: fork, allowed-tools), Plan Mode gates, and headless CI/CD (-p, --output-format json).',
      },
      {
        id: 'ccar-d4',
        trackId: 'CCAR-F',
        number: 'Domain 4',
        title: 'Prompt Engineering & Structured Output',
        weightPercentage: 20,
        summary:
          'Explicit evaluation criteria to cure false positives, nullable JSON schema fields to prevent fabrication, validation-error retry loops, and Message Batches strategies.',
      },
      {
        id: 'ccar-d5',
        trackId: 'CCAR-F',
        number: 'Domain 5',
        title: 'Context Management & Reliability',
        weightPercentage: 15,
        summary:
          'Mitigating lost-in-the-middle degradation, subagent context isolation, preserving claim-to-source provenance across handoffs, and unbiased accuracy sampling.',
      },
    ],
    cheatSheet: {
      goldenRules: [
        'Agent loops need engineered termination: iteration caps, repeated-call detection, and an escalation path. Token budget is not a stopping condition.',
        'Escalate on policy gaps and lack of progress—not on arbitrary turn counts, order age, or customer tone.',
        'Return structured errors with a category and a retryable flag (plus isError: true) so the agent can distinguish transient timeouts from permanent validation failures.',
        'Tool descriptions are the selection mechanism: differentiate overlapping tools precisely or consolidate them.',
        'Enforce hard policy limits in the tool layer or Agent SDK hooks—never by asking the model politely in the system prompt.',
        'CLAUDE.md hierarchy: user (~/.claude/CLAUDE.md), project root, and subdirectory. Use .claude/rules/ with path glob scoping for conditional conventions.',
        'Plan mode is a human review gate for high-blast-radius architectural changes, not a universal default for trivial edits.',
        'CI/CD means headless invocation: claude -p (or --print) with --output-format json and --json-schema. Never scrape interactive terminal transcripts.',
        'False positives in automated code review are cured by explicit criteria: state what to flag, what to ignore, the severity bar, and few-shot examples.',
        'Subagents return distilled findings, not raw documents: keeping bulk reads at the edge is the whole point of delegation.',
        'Provenance must survive handoffs: carry claim and source citation together in structured fields so citations never drift from claims.',
        'Propagate worker errors with explicit status (success | empty | failed + reason) so the coordinator never confuses a failed search with "zero results found".',
        'Make legitimately absent fields nullable in JSON schemas: required-everything forces fabrication; optional-everything hides real extraction misses.',
        'Validate extracted JSON, then retry by feeding the specific validation error back to the model.',
        'Measure extraction accuracy on a labeled sample of ALL inputs—computing accuracy only on records that passed schema validation produces a biased metric.',
      ],
      decisionTable: [
        {
          situation: 'Coordinator delegates a refund decision to a subagent',
          rightInstinct: 'Pass explicit required facts (order ID, total, date, reason) in the delegation prompt—subagents do not inherit parent history',
        },
        {
          situation: 'Policy states refunds over $250 require human approval',
          rightInstinct: 'Enforce the $250 cap deterministically in the tool handler or a PreToolUse hook, not solely in prompt text',
        },
        {
          situation: 'Nightly CI pipeline reviews pull requests and posts structured inline comments',
          rightInstinct: 'Run claude -p headlessly with --output-format json and --json-schema plus scoped --allowedTools',
        },
        {
          situation: 'Extracting optional contract dates that may not exist in every PDF',
          rightInstinct: 'Define the schema field as nullable (string | null) so the model outputs null instead of hallucinating a date',
        },
        {
          situation: 'Frontend and backend files need different linting and convention instructions',
          rightInstinct: 'Place path-scoped rule files inside .claude/rules/ with glob frontmatter',
        },
        {
          situation: 'Worker subagent search tool times out during a fan-out research task',
          rightInstinct: 'Return an explicit failed status and reason to the coordinator rather than an empty results array',
        },
      ],
      traps: [
        'Assuming a subagent automatically inherits the coordinator’s full conversation history and earlier tool outputs.',
        'Treating an empty array `[]` returned by a timed-out subagent as proof that no matching records exist.',
        'Enforcing financial or security caps via system prompt instructions instead of deterministic tool-layer checks or hooks.',
      ],
      clockStrategy: [
        '60 items framed around 4 scenarios (drawn from the 6 published scenarios) in 120 minutes.',
        'Read each scenario description once carefully (2 minutes) before answering its block of ~15 questions.',
        'Within each question, identify the stated constraint (reliability, cost, context limits, safety, maintainability) and pick the option that removes the structural weakness.',
      ],
    },
  },
  'CCAR-P': {
    id: 'CCAR-P',
    code: 'CCAR-P',
    shortTitle: 'Architect – Professional',
    fullTitle: 'Claude Certified Architect – Professional',
    level: 'Professional',
    targetAudience:
      'Senior and principal solution architects, technical leads, and platform engineers who design, govern, and scale enterprise Claude deployments across regulated industries.',
    idealRoles: [
      'Principal AI Architect',
      'Enterprise Solutions Architect',
      'VP / Director of AI Engineering',
      'AI Governance & Platform Lead',
    ],
    examFormat: {
      questionCount: 63,
      durationMinutes: 120,
      passingScorePercent: 72,
      scaledPassingScore: '720 / 1,000',
      feeUsd: 175,
      deliveryMethod: 'Pearson VUE Online / Test Center (Closed Book)',
    },
    prerequisites:
      'None required (CCAR-F is not a prerequisite). Recommended 3+ years in systems architecture and 6+ months leading production LLM systems.',
    overview:
      'Proves an architect can design and govern Claude solutions at enterprise scale: justifying complexity up the architectural ladder, enforcing compliance (GDPR, HIPAA, FedRAMP) before the model boundary, managing high-tool-count discovery, calibrating rubric evaluations, and communicating honest segmented metrics to executive stakeholders.',
    domains: [
      {
        id: 'ccarp-d1',
        trackId: 'CCAR-P',
        number: 'Domain 1',
        title: 'Integration',
        weightPercentage: 19,
        summary:
          'Enterprise RAG pipelines, chunking and index consistency, progressive tool discovery at high tool counts, MCP server governance, and fault-tolerant API orchestration.',
      },
      {
        id: 'ccarp-d2',
        trackId: 'CCAR-P',
        number: 'Domain 2',
        title: 'Solution Design & Architecture',
        weightPercentage: 17,
        summary:
          'Climbing the complexity ladder only when justified (single call -> augmented LLM -> workflow -> agent -> multi-agent) and aligning designs with latency/cost SLAs.',
      },
      {
        id: 'ccarp-d3',
        trackId: 'CCAR-P',
        number: 'Domain 3',
        title: 'Evaluation, Testing & Optimization',
        weightPercentage: 16,
        summary:
          'Rubric-based evaluation with human-calibrated model graders, treating prompt changes as production deployments (regression suite -> A/B test -> rollout), and trace observability.',
      },
      {
        id: 'ccarp-d4',
        trackId: 'CCAR-P',
        number: 'Domain 4',
        title: 'Governance, Safety & Risk Management',
        weightPercentage: 14,
        summary:
          'Enforcing HIPAA/GDPR compliance before the model boundary (de-identification/tokenization), structural least privilege, and routing human review by confidence and consequence.',
      },
      {
        id: 'ccarp-d5',
        trackId: 'CCAR-P',
        number: 'Domain 5',
        title: 'Stakeholder Communication & Lifecycle Management',
        weightPercentage: 14,
        summary:
          'Reporting honest segmented performance metrics (never a single flattering average), maintaining Architecture Decision Records (ADRs) with alternatives and trade-offs.',
      },
      {
        id: 'ccarp-d6',
        trackId: 'CCAR-P',
        number: 'Domain 6',
        title: 'Claude Models, Prompting & Context Engineering',
        weightPercentage: 13,
        summary:
          'Tiered model routing, static-first prefix caching, modular prompt architectures, and context window hygiene at enterprise scale.',
      },
      {
        id: 'ccarp-d7',
        trackId: 'CCAR-P',
        number: 'Domain 7',
        title: 'Developer Productivity & Operational Enablement',
        weightPercentage: 7,
        summary:
          'Versioned team-wide Claude Code configurations, shared skills and slash commands, and structured engineering onboarding paths.',
      },
    ],
    cheatSheet: {
      goldenRules: [
        'Climb the complexity ladder only when forced: plain call -> retrieval/tool-augmented call -> workflow -> single agent -> multi-agent. Justify every rung.',
        'Least privilege means removal: take the dangerous capability away. Logging, confirmation prompts, and business-hours limits are compensating controls, not fixes.',
        'RAG degradation after a data update is a retrieval defect: inspect chunking, embeddings, and index consistency before blaming prompts or switching models.',
        'Frequently changing knowledge belongs in retrieval—never in fine-tuned weights and never hardcoded into giant system prompts.',
        'At high tool counts (50+ tools), scope tools per role and discover progressively—do not write cryptic 3-word descriptions and do not build a single mega-tool.',
        'Subjective quality is measured with explicit rubrics: define failure modes, build a labeled golden set, and calibrate model graders against human experts.',
        'Prompt changes are production code changes: run the regression suite first, then A/B test on predefined metrics, then roll out progressively.',
        'Compliance is enforced BEFORE the model boundary: de-identify or tokenize PII/PHI ahead of the API call, re-associate locally, and audit the boundary.',
        'Route human review by confidence AND consequence: reviewing 100% does not scale, reviewing 0% is negligent, and random sampling misses high-risk cases.',
        'Observability must capture full execution traces (retrieved chunks, tool arguments, intermediate decisions)—not just final output strings.',
        'Order static content first and cache it: the single architectural optimization that reduces both latency and token cost simultaneously.',
        'Present segmented, honest metrics to executives: break accuracy out by case category, state the methodology, and report end-to-end outcome including human review.',
        'Architecture Decision Records (ADRs) must document rejected alternatives and trade-offs, not just the winning design.',
        'Operational enablement is versioned and shared in Git: team CLAUDE.md, shared skills, and reproducible evaluation harnesses.',
      ],
      decisionTable: [
        {
          situation: 'Healthcare workflow must process patient notes under HIPAA compliance',
          rightInstinct: 'De-identify or tokenize PHI deterministically BEFORE the API boundary and re-associate locally',
        },
        {
          situation: 'Agent accuracy drops when selecting among 85 connected enterprise tools',
          rightInstinct: 'Scope tools by agent role and use progressive tool discovery rather than dumping all 85 schemas into every turn',
        },
        {
          situation: 'Executive sponsor asks for a single headline accuracy percentage before launch',
          rightInstinct: 'Provide segmented metrics by case complexity/risk tier alongside the evaluation methodology and human-review escalation rate',
        },
        {
          situation: 'Single-turn Q&A over a 300-page product manual updated monthly',
          rightInstinct: 'Retrieval (RAG) feeding a single grounded model call with citations—not multi-agent swarms or monthly fine-tuning',
        },
        {
          situation: 'RAG answers degrade after a new document ingestion batch',
          rightInstinct: 'Inspect document chunking, metadata extraction, and vector index consistency first',
        },
        {
          situation: 'Rolling out a revised system prompt to a high-volume customer workflow',
          rightInstinct: 'Gate behind the offline regression suite, run a traffic-sliced A/B test on target metrics, then promote',
        },
      ],
      traps: [
        'Proposing more agents, more tools, or fine-tuning when a single retrieval-augmented call or deterministic workflow suffices.',
        'Relying on prompt instructions ("Do not output PII") instead of deterministic pre-boundary de-identification.',
        'Reporting a single unsegmented average accuracy number to stakeholders or computing accuracy only on unescalated cases.',
      ],
      clockStrategy: [
        '63 items in 120 minutes (~1.9 minutes per item) with longer enterprise architecture scenarios.',
        'Governance (14%) + Stakeholder Communication (14%) = 28% of the exam—treat them with the same architectural rigor as integration.',
        'Ask two questions on every item: (1) What constraint does the scenario explicitly state? (2) Which option removes the structural risk rather than merely monitoring it?',
      ],
    },
  },
};

export const TRACK_LIST: CertificationTrack[] = [
  CERTIFICATION_TRACKS['CCAO-F'],
  CERTIFICATION_TRACKS['CCDV-F'],
  CERTIFICATION_TRACKS['CCAR-F'],
  CERTIFICATION_TRACKS['CCAR-P'],
];
