import Link from "next/link";
import styles from "../projectCase.module.css";

const githubUrl = "https://github.com/Adarshan-NA/Student-Hiring-Managemnet-Platform";

const architectureFlow = [
  "Student Application Intake",
  "Smartsheet Intake Form",
  "Master Intake Sheet",
  "DataMesh / Automation Routing",
  "Role-Specific Destination Sheets",
  "Dynamic View + Current User Filtering",
  "Faculty Review / Admin Review",
  "Interview Tracking + Offer Tracking",
  "Dashboards + Reports",
  "HR / Payroll / Finance Visibility",
];

const components = [
  {
    title: "Intake Form",
    description: "Captures structured applicant information using conditional fields.",
  },
  {
    title: "Master Intake Sheet",
    description:
      "Acts as the central source of hiring data across roles, terms, and courses.",
  },
  {
    title: "Role-Specific Destination Sheets",
    description:
      "Organizes applicants into relevant operational workflows such as IA, Marker, Proctor, and PRISM.",
  },
  {
    title: "DataMesh",
    description: "Synchronizes records between master and destination sheets to reduce manual entry.",
  },
  {
    title: "Dynamic View",
    description: "Provides controlled access so stakeholders only see relevant records.",
  },
  {
    title: "Reports and Dashboards",
    description:
      "Aggregates data for hiring progress, interview status, offer decisions, pending actions, and operational oversight.",
  },
];

const accessFeatures = [
  "Faculty-specific views",
  "Admin/developer access",
  "Current User filtering",
  "Contact-based access list",
  "Role-specific review views",
];

const dataFlow = [
  "Applicant submits information through intake form.",
  "Submission is stored in the master intake sheet.",
  "DataMesh and automation route records to destination sheets.",
  "Faculty reviews applicants through Dynamic View.",
  "Interview and offer decisions are captured.",
  "Reports and dashboards summarize progress.",
  "HR, Payroll, and Finance use outputs for downstream processing.",
];

const designDecisions = [
  {
    title: "Why Smartsheet?",
    points: [
      "Rapid workflow development",
      "Forms and conditional fields",
      "Dashboards and reports",
      "Business-user-friendly administration",
    ],
  },
  {
    title: "Why Dynamic View?",
    points: [
      "Secure stakeholder interaction",
      "Controlled record-level access",
      "Better usability for faculty users",
    ],
  },
  {
    title: "Why DataMesh?",
    points: [
      "Reduces duplicate entry",
      "Synchronizes records across sheets",
      "Supports scalable workflow routing",
    ],
  },
];

const enhancements = [
  "Onboarding workflow phase",
  "Payroll document tracking",
  "Training completion tracking",
  "E-signature integration",
  "Automated offer letter generation",
  "Power BI reporting layer",
  "More granular role-based access control",
];

export const metadata = {
  title: "Student Hiring Platform Architecture",
  description:
    "Smartsheet workflow architecture for student hiring intake, routing, controlled access, and reporting.",
};

export default function StudentHiringArchitecturePage() {
  return (
    <main className={styles.casePage}>
      <section className={styles.caseHero}>
        <div className={styles.inner}>
          <Link className={styles.backLink} href="/projects/student-hiring-management-platform">
            Back to Case Study
          </Link>
          <p className={styles.eyebrow}>ARCHITECTURE &middot; WORKFLOW</p>
          <h1>Student Hiring Platform Architecture</h1>
          <p className={styles.subtitle}>
            A scalable Smartsheet workflow architecture designed for centralized intake, controlled
            access, workflow routing, and operational reporting.
          </p>
          <div className={styles.actionRow}>
            <Link
              className={`${styles.button} ${styles.buttonPrimary}`}
              href="/projects/student-hiring-management-platform"
            >
              View Case Study
            </Link>
            <a
              className={styles.button}
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub Docs
            </a>
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>SYSTEM &middot; FLOW</p>
            <h2>Architecture Overview</h2>
            <p>
              A connected intake and review model keeps applicant data centralized while giving
              faculty and administrative teams clean, role-aware views into the workflow.
            </p>
          </header>
          <div className={styles.flowRail} aria-label="Architecture flow">
            {architectureFlow.map((step, index) => (
              <div className={styles.flowStep} key={step}>
                <div className={styles.flowCard}>{step}</div>
                {index < architectureFlow.length - 1 ? (
                  <div className={styles.flowArrow} aria-hidden="true">
                    &darr;
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>CORE &middot; COMPONENTS</p>
            <h2>Core Components</h2>
          </header>
          <div className={styles.componentGrid}>
            {components.map((component) => (
              <article className={styles.componentCard} key={component.title}>
                <h3>{component.title}</h3>
                <p>{component.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>ACCESS &middot; CONTROL</p>
            <h2>Access Control Design</h2>
            <p>
              The platform uses Dynamic View, Current User filtering, contact-based access lists,
              and role-specific views to protect sensitive information while giving faculty and
              stakeholders the access they need.
            </p>
          </header>
          <article className={styles.card}>
            <h3>Access Features</h3>
            <ul className={styles.list}>
              {accessFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>DATA &middot; MOVEMENT</p>
            <h2>Data Flow</h2>
          </header>
          <ol className={styles.numberedFlow}>
            {dataFlow.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>DESIGN &middot; DECISIONS</p>
            <h2>Design Decisions</h2>
          </header>
          <div className={styles.decisionGrid}>
            {designDecisions.map((decision) => (
              <article className={styles.decisionCard} key={decision.title}>
                <h3>{decision.title}</h3>
                <ul className={styles.list}>
                  {decision.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>ROADMAP &middot; ENHANCEMENTS</p>
            <h2>Future Enhancements</h2>
          </header>
          <article className={styles.card}>
            <ul className={styles.list}>
              {enhancements.map((enhancement) => (
                <li key={enhancement}>{enhancement}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className={styles.bottomBand}>
        <div className={styles.inner}>
          <div className={styles.bottomCta}>
            <Link
              className={`${styles.button} ${styles.buttonPrimary}`}
              href="/projects/student-hiring-management-platform"
            >
              View Full Case Study
            </Link>
            <a
              className={styles.button}
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub Documentation
            </a>
            <Link className={styles.button} href="/#projects">
              Back to Projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
