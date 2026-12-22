/* =========================================================================
   SITE CONTENT — edit everything here. No other file needs to change.
   Items marked  TODO  still need your input.
   ========================================================================= */

window.PROFILE = {
  firstName: "Rajshekar",
  lastName: "Chavakula",
  initials: "RC",
  photo: "assets/profile.jpg",        // hero portrait
  photoSmall: "assets/profile-sm.jpg", // contact avatar
  location: "Pune, Maharashtra, India",
  availability: "Open to collaborations",

  // Rotating words in the hero ("I build …")
  roles: [
    "backend architectures",
    "agentic AI workflows",
    "cloud-native platforms",
    "open-source software"
  ],

  headline: "Software Architect & Leader | Backend Architecture & Agentic AI Workflows | Open-Source Enthusiast",
  tagline:
    "Software architect with 20 years of building software, from PHP web apps to " +
    "cloud-native backends and agentic AI workflows.",

  about: [
    // TODO: review and adjust to your own voice (or paste your LinkedIn "About")
    "I'm a software architect and technical leader based in Pune. I focus on backend architecture and agentic AI workflows.",
    "My career started in 2006 as a PHP developer. Since then I've worked as a system architect at Tata Communications, led Go and Python engineering at GS Lab, and today I'm a Software Architect at Calsoft. There I work with generative-AI tools such as GitHub Copilot alongside cloud-native engineering.",
    "I build on AWS, GCP and Azure, design AI agents with LangChain and LangGraph, and enjoy contributing to open source."
  ],

  stats: [
    { value: 20, suffix: "+", label: "Years in software" },
    { value: 5,  suffix: "",  label: "Roles, developer to architect" },
    { value: 3,  suffix: "",  label: "Cloud platforms: AWS, GCP, Azure" },
    { value: 2,  suffix: "",  label: "Degrees in Computer Science" }
  ],

  experience: [
    // Add bullet points under "points" to describe what you did in each role.
    {
      role: "Software Architect",
      company: "Calsoft",
      period: "Dec 2021 — Present",
      location: "Pune, Maharashtra, India",
      points: [],
      tags: ["GitHub Copilot", "Generative AI Tools", "Agentic AI", "Cloud Native", "AWS", "GCP", "Azure", "Python"]
    },
    {
      role: "Lead Software Engineer",
      company: "GS Lab Pvt Ltd",
      period: "Jan 2018 — Dec 2021",
      location: "Pune / Pimpri-Chinchwad",
      points: [],
      tags: ["Go", "Java", "Kotlin","Angular", "React"]
    },
    {
      role: "Assistant Manager — IT / System Architect",
      company: "Tata Communications Ltd",
      period: "Mar 2013 — Jan 2018",
      location: "Pune / Pimpri-Chinchwad",
      points: [],
      tags: ["System Architecture", "IT"]
    },
    {
      role: "Senior Executive — Software Engineer",
      company: "Tata Communications Ltd. (fka VSNL)",
      period: "Sep 2011 — Feb 2013",
      location: "",
      points: [],
      tags: ["Software Engineering"]
    },
    {
      role: "Senior PHP Developer",
      company: "Webworxindia Pvt Ltd",
      period: "Aug 2006 — Sep 2011",
      location: "Pune",
      points: ["Worked as PHP Developer."],
      tags: ["PHP"]
    }
  ],

  skills: [
    { group: "Cloud & DevOps", icon: "cloud", items: ["Cloud", "AWS", "GCP", "Azure", "Cloud Native", "DevOps"] },
    { group: "Agentic AI", icon: "spark", items: ["Agentic AI & Harness", "LangChain", "LangGraph", "AI Agent Development", "Generative AI Tools", "GitHub Copilot"] },
    { group: "Languages & Frameworks", icon: "code", items: ["Golang", "React", "Java", "Python"] },
    { group: "Architecture & Leadership", icon: "users", items: ["Backend Architecture", "System Architecture", "Technical Leadership", "Open Source"] }
  ],

  projects: [
    {
      title: "Sensu — Open-Source Contributor",
      desc: "Contributor to Sensu, the open-source observability pipeline for monitoring cloud, container and infrastructure workloads.",
      tags: ["Open Source", "Go", "Observability"],
      link: "https://sensu.io"
    },
    // TODO: the three below are placeholders. Replace with your real projects or achievements.
    {
      title: "Platform Modernization",
      desc: "Moved a legacy system to a cloud-native architecture, cutting costs and speeding up releases.",
      tags: ["Cloud", "Architecture"],
      link: ""
    },
    {
      title: "AI-Assisted Workflows",
      desc: "Introduced generative-AI tooling that automated repetitive work and improved team productivity.",
      tags: ["GenAI", "Automation"],
      link: ""
    },
    {
      title: "Observability Overhaul",
      desc: "Built dashboards, alerting and SLOs that gave the team real-time insight and fewer incidents.",
      tags: ["Monitoring", "Reliability"],
      link: ""
    }
  ],

  education: [
    { title: "Master's Degree, Computer Science", org: "Savitribai Phule Pune University", period: "2005 — 2007" },
    { title: "Bachelor's Degree, Computer Science", org: "Savitribai Phule Pune University", period: "2002 — 2005" },
    { title: "HSC", org: "Nowrosjee Wadia College, Pune 411001", period: "2001" },
    { title: "SSC", org: "St Joseph High School, Pune 411001", period: "1999" }
  ],

  // Leave empty to hide the Certifications column.
  certifications: [],

  contact: {
    email: "ch.rajshekar@gmail.com", // TODO: the address you want shown
    linkedin: "https://www.linkedin.com/in/chavakula-rajshekar/",
    github: "https://github.com/chavakula",   // optional, e.g. "https://github.com/username"
    twitter: "https://x.com/indianpirates"   // optional
  },

  /* Contact form → Google Forms.
     1. Create a Google Form with 3 questions: Name, Email, Message.
     2. Settings: turn OFF "Collect email addresses" and any sign-in restriction.
     3. ⋮ → "Get pre-filled link", fill dummy values, copy the link. From it take:
          formId  : the long id in  /forms/d/e/<formId>/viewform
          entry.* : one id per question, e.g. entry.123456789
     4. Anti-abuse (applies even to people posting directly to Google, which skips this site's checks):
          For each question, ⋮ → "Response validation":
            Name    → Length · Maximum character count · 100
            Email   → Text · Email
            Message → Length · Maximum character count · 2000
     Leave formId empty to fall back to opening the visitor's email app. */
  googleForm: {
    formId: "1FAIpQLSdnwZl3xNeqjPAhwlOJFESy2BqxrOW4gTFBt__yOfd9krmwQg",
    fields: {
      name: "entry.441746013",    
      email: "entry.336098308",   
      message: "entry.685127896"
    }
  }
};
