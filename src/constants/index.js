import {
  backend,
  Securty,
  Services,
  jobit,
  subflow,
  web,
} from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "skills", title: "Skills" },
  { id: "education", title: "Education" },
  { id: "experience", title: "Work" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

export const services = [
  {
    title: ".NET Backend",
    description: "REST APIs, data models, and services built with ASP.NET Core 8.",
    icon: backend,
  },
  {
    title: "Multi-Tenant SaaS",
    description: "Tenant isolation, plans, permissions, and subscription billing.",
    icon: Services,
  },
  {
    title: "Secure Integrations",
    description: "JWT/OAuth2, Stripe webhooks, and background jobs.",
    icon: Securty,
  },
  {
    title: "React Interfaces",
    description: "Responsive product and admin screens with clean state handling.",
    icon: web,
  },
];

export const skillGroups = [
  {
    title: "Backend",
    items: ["C#", "ASP.NET Core 8", "Entity Framework Core", "REST APIs", "JWT / OAuth2"],
  },
  {
    title: "Data & Integration",
    items: ["PostgreSQL", "SQL Server", "Redis", "Stripe webhooks", "Swagger / OpenAPI"],
  },
  {
    title: "Architecture",
    items: ["Multi-tenancy", "RBAC permissions", "Clean Architecture", "Quartz.NET jobs"],
  },
  {
    title: "Frontend & Delivery",
    items: ["React", "TypeScript", "Tailwind CSS", "Docker", "GitHub Actions"],
  },
];

export const education = {
  degree: "Bachelor's Degree in Physics",
  focus: "Energy Physics",
  period: "2021 – 2025",
  summary:
    "Analytical, math-driven training applied to software design, data modeling, and systems thinking.",
  coursework: [
    "Algorithms & Data Structures",
    "Binary Systems",
    "Programming Principles (OOP)",
  ],
};

export const experiences = [
  {
    title: "SubFlow — Multi-Tenant SaaS Platform",
    company_name: "Independent project",
    date: "Portfolio project",
    points: [
      "Architected tenant isolation with EF Core global query filters and JWT-based tenant context.",
      "Modeled 20+ entities for tenants, users, plans, payments, and permissions with PostgreSQL migrations.",
      "Built REST APIs for subscriptions, pricing, users, and analytics with consistent response handling.",
      "Integrated Stripe Checkout and signature-verified webhooks; automated email and lifecycle jobs.",
      "Added Redis caching, Docker Compose, and GitHub Actions for repeatable delivery.",
    ],
  },
  {
    title: "Full-Stack E-Commerce Platform",
    company_name: "Independent project",
    date: "Portfolio project",
    points: [
      "Built a three-tier REST API for products, cart, checkout, users, and transactions.",
      "Secured access with HttpOnly-cookie JWT and role-based permissions.",
      "Integrated Stripe PaymentIntents with 3-D Secure and webhook confirmation.",
      "Added multi-currency pricing, address validation, filtering, and Swagger documentation.",
    ],
  },
];

export const projects = [
  {
    name: "SubFlow — Multi-Tenant SaaS",
    description:
      "A .NET 8 platform for subscription products: tenant isolation, plans and permissions, Stripe billing, analytics, and automated lifecycle jobs. The featured project on this portfolio.",
    tags: [
      { name: "ASP.NET Core", color: "bg-accent/15 text-accent" },
      { name: "React", color: "bg-sky-500/15 text-sky-300" },
      { name: "PostgreSQL", color: "bg-teal-500/15 text-teal-300" },
      { name: "Docker", color: "bg-slate-500/20 text-slate-200" },
    ],
    image: subflow,
    source_code_link: "https://github.com/Dhia1111/subflow",
    featured: true,
  },
  {
    name: "E-Commerce Platform",
    description:
      "A full-stack store with a .NET backend and React interface, including secure Stripe payments, multi-currency pricing, admin workflows, and documented APIs.",
    tags: [
      { name: "ASP.NET Core", color: "bg-accent/15 text-accent" },
      { name: "React", color: "bg-sky-500/15 text-sky-300" },
      { name: "Stripe", color: "bg-teal-500/15 text-teal-300" },
    ],
    image: jobit,
    source_code_link: "https://github.com/Dhia1111/ecommerce_backend1",
  },
];
