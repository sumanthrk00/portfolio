export function Expertise() {
  const categories = [
    {
      num: '01',
      title: 'Languages',
      desc: 'Core programming languages for scripting, web, and systems.',
      chips: ['Python', 'JavaScript', 'C'],
    },
    {
      num: '02',
      title: 'Cloud (AWS) — Core',
      desc: 'Compute, serverless, APIs, storage, and content delivery.',
      chips: ['EC2', 'Lambda', 'API Gateway', 'S3', 'DynamoDB', 'RDS', 'CloudFront', 'EFS'],
    },
    {
      num: '03',
      title: 'Cloud (AWS) — Network & Security',
      desc: 'Multi-tier networking, identity, access, and observability.',
      chips: ['VPC', 'NAT Gateway', 'ALB', 'Route 53', 'Cognito', 'IAM', 'CloudTrail', 'SSM', 'Athena'],
    },
    {
      num: '04',
      title: 'DevOps & Containers',
      desc: 'Containerization, orchestration, web servers, and tooling.',
      chips: ['Docker', 'Kubernetes (Minikube)', 'NGINX', 'Apache', 'Linux', 'Git'],
    },
    {
      num: '05',
      title: 'Web & Mobile',
      desc: 'Responsive web interfaces and cross-platform mobile apps.',
      chips: ['React.js', 'React Native', 'HTML', 'CSS'],
    },
    {
      num: '06',
      title: 'Databases',
      desc: 'Relational, NoSQL, and object storage services.',
      chips: ['MySQL', 'MariaDB', 'DynamoDB', 'RDS', 'S3'],
    },
  ];

  return (
    <section id="expertise" className="sec-ivory">
      <div className="in">
        <div>
          <div className="mb-[22px] flex items-center gap-[14px]">
            <span className="iv-label iv-signal">04</span>
            <span className="h-px w-[44px] bg-vermilion" />
            <span className="iv-label iv-muted">Technical skills</span>
          </div>
          <h2 className="max-w-[760px] text-[2rem] font-normal leading-[1.1] tracking-[-0.02em] text-graphite sm:text-[2.875rem]">
            Core technologies, AWS services, containers, and web tooling.
          </h2>
          <p className="mt-4 max-w-[600px] text-[18px] leading-[1.6] text-bodyink">
            The technical stack from my resume, grouped by domain.
          </p>
        </div>

        <div className="mt-10 grid border-l border-t border-ruleline sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.num}
              className="wash-row border-b border-r border-ruleline px-6 py-7"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="iv-group">{cat.title}</h3>
                <span className="iv-label iv-muted">{cat.num}</span>
              </div>
              <p className="mt-3 text-[16px] leading-[1.6] text-bodyink">{cat.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.chips.map((chip) => (
                  <span key={chip} className="chip-ivory">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
