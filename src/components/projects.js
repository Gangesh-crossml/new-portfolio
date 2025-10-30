import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code } from 'lucide-react'

const projects = [
    {
      title: "Sentiment Analysis System",
      description: `
        Developed an NLP-powered sentiment analysis engine for monitoring user conversations from Slack and Email using Azure OpenAI.
        Created connectors for Slack APIs and Email pipelines for automated data collection and processing.
        Engineered prompt-based emotion classification using OpenAI GPT models for sentiment accuracy.
        Designed interactive dashboards for real-time sentiment tracking, communication health, and trend visualization.
        Enabled stakeholders to track conversation health metrics and user satisfaction indicators.
      `,
      technologies: "Azure OpenAI, Python, Django, Slack API, Power BI, NLP, GPT Models",
      year: "2025"
    },
    {
      title: "Intelligent Regulatory Automation Platform using AWS Bedrock & CrewAI",
      description: `
        Designed and developed a regulatory submission automation platform leveraging Python, Django, AWS Lambda, and CrewAI.
        Automated ICH v3.2 XML generation, reducing manual effort by 70% in regulatory document preparation.
        Built an AI conversational assistant using LangChain + CrewAI for contextual document search, summarization, and editing.
        Implemented text embedding pipelines via AWS Bedrock (Claude 3) and Qdrant for intelligent document retrieval.
        Enabled AI-assisted editing and compliance validation with export-ready Word/PDF generation.
        Deployed scalable architecture with Docker containers and CI/CD pipelines for production reliability.
      `,
      technologies: "AWS Bedrock, CrewAI, LangChain, Django, Python, Qdrant, Docker, CI/CD",
      year: "2025"
    },
    {
      title: "Trading Platform Backend (Power, Gas & Renewables)",
      description: `
        Built real-time trading backend using Django with support for WebSockets and Django Channels.
        Implemented live market data integration, P&L tracking, and risk monitoring for traders.
        Optimized MySQL queries and indexing, improving backend response times by 40%.
      `,
      technologies: "Django, WebSockets, MySQL, Channels, REST APIs, Real-time Systems",
      year: "2024"
    },
    {
      title: "School Management System",
      description: `
        Architected a full-stack school management solution with secure user access, subscriptions, and workflow automation.
        Built a scalable, multi-role backend for admin, student, and staff management.
        Enhanced data security and backend performance through optimized Django ORM and caching strategies.
      `,
      technologies: "Django, PostgreSQL, AWS S3, Bootstrap, JavaScript",
      year: "2023"
    }
  ]
  

export default function Projects() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Projects</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {projects.map((project, index) => (
            <div key={index} className="flex items-start space-x-4">
              <Code className="h-6 w-6 mt-1" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <CardDescription className="text-sm text-muted-foreground">
                  {project.description}
                </CardDescription>
                <p className="text-sm mt-2"><strong>Technologies:</strong> {project.technologies}</p>
                <p className="text-sm text-muted-foreground">{project.year}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
