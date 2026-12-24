import { ArrowUpRight } from 'lucide-react';

export function SelectedWork() {
  const secondaryProjects = [
    {
      num: '02',
      tag: 'AI & Data Viz',
      title: 'Orbyntra — AI Chart, Image & Video Studio',
      desc: 'Multimodal AI workspace for generating interactive charts from prompts or CSV/Excel uploads, editing images with before/after comparison, and creating videos with WebM export and zero-key demo mode.',
      lang: 'Next.js 15 · TypeScript · Recharts',
      url: 'https://github.com/sumanthrk00/Live-Chart-',
      liveUrl: 'https://live-chart-theta.vercel.app',
    },
    {
      num: '03',
      tag: 'Containers',
      title: 'Containerized Student Management System',
      desc: 'Containerized 4 backend services with Docker and Docker Compose, cutting environment setup from hours to under 15 minutes; managed Kubernetes workloads on AWS EC2 with Minikube and custom YAML manifests.',
      lang: 'Docker · Kubernetes · AWS EC2',
      url: 'https://github.com/sumanthrk00',
    },
    {
      num: '04',
      tag: 'Networking',
      title: 'Secure Multi-Tier Cloud Network Architecture',
      desc: 'Architected a multi-tier VPC with 2 public and 2 private subnets enforcing least-privilege access controls. Integrated ALB, CloudFront, NAT Gateway, SSM Session Manager, NGINX reverse proxy, and Apache + MariaDB.',
      lang: 'AWS VPC · ALB · NGINX · MariaDB',
      url: 'https://github.com/sumanthrk00',
    },
    {
      num: '05',
      tag: 'Serverless',
      title: 'Serverless REST API',
      desc: 'Designed and deployed a fully serverless REST API using AWS API Gateway, Lambda, and DynamoDB, delivering sub-millisecond NoSQL data access with IAM-based security and API throttling.',
      lang: 'Lambda · API Gateway · DynamoDB',
      url: 'https://github.com/sumanthrk00',
    },
  ];

  return (
    <section id="work" className="sec-ivory">
      <div className="in">
        <div>
          <div className="mb-[22px] flex items-center gap-[14px]">
            <span className="iv-label iv-signal">07</span>
            <span className="h-px w-[44px] bg-vermilion" />
            <span className="iv-label iv-muted">Projects</span>
            <span className="iv-label iv-muted ml-auto hidden sm:block">01 / 05</span>
          </div>
          <h2 className="max-w-[760px] text-[2rem] font-normal leading-[1.1] tracking-[-0.02em] text-graphite sm:text-[2.875rem]">
            Cloud systems and AI apps built end to end.
          </h2>
          <p className="mt-4 max-w-[600px] text-[18px] leading-[1.6] text-bodyink">
            Five projects spanning AI data visualization, multi-region serverless systems,
            Kubernetes orchestration, secure multi-tier VPCs, and REST APIs.
          </p>
        </div>

        {/* Flagship Big Card */}
        <div className="relative mt-10 grid border border-graphite bg-parchment shadow-[0_18px_36px_rgba(22,19,15,0.15)] lg:grid-cols-2">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-px bg-ruleline lg:block"
          />

          {/* Left Side */}
          <div className="px-6 pb-8 pt-7 sm:px-9">
            <div className="flex flex-wrap gap-2">
              <span className="tag-ivory">Multi-Region</span>
              <span className="tag-ivory">Serverless</span>
              <span className="tag-ivory">AWS</span>
              <span className="tag-ivory">Security</span>
            </div>

            <h3 className="mt-4 text-[1.75rem] font-normal leading-[1.1] tracking-[-0.02em] sm:text-[36px]">
              <a
                href="https://github.com/sumanthrk00"
                target="_blank"
                rel="noreferrer"
                className="lnk inline-flex items-start gap-2"
              >
                Multi-Region Serverless Data Dashboard
                <ArrowUpRight className="mt-2 h-5 w-5 shrink-0 text-vermilion" />
              </a>
            </h3>

            <p className="mt-6 border-l-2 border-vermilion pl-[18px] text-[26px] italic leading-[1.3] text-vermilion sm:text-[30px]">
              Globally distributed dashboard on AWS
            </p>

            <div className="my-6 flex flex-wrap gap-10">
              <div>
                <span className="block text-[38px] font-normal leading-none tracking-[-0.02em] sm:text-[44px]">
                  40%
                </span>
                <span className="iv-label iv-muted">Lower latency</span>
              </div>
              <div>
                <span className="block text-[38px] font-normal leading-none tracking-[-0.02em] sm:text-[44px]">
                  99.9%
                </span>
                <span className="iv-label iv-muted">Availability</span>
              </div>
            </div>

            <p className="text-[17px] leading-[1.7] text-bodyink">
              Built a globally distributed dashboard with AWS Lambda and Amazon Cognito supporting
              secure authentication for 100+ concurrent users, backed by CloudFront CDN and
              multi-region S3 replication.
            </p>
          </div>

          {/* Right Side */}
          <div className="px-6 pb-8 pt-7 sm:px-9">
            <div className="plate-ivory">
              <span className="inline-block relative aspect-[16/9] w-full object-cover">
                <img
                  src="/project-plate.jpg"
                  alt="Multi-Region Serverless Data Dashboard"
                  className="h-full w-full object-cover"
                />
              </span>
              <p className="cap-ivory">Plate 07 — Multi-Region Serverless Data Dashboard</p>
            </div>

            <ul className="mt-6 space-y-3">
              <li className="flex gap-3 text-[16px] leading-[1.6] text-bodyink">
                <span className="mt-[9px] h-[5px] w-[5px] shrink-0 bg-vermilion" />
                Secure authentication for 100+ concurrent users via AWS Lambda and Amazon Cognito
              </li>
              <li className="flex gap-3 text-[16px] leading-[1.6] text-bodyink">
                <span className="mt-[9px] h-[5px] w-[5px] shrink-0 bg-vermilion" />
                CloudFront CDN with multi-region S3 replication cutting latency by 40% (99.9% availability)
              </li>
              <li className="flex gap-3 text-[16px] leading-[1.6] text-bodyink">
                <span className="mt-[9px] h-[5px] w-[5px] shrink-0 bg-vermilion" />
                VPC peering and proxy routing eliminating public exposure of 3 backend services
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {['AWS Lambda', 'Amazon Cognito', 'CloudFront', 'S3', 'VPC'].map((tech) => (
                <span key={tech} className="chip-ivory">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7">
              <a
                href="https://github.com/sumanthrk00"
                target="_blank"
                rel="noreferrer"
                className="btn-ivory"
              >
                View on GitHub
                <ArrowUpRight className="h-[13px] w-[13px]" />
              </a>
            </div>
          </div>
        </div>

        {/* Secondary Projects Grid */}
        <div className="mt-10 grid border-l border-t border-ruleline lg:grid-cols-2">
          {secondaryProjects.map((p) => (
            <div
              key={p.num}
              className="wash-row flex h-full flex-col border-b border-r border-ruleline px-6 py-7"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="tag-ivory">{p.tag}</span>
                <span className="iv-label iv-muted">{p.num}</span>
              </div>
              <h3 className="mt-5 text-[21px] font-normal leading-[1.25] text-graphite">
                {p.title}
              </h3>
              <p className="mt-2.5 flex-1 text-[16px] leading-[1.6] text-bodyink">{p.desc}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-ruleline pt-4">
                <span className="iv-label iv-muted">{p.lang}</span>
                <div className="flex items-center gap-4">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="iv-label iv-signal lnk inline-flex shrink-0 items-center gap-1.5"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="iv-label iv-signal lnk inline-flex shrink-0 items-center gap-2"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
