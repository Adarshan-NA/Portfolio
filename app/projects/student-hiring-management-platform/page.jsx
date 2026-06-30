import Link from "next/link";
import styles from "./projectCase.module.css";

const githubUrl = "https://github.com/Adarshan-NA/Student-Hiring-Managemnet-Platform";

const heroTags = [
  "Smartsheet",
  "Dynamic View",
  "DataMesh",
  "Workflow Automation",
  "Dashboards",
  "Business Solutions",
];

const painPoints = [
  "Fragmented hiring information",
  "Manual routing and status updates",
  "Limited faculty visibility",
  "Inconsistent interview and offer tracking",
  "Difficult HR, Payroll, and Finance handoff",
  "Time-consuming operational reporting",
];

const capabilities = [
  "Centralized student hiring intake",
  "Role-based applicant routing",
  "Faculty-facing controlled review views",
  "Interview selection and outcome tracking",
  "Offer acceptance tracking",
  "Payroll and HR workflow support",
  "Dashboard-based operational visibility",
];

const responsibilities = [
  "Gathered requirements from academic and administrative stakeholders",
  "Designed master intake and destination sheet structures",
  "Built access-controlled faculty review experiences",
  "Configured reporting and dashboard views",
  "Supported automation for routing, reminders, and status tracking",
  "Documented processes to improve adoption and consistency",
];

const tools = [
  "Smartsheet",
  "Dynamic View",
  "DataMesh",
  "Smartsheet Forms",
  "Smartsheet Reports",
  "Dashboards",
  "Automation Workflows",
];

const impacts = [
  "Reduced manual routing and follow-ups",
  "Improved visibility across hiring stages",
  "Standardized applicant tracking",
  "Enabled controlled faculty self-service review",
  "Supported HR, Payroll, and Finance handoff readiness",
  "Created scalable reporting across roles and academic terms",
];

export const metadata = {
  title: "Student Hiring Management Platform",
  description:
    "A Smartsheet-based workflow and reporting platform for student hiring operations.",
};

export default function StudentHiringCaseStudyPage() {
  return (
    <main className={styles.casePage}>
      <section className={styles.caseHero}>
        <div className={styles.inner}>
          <Link className={styles.backLink} href="/#projects">
            Back to Projects
          </Link>
          <p className={styles.eyebrow}>SELECTED SOLUTION</p>
          <h1>Student Hiring Management Platform</h1>
          <p className={styles.subtitle}>
            A Smartsheet-based workflow and reporting platform designed to streamline student
            hiring operations across faculty, HR, Payroll, Finance, and administrative teams.
          </p>
          <div className={styles.tagRow} aria-label="Project tags">
            {heroTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className={styles.actionRow}>
            <Link
              className={`${styles.button} ${styles.buttonPrimary}`}
              href="/projects/student-hiring-management-platform/architecture"
            >
              View Architecture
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
            <p className={styles.eyebrow}>PROJECT &middot; OVERVIEW</p>
            <h2>Project Overview</h2>
          </header>
          <div className={styles.cardGrid}>
            <article className={`${styles.card} ${styles.wideCard}`}>
              <h3>Centralized hiring operations</h3>
              <p>
                The Student Hiring Management Platform centralizes student hiring intake,
                applicant routing, faculty review, interview tracking, offer decisions, and
                reporting into a structured Smartsheet-based workflow ecosystem.
              </p>
              <p>
                The solution supports hiring workflows for Instructional Assistants, Markers,
                Proctors, PRISM roles, and Research Assistants.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>BUSINESS &middot; PROBLEM</p>
            <h2>Business Problem</h2>
            <p>
              Student hiring workflows often involve multiple stakeholders, forms, spreadsheets,
              emails, approvals, and manual status updates. This creates fragmented data, limited
              visibility, inconsistent tracking, and high manual follow-up effort.
            </p>
          </header>
          <article className={styles.card}>
            <h3>Pain Points</h3>
            <ul className={styles.list}>
              {painPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>SOLUTION &middot; DESIGN</p>
            <h2>Solution</h2>
            <p>
              The platform uses a centralized Smartsheet intake structure, role-based routing,
              Dynamic View access control, DataMesh synchronization, automated notifications,
              reports, and dashboards to improve process visibility and reduce manual coordination.
            </p>
          </header>
          <article className={styles.card}>
            <h3>Solution Capabilities</h3>
            <ul className={styles.list}>
              {capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>ROLE &middot; DELIVERY</p>
            <h2>My Role as Business Solutions Developer</h2>
            <p>
              I worked on requirements gathering, workflow design, Smartsheet solution
              architecture, Dynamic View configuration, reporting structure, automation logic,
              documentation, and stakeholder support.
            </p>
          </header>
          <article className={styles.card}>
            <h3>Responsibilities</h3>
            <ul className={styles.list}>
              {responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>TOOLS &middot; PLATFORM</p>
            <h2>Tools Used</h2>
          </header>
          <div className={styles.pillGrid}>
            {tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.inner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>IMPACT &middot; OUTCOMES</p>
            <h2>Business Impact</h2>
          </header>
          <div className={styles.impactGrid}>
            {impacts.map((impact) => (
              <article className={styles.impactCard} key={impact}>
                <span aria-hidden="true" />
                <h3>{impact}</h3>
              </article>
            ))}
          </div>
          <article className={styles.noteCard}>
            <h3>Confidentiality Note</h3>
            <p>
              This case study is a portfolio-safe summary of the solution design, workflow
              architecture, and business impact. It does not include confidential student data,
              private institutional links, or sensitive internal records.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.bottomBand}>
        <div className={styles.inner}>
          <div className={styles.bottomCta}>
            <Link
              className={`${styles.button} ${styles.buttonPrimary}`}
              href="/projects/student-hiring-management-platform/architecture"
            >
              View Architecture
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
