
import { Skill, Project, Experience, Achievement } from '../types';

export const SKILLS: Skill[] = [
  {
    name: "AWS Infrastructure",
    level: 95,
    category: "Cloud",
    tools: ["VPC", "EC2", "S3", "Lambda", "RDS", "Route53"],
    description: "Designing high-availability multi-region architectures."
  },
  {
    name: "Kubernetes & Docker",
    level: 90,
    category: "Containers",
    tools: ["EKS", "Helm", "Kustomize", "ArgoCD"],
    description: "Orchestrating containerized microservices at scale."
  },
  {
    name: "Terraform & CloudFormation",
    level: 88,
    category: "IaC",
    tools: ["Terragrunt", "Ansible", "Pulumi"],
    description: "Provisioning immutable infrastructure with automated drift detection."
  },
  {
    name: "Jenkins & GitHub Actions",
    level: 92,
    category: "CI/CD",
    tools: ["GitLab CI", "CircleCI", "Tekton"],
    description: "Building robust pipelines with automated testing and security scanning."
  },
  {
    name: "Prometheus & Grafana",
    level: 85,
    category: "Monitoring",
    tools: ["Datadog", "ELK Stack", "CloudWatch"],
    description: "Full-stack observability and incident response management."
  },
  {
    name: "Python & Go",
    level: 80,
    category: "Scripting",
    tools: ["Bash", "PowerShell", "Rust"],
    description: "Custom automation tools and system-level performance tuning."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "multi-cloud-k8s",
    title: "Global Hybrid Cloud Migration",
    summary: "Migrated 200+ microservices from on-premise to AWS EKS with zero downtime.",
    problem: "Legacy monolithic architecture was failing to scale, leading to 15% annual revenue loss from outages.",
    solution: "Implemented a blue/green deployment strategy using EKS and Istio Service Mesh with automated failover.",
    outcome: "Reduced deployment time from 4 hours to 8 minutes and improved uptime to 99.99%.",
    techStack: ["AWS", "EKS", "Terraform", "Istio", "Jenkins"],
    metrics: [
      { label: "Deployment Speed", value: "+3000%" },
      { label: "Cost Reduction", value: "40%" },
      { label: "Uptime", value: "99.99%" }
    ],
    badges: ["Enterprise Scale", "Zero Downtime"]
  },
  {
    id: "iac-standardization",
    title: "Self-Service Infrastructure Platform",
    summary: "Built an Internal Developer Platform (IDP) using Backstage and Terraform.",
    problem: "Dev teams waited weeks for infrastructure provisioning due to manual bottlenecks.",
    solution: "Standardized IaC modules and provided a self-service CLI for environment spin-up.",
    outcome: "Reduced lead time for new environments from 14 days to 15 minutes.",
    techStack: ["Terraform", "Go", "Backstage", "GitHub Actions"],
    metrics: [
      { label: "Lead Time", value: "-98%" },
      { label: "Dev Satisfaction", value: "4.8/5" }
    ],
    badges: ["DevEx Focused", "Automation First"]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Senior DevOps Engineer",
    company: "CloudCore Systems",
    period: "2021 - Present",
    description: [
      "Leading the Cloud Infrastructure team in architectural redesign.",
      "Managing $2M/year AWS budget with significant optimization strategies."
    ],
    highlights: ["AWS Certified Solutions Architect", "Reduced OpEx by 25%"]
  },
  {
    role: "Site Reliability Engineer",
    company: "DataFlow Corp",
    period: "2018 - 2021",
    description: [
      "Designed self-healing systems reducing manual intervention by 60%.",
      "Implemented central logging and monitoring for distributed systems."
    ],
    highlights: ["Terraform Guru Award", "Zero Major Incidents in 2020"]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: "aws-pro", title: "AWS Solutions Architect Professional", issuer: "Amazon Web Services", date: "2023", type: "certification" },
  { id: "cka", title: "Certified Kubernetes Administrator", issuer: "Cloud Native Computing Foundation", date: "2022", type: "certification" },
  { id: "hashi-tf", title: "HashiCorp Certified: Terraform Associate", issuer: "HashiCorp", date: "2022", type: "certification" }
];
