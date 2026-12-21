// All portfolio content lives here, taken from Harsh's resume.

export const profile = {
  name: "Harsh",
  role: "Data Analyst",
  experience: "2+ years of experience",
  email: "harsh.data.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/harsht1711/",
  github: "https://github.com/harshdata-dev",
};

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
  },
  {
    school: "Sharda University",
    degree: "Bachelor of Technology in Computer Science",
    period: "2019 – 2023",
  },
];

export const experience = [
  {
    title: "Data Reporting Analyst",
    org: "University of Guelph · Athletics & Recreation",
    period: "May 2026 – Sep 2026",
    points: [
      "Documented data mapping specifications and business rules for the ActiveNet Insights database, and built its data dictionary.",
      "Turned business questions on usage, segmentation and revenue into reporting requirements tied to reliable data sources.",
      "Defined Power BI dashboard concepts and KPIs for facility utilization and revenue performance.",
    ],
  },
  {
    title: "Data Analyst",
    org: "University of Guelph · Athletics & Recreation",
    period: "Apr 2025 – Aug 2025",
    points: [
      "Analyzed 366K+ transaction records and turned the findings into KPI reports that informed resource planning.",
      "Built and maintained Power BI and Tableau dashboards on Microsoft 365 data for executive and operational reviews.",
      "Automated reporting and approval workflows with Power Automate and SharePoint Online.",
    ],
  },
  {
    title: "Software Engineer Intern",
    org: "Cosmotech AI · Department of Research",
    period: "Jan 2023 – Oct 2023",
    points: [
      "Built a Rate System in ASP.NET, C# and MSSQL, defining the metrics behind automated employee and service evaluations.",
      "Led the upgrade of a Device Management System (Python, Django, Flask, BACnet)to automate manual workflows.",
    ],
  },
  {
    title: "Data Analyst Intern",
    org: "AbsolutData Research & Analytics",
    period: "Jul 2022 – Nov 2022",
    points: [
      "Built an end-to-end ERP data pipeline for Abbott Chemicals with ETL into AWS S3to make reporting data easier to reach.",
      "Kept production pipelines reliable by monitoring refreshes and investigating discrepancies early.",
    ],
  },
];

export const projects = [
  {
    name: "IPL Analytics Dashboard",
    date: "Apr 2026",
    repo: "https://github.com/harshdata-dev/IPL-Matches-Dashboard",
    summary:
      "An end-to-end pipeline that turns ball-by-ball cricket data from 18 seasons into interactive KPI tabs anyone can read. Deployed live on Streamlit Cloud.",
    stack: ["Python", "Streamlit", "Plotly", "SQL"],
  },
  {
    name: "Global Car Sales Dashboard",
    date: "Mar 2026",
    repo: "https://github.com/harshdata-dev/Global_car_sales_dashboard",
    summary:
      "Cleaned and standardized worldwide car sales data, surfaced EV growth and seasonal revenue shifts, and turned them into recommendations for executives.",
    stack: ["Python", "Tableau", "SQL"],
  },
  {
    name: "Toronto Gentrification Explorer",
    date: "Jul 2025",
    repo: "https://github.com/harshdata-dev/canconnect",
    summary:
      "Co-developed a risk-forecasting dashboard for Toronto's wards with year-over-year change detection, Leaflet maps, ward rankings and CSV export for planners.",
    stack: ["R", "Shiny", "Leaflet", "sf"],
  },
  {
    name: "Canada Crime Watch Dashboard",
    date: "Jan 2025",
    repo: "https://github.com/harshdata-dev/crime_watch",
    summary:
      "Co-developed an interactive dashboard on crime trends, clearance rates and youth vs. adult involvement at national, provincial and city level.",
    stack: ["R", "Shiny", "Plotly", "Leaflet"],
  },
];

export const leadership = {
  title: "President, GitHub Club",
  org: "Sharda University",
  period: "2022 – 2023",
  summary:
    "Led a 1,000+ member technical community, ran its large events, and headed Technovation, the university's largest hackathon.",
};
