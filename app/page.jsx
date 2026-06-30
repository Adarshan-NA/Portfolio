import Link from "next/link";
import VideoIntro from "@/components/VideoIntro";
import styles from "./page.module.css";

const emailHref = "mailto:adarshansekar@gmail.com?subject=Portfolio%20Inquiry";

const projects = [
  {
    title: "ProcureFlow AI",
    category: "Power Platform \u00b7 Procurement Automation",
    description:
      "An end-to-end procurement management system built with Power Apps, Power Automate, Dataverse, and SharePoint. The solution supports purchase request submission, dynamic multi-level approvals, automated notifications, invoice management, and real-time request tracking.",
    highlights: [
      "Dynamic approval routing",
      "Dataverse-backed relational data model",
      "SharePoint invoice storage",
      "Automated approval notifications",
      "Real-time procurement tracking",
      "Power BI reporting-ready architecture",
    ],
    tech: ["Power Apps", "Power Automate", "Dataverse", "SharePoint", "Power BI", "AI Builder"],
    actions: [
      {
        label: "GitHub",
        href: "https://github.com/Adarshan-NA/Procure-Flow-PowerPlatform",
        external: true,
      },
      {
        label: "App Demo",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7470814636620046336/",
        external: true,
      },
    ],
    flagship: true,
  },
  {
    title: "Student Hiring Management Platform",
    category: "Smartsheet \u00b7 Workflow Automation \u00b7 Reporting",
    description:
      "A scalable hiring automation platform designed for Lazaridis School of Business & Economics to support student hiring workflows across roles such as IA, Marker, Proctor, and Research Assistant. The platform improves faculty visibility, automates routing, and centralizes hiring operations.",
    highlights: [
      "End-to-end hiring workflow automation",
      "Faculty-facing dashboard and reports",
      "Interview selection and outcome tracking",
      "Offer management process",
      "Access-controlled reporting",
      "HR, Payroll, and Finance workflow support",
    ],
    tech: ["Smartsheet", "Dynamic View", "DataMesh", "Reporting Dashboards", "Automation Workflows"],
    actions: [
      { label: "View Case Study", href: "/projects/student-hiring-management-platform" },
      { label: "Architecture", href: "/projects/student-hiring-management-platform/architecture" },
      {
        label: "GitHub Docs",
        href: "https://github.com/Adarshan-NA/Student-Hiring-Managemnet-Platform",
        external: true,
      },
    ],
  },
  {
    title: "Absence Manager",
    category: "Power Platform \u00b7 HR Automation",
    description:
      "An absence management solution built using Power Apps and Power Automate to streamline leave requests, role-based access, approval routing, and HR follow-ups.",
    highlights: [
      "Employee absence request submission",
      "Role-based access control",
      "Automated approval routing",
      "HR visibility and tracking",
      "Reduced manual follow-ups",
      "Improved approval turnaround time",
    ],
    tech: ["Power Apps", "Power Automate", "SharePoint"],
    actions: [
      {
        label: "GitHub",
        href: "https://github.com/Adarshan-NA/Absence-Manager-PowerPlatform",
        external: true,
      },
      {
        label: "App Demo",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7404180540829937664/",
        external: true,
      },
    ],
  },
  {
    title: "Expense Tracker",
    category: "Power Platform \u00b7 Finance Workflow",
    description:
      "A finance-focused expense tracking application designed to help users submit, monitor, and manage expense records through a structured digital workflow.",
    highlights: [
      "Expense submission and tracking",
      "Approval-ready workflow design",
      "Structured data capture",
      "Status-based monitoring",
      "Reporting-ready data model",
      "Clean user interface for business users",
    ],
    tech: ["Power Apps", "Power Automate", "SharePoint", "Power BI"],
    actions: [
      {
        label: "GitHub",
        href: "https://github.com/Adarshan-NA/Expense-Tracker-PowerPlatform",
        external: true,
      },
      {
        label: "App Demo",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7397665110464368640/",
        external: true,
      },
    ],
  },
];

const experiences = [
  {
    company: "Lazaridis School of Business & Economics",
    initials: "LS",
    role: "Business Solutions Developer",
    location: "Waterloo, Canada",
    period: "May 2025 - Present",
    description:
      "Developing business intelligence, reporting, workflow automation, and operational solutions that improve visibility, efficiency, and decision-making across academic and administrative departments.",
    metrics: [
      { value: "70%", label: "Reduction in manual intervention" },
      { value: "35%", label: "Reduction in reporting errors" },
      { value: "60%", label: "Reduction in follow-ups" },
    ],
    impacts: [
      "Delivered stakeholder-facing reporting and operational dashboards.",
      "Led requirements gathering and business process improvement initiatives.",
      "Improved workflow visibility with Smartsheet and SharePoint integrations.",
    ],
    focus: [
      "Business Intelligence",
      "Workflow Automation",
      "Smartsheet Solutions",
      "SharePoint Integration",
      "Operational Reporting",
    ],
  },
  {
    company: "HCL Tech",
    initials: "HCL",
    role: "Software Engineer",
    location: "Chennai, India",
    period: "August 2021 - June 2024",
    description:
      "Developed enterprise applications, reporting solutions, workflow automation, and analytics platforms supporting regulated business environments and global stakeholders.",
    metrics: [
      { value: "30%", label: "Improved dashboard performance" },
      { value: "Power BI", label: "Enterprise dashboard delivery" },
      { value: "Power Apps", label: "Business workflow applications" },
    ],
    impacts: [
      "Built onboarding and operational workflow applications.",
      "Integrated dashboards across SharePoint, APIs, and enterprise sources.",
      "Automated approvals and notifications using Power Automate.",
    ],
    focus: [
      "Power Platform",
      "Power BI",
      "Enterprise Applications",
      "SQL & Reporting",
      "Workflow Automation",
    ],
  },
];

const specializations = [
  "Business Intelligence",
  "Power Platform",
  "Dynamics 365",
  "Business Analysis",
  "Automation",
  "Data Analytics",
  "AI Solutions",
];

const capabilities = [
  {
    title: "Business Intelligence & Analytics",
    icon: "BI",
    score: 95,
    description:
      "Transforming data into actionable insights through reporting, dashboards, KPI tracking, and analytics solutions.",
    skills: [
      "Power BI",
      "DAX",
      "Power Query",
      "Data Modeling",
      "Data Visualization",
      "KPI Reporting",
      "Dashboard Development",
      "Data Analysis",
    ],
  },
  {
    title: "Power Platform Development",
    icon: "PP",
    score: 90,
    description:
      "Building low-code business applications and workflow automation solutions that streamline operations and improve productivity.",
    skills: [
      "Power Apps",
      "Power Automate",
      "Dataverse",
      "AI Builder",
      "Copilot Studio",
      "Model-Driven Apps",
      "Canvas Apps",
      "Business Process Automation",
    ],
  },
  {
    title: "Dynamics 365 & CRM Solutions",
    icon: "D365",
    score: 90,
    description:
      "Designing and configuring Dynamics 365 solutions that streamline customer, employee, and operational processes through structured workflows, automation, reporting, and case management.",
    skills: [
      "Dynamics 365 CRM",
      "Dynamics 365 Customer Service",
      "Case Management",
      "Workflow Configuration",
      "Business Process Flows",
      "Model-Driven Applications",
      "Forms & Views Configuration",
      "Security Roles",
      "Power Platform Integration",
      "Reporting & Analytics",
    ],
  },
  {
    title: "Business Analysis & Delivery",
    icon: "BA",
    score: 90,
    description:
      "Bridging business and technology through requirements gathering, stakeholder engagement, process mapping, and solution delivery.",
    skills: [
      "Requirements Gathering",
      "Stakeholder Management",
      "Process Mapping",
      "User Stories",
      "Agile",
      "Scrum",
      "SDLC",
      "Documentation",
    ],
  },
  {
    title: "Data & Integration",
    icon: "DI",
    score: 85,
    description:
      "Designing reliable data structures, integrations, and reporting pipelines across enterprise platforms.",
    skills: [
      "SQL",
      "REST APIs",
      "Data Transformation",
      "ETL Concepts",
      "Relational Databases",
      "SharePoint Lists",
      "Data Governance",
      "Data Validation",
    ],
  },
  {
    title: "Enterprise Solutions",
    icon: "ES",
    score: 85,
    description:
      "Delivering scalable business systems that support collaboration, reporting, compliance, and operational efficiency.",
    skills: [
      "Smartsheet",
      "SharePoint",
      "Microsoft 365",
      "Dynamic View",
      "DataMesh",
      "JIRA",
      "Confluence",
      "ServiceNow",
    ],
  },
  {
    title: "Development & Automation",
    icon: "DA",
    score: 75,
    description:
      "Supporting modern solution development through programming, scripting, and application customization.",
    skills: [
      "JavaScript",
      "React",
      "Python",
      "Git",
      "Responsive Design",
      "Application Development",
    ],
  },
];

const education = [
  {
    institution: "Wilfrid Laurier University",
    program: "Master of Applied Computing, Co-op Program",
    location: "Waterloo, Ontario",
    period: "2024 \u2013 2026",
    credential: "CGPA: 3.95 / 4.0",
    focus: [
      "Applied Computing",
      "Business Intelligence",
      "Software Development",
      "Data Analytics",
      "Enterprise Solutions",
    ],
    featured: true,
  },
  {
    institution: "Loyola ICAM College of Engineering and Technology",
    program: "Bachelor of Engineering in Computer Science",
    location: "Chennai, India",
    period: "2017 \u2013 2021",
    focus: ["Computer Science", "Software Engineering", "Programming", "Databases", "Systems Design"],
  },
];

const contactDetails = [
  {
    label: "Name",
    value: "Adarshan Nagara Anthal",
    icon: "ID",
  },
  {
    label: "Location",
    value: "Waterloo, Ontario, Canada",
    icon: "LOC",
  },
  {
    label: "Email",
    value: "adarshansekar@gmail.com",
    href: emailHref,
    icon: "@",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/n-a-adarshan",
    href: "https://www.linkedin.com/in/n-a-adarshan/",
    icon: "IN",
  },
  {
    label: "GitHub",
    value: "github.com/Adarshan-NA",
    href: "https://github.com/Adarshan-NA",
    icon: "GH",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <VideoIntro />

      <section
        id="about"
        className={`${styles.aboutSection} ${styles.snapSection}`}
        aria-labelledby="about-title"
      >
        <div className={styles.aboutInner}>
          <article className={styles.aboutCard}>
            <div className={styles.aboutContent}>
              <p className={styles.eyebrow}>ABOUT &middot; PROFILE</p>
              <h2 id="about-title">Who I Am</h2>
              <p>
                I&apos;m Adarshan, a Business Solutions Developer and Applied
                Computing graduate focused on building practical, data-driven
                technology solutions. My work sits at the intersection of
                business intelligence, automation, enterprise applications, and
                AI-enabled workflows.
              </p>
              <p>
                I have experience developing Power BI dashboards, Power Platform
                applications, Smartsheet solutions, SharePoint-based systems,
                SQL-driven reporting, and automation workflows that improve
                visibility, reduce manual work, and support better business
                decisions.
              </p>
            </div>

            <div className={styles.focusPanel} aria-label="Core focus areas">
              <p>Core Focus Areas</p>
              <ul>
                <li>Business Intelligence &amp; KPI Reporting</li>
                <li>Power Platform Development</li>
                <li>Process Automation</li>
                <li>Data Analytics &amp; SQL Reporting</li>
                <li>AI-Enabled Business Solutions</li>
                <li>Enterprise Workflow Optimization</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section
        id="projects"
        className={`${styles.projectsSection} ${styles.snapSection}`}
        aria-labelledby="projects-title"
      >
        <div className={`${styles.sectionInner} ${styles.projectsHeader}`}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>SELECTED &middot; SOLUTIONS</p>
            <h2 id="projects-title">Featured Projects</h2>
            <p>
              Practical business solutions I&apos;ve designed using data,
              automation, enterprise applications, and AI-enabled workflows.
            </p>
          </header>
        </div>

        <div className={styles.projectStack}>
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={[
                styles.projectStep,
                styles[`step${index + 1}`],
                index === projects.length - 1 ? styles.lastProjectStep : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <article
                className={`${styles.projectCard} ${project.flagship ? styles.flagshipCard : ""}`}
              >
                <div className={styles.projectTopline}>
                  <p>{project.category}</p>
                  {project.flagship ? <span>Flagship Project</span> : null}
                </div>
                <h3>{project.title}</h3>
                <p className={styles.cardDescription}>{project.description}</p>

                <div className={styles.cardColumns}>
                  <div>
                    <h4>Highlights</h4>
                    <ul className={styles.highlightList}>
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Tech Stack</h4>
                    <div className={styles.pillList}>
                      {project.tech.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={styles.cardActions}>
                  {project.actions.map((action) =>
                    action.external ? (
                      <a
                        key={action.label}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {action.label}
                      </a>
                    ) : action.href.startsWith("/") ? (
                      <Link key={action.label} href={action.href}>
                        {action.label}
                      </Link>
                    ) : (
                      <a key={action.label} href={action.href}>
                        {action.label}
                      </a>
                    ),
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      <section
        id="experience"
        className={`${styles.experienceSection} ${styles.snapSection}`}
        aria-labelledby="experience-title"
      >
        <div className={styles.sectionInner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>EXPERIENCE &middot; IMPACT</p>
            <h2 id="experience-title">Professional Experience</h2>
            <p>
              Applying business intelligence, automation, reporting, and
              enterprise application development to solve real-world business
              challenges.
            </p>
          </header>

          <div className={styles.careerTimeline}>
            {experiences.map((experience) => (
              <article key={experience.company} className={styles.timelineEntry}>
                <div className={styles.timelineMarker} aria-hidden="true">
                  <span>{experience.initials}</span>
                </div>

                <div className={styles.timelineCard}>
                  <div className={styles.entryHeader}>
                    <div>
                      <p className={styles.period}>{experience.period}</p>
                      <h3>{experience.company}</h3>
                      <p className={styles.role}>{experience.role}</p>
                    </div>
                    <span>{experience.location}</span>
                  </div>

                  <div className={styles.metricsGrid}>
                    {experience.metrics.map((metric) => (
                      <div key={`${experience.company}-${metric.value}`} className={styles.metricBadge}>
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>

                  <p className={styles.timelineDescription}>{experience.description}</p>

                  <ul className={styles.compactImpactList}>
                    {experience.impacts.map((impact) => (
                      <li key={impact}>{impact}</li>
                    ))}
                  </ul>

                  <div className={styles.focusTags} aria-label={`${experience.company} focus areas`}>
                    {experience.focus.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="skills"
        className={`${styles.skillsSection} ${styles.snapSection}`}
        aria-labelledby="skills-title"
      >
        <div className={styles.sectionInner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>EXPERTISE &middot; TOOLKIT</p>
            <h2 id="skills-title">Technical Expertise</h2>
            <p>
              Technologies, platforms, and capabilities I use to build
              data-driven solutions, automate business processes, and deliver
              enterprise applications.
            </p>
          </header>

          <div className={styles.specializationRow} aria-label="Technical specializations">
            {specializations.map((specialization) => (
              <span key={specialization}>{specialization}</span>
            ))}
          </div>

          <div className={styles.capabilityGrid}>
            {capabilities.map((capability) => (
              <article
                key={capability.title}
                className={styles.capabilityCard}
                style={{ "--score": `${capability.score}%` }}
              >
                <div className={styles.capabilityTopline}>
                  <span className={styles.capabilityIcon} aria-hidden="true">
                    {capability.icon}
                  </span>
                  <div className={styles.scoreGroup}>
                    <span>{capability.score}%</span>
                    <i aria-hidden="true" />
                  </div>
                </div>

                <h3>{capability.title}</h3>
                <p>{capability.description}</p>

                <div className={styles.capabilitySkills}>
                  {capability.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="education"
        className={`${styles.educationSection} ${styles.snapSection}`}
        aria-labelledby="education-title"
      >
        <div className={styles.sectionInner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>EDUCATION &middot; CREDENTIALS</p>
            <h2 id="education-title">Education &amp; Credentials</h2>
            <p>
              Academic foundation in applied computing, software engineering,
              data, and enterprise technology solutions.
            </p>
          </header>

          <div className={styles.educationGrid}>
            {education.map((item) => (
              <article
                key={item.institution}
                className={`${styles.educationCard} ${item.featured ? styles.featuredEducation : ""}`}
              >
                <div className={styles.educationMeta}>
                  <span>{item.period}</span>
                  <span>{item.location}</span>
                </div>

                <h3>{item.institution}</h3>
                <p className={styles.educationProgram}>{item.program}</p>

                {item.credential ? (
                  <p className={styles.credentialBadge}>{item.credential}</p>
                ) : null}

                <div className={styles.educationFocus} aria-label={`${item.institution} focus areas`}>
                  {item.focus.map((focus) => (
                    <span key={focus}>{focus}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className={`${styles.contactSection} ${styles.snapSection}`}
        aria-labelledby="contact-title"
      >
        <div className={styles.contactInner}>
          <header className={styles.contactHeader}>
            <p className={styles.eyebrow}>CONTACT &middot; CONNECT</p>
            <h2 id="contact-title">Let&apos;s Build Something Meaningful</h2>
            <p>
              I&apos;m open to opportunities in Business Intelligence, Power
              Platform, Dynamics 365, Business Solutions, Data Analytics, and
              Automation.
            </p>
          </header>

          <div className={styles.contactDetailsGrid}>
            {contactDetails.map((detail) => {
              const content = (
                <>
                  <span className={styles.contactIcon} aria-hidden="true">
                    {detail.icon}
                  </span>
                  <span className={styles.contactText}>
                    <span>{detail.label}</span>
                    <strong>{detail.value}</strong>
                  </span>
                </>
              );

              return detail.href ? (
                <a
                  key={detail.label}
                  className={styles.contactDetail}
                  href={detail.href}
                  target={detail.href.startsWith("http") ? "_blank" : undefined}
                  rel={detail.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {content}
                </a>
              ) : (
                <div key={detail.label} className={styles.contactDetail}>
                  {content}
                </div>
              );
            })}
          </div>

          <div className={styles.contactActions}>
            <a className={styles.primaryContactAction} href={emailHref}>
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/n-a-adarshan/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn
            </a>
            <a
              href="https://github.com/Adarshan-NA"
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className={styles.siteFooter}>
        &copy; 2026 Adarshan Nagara Anthal. Built with curiosity, data, automation, and AI.
      </footer>
    </main>
  );
}
