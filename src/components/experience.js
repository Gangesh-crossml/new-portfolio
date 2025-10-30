import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Briefcase, Calendar } from 'lucide-react'

const jobs = [
  {
    title: "Software Engineer",
    company: "CrossML Pvt. Ltd.",
    date: "Current",
    duties: [
      "Built web applications with scalable, serverless architecture using AWS services like Lambda, S3, CloudFormation, RDS, and DynamoDB.",
      "Developed real-time features using Django Channels for handling WebSocket connections and asynchronous communication.",
      "Designed and implemented dynamic web pages using Django Templates with Bootstrap for responsive front-end development.",
      "Integrated Azure Active Directory (AD) for secure authentication and implemented Multi-Factor Authentication (MFA) for enhanced security.",
      "Integrated RESTful APIs with Django for efficient data exchange between the frontend and backend.",
      "Optimized database queries and improved application performance with Django ORM and custom query sets."

    ]
  },
  {
    title: "Software Engineer",
    company: "Sevya-it Pvt. Ltd.",
    date: "Previous",
    duties: [
      "Implemented user-friendly Restful APIs using Flask/Django/FastAPI and contributed to the development of efficient and scalable web applications.",
      "Conducted precise statistical analysis using Pandas, Numpy and Matplotlib, to enhance LLM application development.",
      "Created interactive chatbots, significantly enhancing user experience and enabling seamless communication."
      
    ]
  }
]

export default function Experience() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Work Experience</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-8">
            {jobs.map((job, index) => (
              <div key={index} className="relative pl-6 border-l-2 border-muted">
                <div className="absolute left-[-9px] top-2 w-4 h-4 bg-background border-2 border-primary rounded-full"></div>
                <h3 className="text-xl font-semibold">{job.title}</h3>
                <CardDescription className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  {job.company}
                </CardDescription>
                <CardDescription className="flex items-center gap-2 mb-2">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {job.date}
                </CardDescription>
                <ul className="list-disc list-inside space-y-1">
                  {job.duties.map((duty, dutyIndex) => (
                    <li key={dutyIndex}>{duty}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}