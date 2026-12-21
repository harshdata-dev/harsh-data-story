// All portfolio content lives here, taken from Harsh's resume.

export const profile = {
  name: "Harsh",
  role: "Data Analyst",
  location: "Guelph, Ontario",
  email: "harsh.data.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/harsht1711/",
  github: "https://github.com/harshdata-dev",
};

export const stats = [
  { value: "366K+", label: "transactions analyzed" },
  { value: "$38M+", label: "revenue reported on" },
  { value: "3.84M", label: "sales records modelled" },
  { value: "99.8%", label: "pipeline uptime kept" },
];

export const skills = [
  {
    group: "BI & Visualization",
    items: ["Power BI", "Tableau", "Streamlit", "KPI Monitoring", "Dashboards"],
  },
  {
    group: "Analysis & Programming",
    items: ["SQL (MySQL, MS SQL Server)", "Python (Pandas, NumPy)", "R", "Excel", "Power Query"],
  },
  {
    group: "Data Modeling & Engineering",
    items: ["Data Modeling", "Relational Databases", "ETL Pipelines", "AWS S3", "Git/GitHub"],
  },
  {
    group: "Governance & Quality",
    items: [
      "Data Dictionaries",
      "Data Mapping Specs",
      "Metric Definitions",
      "Data Validation",
      "Reconciliation",
    ],
  },
  {
    group: "Automation",
    items: ["Power Automate", "SharePoint Online", "Microsoft 365", "Workflow Automation"],
  },
];

export const education = [
  {
    school: "University of Guelph",
    degree: "Master of Science in Data Science",
    period: "2024 – 2025",
    place: "Guelph, Ontario",
  },
  {
    school: "Sharda University",
    degree: "Bachelor of Technology in Computer Science",
    period: "2019 – 2023",
    place: "Noida, India",
  },
];

export const experience = [
  {
    title: "Data Reporting Analyst",
    org: "University of Guelph · Athletics & Recreation",
    period: "May 2026 – Sep 2026",
    place: "Guelph, ON",
    points: [
      "Documented data mapping specifications and business rules for a 20-table ActiveNet Insights database, and built its data dictionary.",
      "Turned business questions on usage, segmentation and revenue into reporting requirements tied to reliable data sources.",
      "Defined Power BI dashboard concepts and KPIs for facility utilization and revenue performance.",
    ],
  },
  {
    title: "Data Analyst",
    org: "University of Guelph · Athletics & Recreation",
    period: "Apr 2025 – Aug 2025",
    place: "Guelph, ON",
    points: [
      "Analyzed 366K+ transaction records ($38M+ revenue) and turned the findings into KPI reports that informed resource planning.",
      "Built and maintained Power BI and Tableau dashboards on Microsoft 365 data for executive and operational reviews.",
      "Automated reporting and approval workflows with Power Automate and SharePoint Online.",
    ],
  },
  {
    title: "Software Engineer Intern",
    org: "Cosmotech AI · Department of Research",
    period: "Jan 2023 – Oct 2023",
    place: "Noida, UP",
    points: [
      "Built a Rate System in ASP.NET, C# and MSSQL, defining the metrics behind automated employee and service evaluations.",
      "Led the upgrade of a Device Management System (Python, Django, Flask, BACnet), cutting manual effort by 20%.",
    ],
  },
  {
    title: "Data Analyst Intern",
    org: "AbsolutData Research & Analytics",
    period: "Jul 2022 – Nov 2022",
    place: "Gurugram, Haryana",
    points: [
      "Built an end-to-end ERP data pipeline for Abbott Chemicals with ETL into AWS S3, improving data accessibility by 30%.",
      "Kept 99.8% uptime across production pipelines by monitoring refreshes and investigating discrepancies early.",
    ],
  },
];

export const projects = [
  {
    name: "IPL Analytics Dashboard",
    date: "Apr 2026",
    metric: "278K+",
    metricLabel: "ball-by-ball records",
    summary:
      "End-to-end pipeline across 1,169 matches and 18 seasons, with 5 interactive KPI tabs for non-technical users, deployed live on Streamlit Cloud.",
    stack: ["Python", "Streamlit", "Plotly", "SQL"],
  },
  {
    name: "Global Car Sales Dashboard",
    date: "Mar 2026",
    metric: "3.84M",
    metricLabel: "sales records, 47 countries",
    summary:
      "Standardized currencies, regions and categories, surfaced 25% EV growth and 18% seasonal revenue shifts, and delivered 5 recommendations for executives.",
    stack: ["Python", "Tableau", "SQL"],
  },
  {
    name: "Toronto Gentrification Explorer",
    date: "Jul 2025",
    metric: "500",
    metricLabel: "grid cells across 25 wards",
    summary:
      "Co-developed a risk-forecasting dashboard for 2023–2028 with year-over-year change detection, Leaflet maps, ward rankings and CSV export for planners.",
    stack: ["R", "Shiny", "Leaflet", "sf"],
  },
  {
    name: "Canada Crime Watch Dashboard",
    date: "Jan 2025",
    metric: "3",
    metricLabel: "levels: national, provincial, city",
    summary:
      "Co-developed an interactive dashboard on crime trends, clearance rates and youth vs. adult involvement, with filters, comparisons and exports. Deployed on shinyapps.io.",
    stack: ["R", "Shiny", "Plotly", "Leaflet"],
  },
];

export const leadership = {
  title: "President, GitHub Club",
  org: "Sharda University",
  period: "2022 – 2023",
  summary:
    "Led a 1,000+ member technical community, ran 8 large events with 750+ participants, and headed Technovation, the university's largest hackathon.",
};
