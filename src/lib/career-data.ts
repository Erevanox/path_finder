import type { Profile, RoadmapPhase } from "@/types/career";

type RoleData = {
  skills: string[];
  certifications: { name: string; level: string; impact: string }[];
  projects: { title: string; stack: string; features: string; impact: string }[];
  roadmap: string[];
};

const ROLE_DATA: Record<string, RoleData> = {
  "Full-Stack Developer": {
    skills: ["JavaScript / TypeScript", "React", "Node.js", "REST APIs", "SQL", "Git & testing"],
    certifications: [
      { name: "Meta Front-End Developer Professional Certificate", level: "Beginner", impact: "Structured evidence of practical frontend delivery." },
      { name: "AWS Certified Developer – Associate", level: "Intermediate", impact: "Signals application delivery and cloud deployment experience." },
    ],
    projects: [
      { title: "Production-ready team workspace", stack: "Next.js · PostgreSQL · Auth · Docker", features: "Role-based access, activity feed, searchable records, automated tests, and a live deployment.", impact: "Built and deployed a secure full-stack workspace with role-based access and tested REST endpoints." },
      { title: "Real-time incident dashboard", stack: "React · Node.js · WebSockets · Redis", features: "Live status updates, alert routing, service health charts, and responsive views.", impact: "Delivered a real-time incident dashboard that aggregates service signals and routes actionable alerts." },
      { title: "Accessible commerce storefront", stack: "TypeScript · React · Stripe test mode · SQL", features: "Product search, cart persistence, checkout flow, and accessibility checks.", impact: "Shipped an accessible storefront with persistent cart state and end-to-end tested checkout flows." },
    ],
    roadmap: ["Map core JavaScript and TypeScript gaps against role requirements", "Ship a responsive React feature with accessible interaction states", "Design and document REST API contracts with validation and error handling", "Build persistent data flows with SQL and migration history", "Add authentication, authorization, and focused automated tests", "Deploy a containerized application and document operational trade-offs"],
  },
  "Cloud / DevOps Engineer": {
    skills: ["Linux & networking", "AWS or Azure fundamentals", "Docker", "CI/CD", "Infrastructure as Code", "Monitoring & security"],
    certifications: [
      { name: "AWS Certified Cloud Practitioner", level: "Foundational", impact: "Validates cloud literacy and foundational AWS service knowledge." },
      { name: "HashiCorp Certified: Terraform Associate", level: "Associate", impact: "Demonstrates infrastructure-as-code fundamentals employers commonly screen for." },
    ],
    projects: [
      { title: "Observable cloud service", stack: "AWS · Docker · Terraform · GitHub Actions", features: "Reproducible infrastructure, deployment pipeline, health checks, alerts, and rollback notes.", impact: "Automated a repeatable cloud deployment with infrastructure as code, health checks, and rollback documentation." },
      { title: "Container platform lab", stack: "Kubernetes · Helm · Prometheus · Grafana", features: "Deploy a small service, configure resource limits, and visualize service-level signals.", impact: "Deployed a containerized service with resource policies and dashboarded service-level indicators." },
      { title: "Secure delivery pipeline", stack: "GitHub Actions · Docker · Trivy · Terraform", features: "Automated tests, dependency/image scanning, gated releases, and artifact traceability.", impact: "Created a gated CI/CD workflow that scans container artifacts and records traceable releases." },
    ],
    roadmap: ["Assess Linux command-line, DNS, HTTP, and subnetting fundamentals", "Earn AWS Certified Cloud Practitioner or an equivalent cloud fundamentals credential", "Package a small service as a reproducible Docker image", "Provision a least-privilege cloud environment using Terraform", "Automate tests and deployments with a CI/CD pipeline", "Add service monitoring, security checks, and a portfolio deployment walkthrough"],
  },
  "Cybersecurity Analyst": {
    skills: ["Networking & TCP/IP", "Linux & Windows fundamentals", "Security operations", "SIEM & log analysis", "Incident response", "Risk & access controls"],
    certifications: [
      { name: "CompTIA Security+", level: "Foundational", impact: "Recognized baseline credential for security concepts and entry-level roles." },
      { name: "Cisco CCNA", level: "Associate", impact: "Builds credible networking fundamentals important for SOC investigations." },
    ],
    projects: [
      { title: "SOC investigation casebook", stack: "Elastic · Sigma · Python · Public sample logs", features: "Document alert triage, timeline reconstruction, detection logic, and remediation.", impact: "Analyzed sample security telemetry and authored reproducible detection rules with an incident-response report." },
      { title: "Threat detection lab", stack: "Wazuh · Linux · Windows event logs", features: "Centralize sample endpoint logs, tune detections, and report false-positive trade-offs.", impact: "Configured a defensive monitoring lab and tuned detections against documented benign activity." },
      { title: "Cloud security posture review", stack: "AWS · IAM · CloudTrail · Python", features: "Review a sandbox configuration, identify risky policies, and generate prioritized findings.", impact: "Produced a prioritized cloud security assessment with least-privilege remediation recommendations." },
    ],
    roadmap: ["Build networking and operating-system fundamentals for interpreting security telemetry", "Earn CompTIA Security+ or a comparable foundational security credential", "Practice log triage and document a defensive incident investigation", "Write and validate detection rules against safe sample data", "Create a cloud IAM posture review with risk-ranked remediation", "Publish a concise incident report and portfolio casebook"],
  },
  "Data Engineer": {
    skills: ["SQL", "Python", "Data modeling", "ETL / ELT pipelines", "Cloud data platforms", "Data quality & orchestration"],
    certifications: [
      { name: "AWS Certified Data Engineer – Associate", level: "Associate", impact: "Signals practical understanding of cloud data pipelines and governance." },
      { name: "Google Cloud Professional Data Engineer", level: "Professional", impact: "Recognized credential covering reliable, scalable data systems." },
    ],
    projects: [
      { title: "Reliable analytics pipeline", stack: "Python · SQL · PostgreSQL · Airflow", features: "Incremental ingestion, data validation, retries, and lineage notes.", impact: "Built a tested incremental pipeline with data-quality checks, retries, and documented lineage." },
      { title: "Cloud warehouse mini-platform", stack: "AWS · S3 · Glue · Athena · Terraform", features: "Partitioned datasets, repeatable provisioning, query examples, and cost notes.", impact: "Provisioned a queryable cloud data lake with partitioning, reproducible infrastructure, and cost-aware design." },
      { title: "Streaming quality monitor", stack: "Kafka · Python · dbt · Grafana", features: "Event processing, freshness checks, anomaly alerts, and a quality dashboard.", impact: "Implemented streaming data checks that surface freshness and quality issues in an operational dashboard." },
    ],
    roadmap: ["Strengthen SQL, Python, and relational data modeling evidence", "Design an incremental ingestion pipeline with explicit data contracts", "Add validation, retry handling, and observability to a batch workflow", "Earn a cloud data fundamentals credential or complete equivalent practical assessment", "Build a small cloud warehouse with reproducible provisioning", "Publish data lineage, quality metrics, and cost-aware design decisions"],
  },
  "Machine Learning Engineer": {
    skills: ["Python", "Statistics & evaluation", "Data preparation", "Model deployment", "Experiment tracking", "Cloud / MLOps"],
    certifications: [
      { name: "AWS Certified Machine Learning Engineer – Associate", level: "Associate", impact: "Validates practical cloud ML engineering and operational lifecycle knowledge." },
      { name: "Google Cloud Professional Machine Learning Engineer", level: "Professional", impact: "Demonstrates capability to design and operationalize ML solutions." },
    ],
    projects: [
      { title: "Reproducible prediction service", stack: "Python · scikit-learn · FastAPI · Docker", features: "Versioned data splits, baseline comparisons, input validation, and deployment.", impact: "Deployed a reproducible prediction API with validated inputs and documented baseline metrics." },
      { title: "Model monitoring dashboard", stack: "Python · MLflow · Evidently · Streamlit", features: "Track experiments, compare model versions, and surface data-drift indicators.", impact: "Instrumented model experiments and exposed data-quality and drift indicators in a reviewable dashboard." },
      { title: "Responsible ranking prototype", stack: "Python · pandas · FastAPI · tests", features: "Evaluate ranking quality, inspect subgroup metrics, and record limitations.", impact: "Benchmarked a ranking prototype across quality and subgroup metrics with explicit limitations and tests." },
    ],
    roadmap: ["Confirm Python, statistics, and model-evaluation evidence for a target use case", "Build a reproducible baseline with clear train/validation boundaries", "Track experiments and explain metric selection and limitations", "Wrap an inference workflow in a tested API and container", "Add model/data monitoring and operational documentation", "Publish a responsible-use review and reproducible project report"],
  },
};

export const ROLE_NAMES = Object.keys(ROLE_DATA);

export const DEMO_PROFILES: { label: string; profile: Profile }[] = [
  {
    label: "2nd Year CS Student — Unsure of Path",
    profile: { education: "B.Tech CSE", year: "2nd Year", skills: ["Python", "Git"], interests: ["Web Development", "AI / ML"], targetRole: "", recommendRoles: true, hoursPerWeek: 10, targetWeeks: 12 },
  },
  {
    label: "Aspiring Full-Stack Developer",
    profile: { education: "B.Tech CSE", year: "3rd Year", skills: ["JavaScript", "HTML / CSS", "Git"], interests: ["Web Development"], targetRole: "Full-Stack Developer", recommendRoles: false, hoursPerWeek: 12, targetWeeks: 12 },
  },
  {
    label: "Target: Cloud & Cybersecurity Engineer",
    profile: { education: "B.Tech CSE", year: "Final Year", skills: ["Linux", "Python", "Networking"], interests: ["Cloud / DevOps", "Cybersecurity"], targetRole: "Cloud / DevOps Engineer", recommendRoles: false, hoursPerWeek: 10, targetWeeks: 16 },
  },
];

export function getTargetRole(profile: Profile) {
  return profile.targetRole.trim() || "Full-Stack Developer";
}

export function getRoleData(role: string) {
  if (ROLE_DATA[role]) return ROLE_DATA[role];
  const normalized = role.toLowerCase();
  if (/cyber|security|soc|penetration/.test(normalized)) return ROLE_DATA["Cybersecurity Analyst"];
  if (/cloud|devops|platform|site reliability|\bsre\b/.test(normalized)) return ROLE_DATA["Cloud / DevOps Engineer"];
  if (/data|analytics|database/.test(normalized)) return ROLE_DATA["Data Engineer"];
  if (/machine learning|\bml\b|\bai\b/.test(normalized)) return ROLE_DATA["Machine Learning Engineer"];
  return ROLE_DATA["Full-Stack Developer"];
}

export function getSkillGaps(profile: Profile, role: string) {
  const known = new Set(profile.skills.map((skill) => skill.toLowerCase()));
  return getRoleData(role).skills.filter((skill) => !known.has(skill.toLowerCase()));
}

export function makeRoadmap(profile: Profile, role: string): RoadmapPhase[] {
  const weeks = Math.max(4, Math.min(52, profile.targetWeeks));
  const templates = getRoleData(role).roadmap;
  const phaseCount = Math.min(4, templates.length);

  return Array.from({ length: phaseCount }, (_, phaseIndex) => {
    const startWeek = Math.floor((phaseIndex * weeks) / phaseCount) + 1;
    const endWeek = Math.floor(((phaseIndex + 1) * weeks) / phaseCount);
    const taskStart = Math.floor((phaseIndex * templates.length) / phaseCount);
    const taskEnd = Math.floor(((phaseIndex + 1) * templates.length) / phaseCount);
    const phaseTasks = templates.slice(taskStart, taskEnd);
    return {
      label: `Weeks ${startWeek}${endWeek > startWeek ? `–${endWeek}` : ""}`,
      tasks: phaseTasks.map((title, taskIndex) => ({
        id: `${role.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${phaseIndex}-${taskIndex}`,
        title,
        detail: `${profile.hoursPerWeek} focused hours/week · define a measurable deliverable and capture evidence for your portfolio.`,
      })),
    };
  });
}

export function projectIdeas(role: string) {
  return getRoleData(role).projects;
}

export function certifications(role: string) {
  return getRoleData(role).certifications;
}
