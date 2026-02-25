import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Work | Adam King",
  description: "Adam King's professional work experience and career history.",
};

const jobs = [
  {
    title: "Senior Software Engineer",
    company: "Tech Innovations Inc.",
    period: "Jan 2022 – Present",
    location: "Remote",
    description:
      "Leading the development of a cloud-based SaaS platform serving 50,000+ users. Architected a microservices backend using Node.js and designed a React-based dashboard that reduced customer support tickets by 30%.",
    highlights: [
      "Built real-time collaboration features using WebSockets",
      "Reduced page load times by 40% through code-splitting and lazy loading",
      "Mentored 3 junior developers and led weekly code reviews",
      "Integrated CI/CD pipelines using GitHub Actions",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Digital Agency Co.",
    period: "Mar 2019 – Dec 2021",
    location: "New York, NY",
    description:
      "Developed custom web applications for clients across e-commerce, healthcare, and finance sectors. Worked closely with designers and product managers to deliver polished, high-performance products on tight deadlines.",
    highlights: [
      "Delivered 15+ client projects on time and within budget",
      "Built a reusable component library adopted across 8 projects",
      "Integrated Stripe, PayPal, and Shopify APIs for payment flows",
      "Optimized SQL queries, cutting report generation time by 60%",
    ],
  },
  {
    title: "Junior Web Developer",
    company: "StartupLab",
    period: "Jun 2017 – Feb 2019",
    location: "Boston, MA",
    description:
      "Joined as the first engineering hire at an early-stage startup. Helped build the core product from the ground up, wearing many hats including front-end development, API design, and DevOps.",
    highlights: [
      "Built the company's MVP in under 3 months",
      "Implemented RESTful APIs consumed by both web and mobile clients",
      "Set up hosting on AWS (EC2, S3, RDS)",
      "Contributed to a Series A fundraise by demoing the product to investors",
    ],
  },
];

export default function WorkPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-14">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">My Work Experience</h1>
        <p className="text-lg text-gray-500 max-w-2xl">
          A look at the roles I&apos;ve held, the companies I&apos;ve worked with, and the
          impact I&apos;ve made along the way.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-indigo-100 ml-3 hidden md:block" />

        <div className="space-y-12">
          {jobs.map((job, index) => (
            <div key={index} className="relative md:pl-12">
              {/* Dot on timeline */}
              <div className="absolute left-0 top-2 w-7 h-7 rounded-full bg-indigo-600 hidden md:flex items-center justify-center shadow">
                <span className="text-white text-xs font-bold">{index + 1}</span>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{job.title}</h2>
                    <p className="text-indigo-600 font-medium">{job.company}</p>
                  </div>
                  <div className="text-right text-sm text-gray-400">
                    <div>{job.period}</div>
                    <div>{job.location}</div>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{job.description}</p>
                <ul className="space-y-1.5">
                  {job.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mt-16 bg-indigo-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Education</h2>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              B.S. in Computer Science
            </h3>
            <p className="text-indigo-600 font-medium">State University</p>
          </div>
          <p className="text-sm text-gray-400 mt-1 sm:mt-0">2013 – 2017</p>
        </div>
      </div>
    </div>
  );
}
