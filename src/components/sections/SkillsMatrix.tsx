export function SkillsMatrix() {
  const groups = [
    {
      title: 'Languages',
      countLabel: '3 skills',
      blurb: 'Core programming languages for cloud scripting, web, and systems work.',
      skills: [
        { name: 'Python', tag: 'Scripting' },
        { name: 'JavaScript', tag: 'Web' },
        { name: 'C', tag: 'Systems' },
      ],
    },
    {
      title: 'Web & Mobile',
      countLabel: '4 skills',
      blurb: 'Responsive websites and cross-platform Android & iOS applications.',
      skills: [
        { name: 'React.js', tag: 'Web' },
        { name: 'React Native', tag: 'Mobile' },
        { name: 'HTML', tag: 'Markup' },
        { name: 'CSS', tag: 'Styling' },
      ],
    },
    {
      title: 'Cloud (AWS)',
      countLabel: '10 highlighted',
      blurb: 'Compute, serverless, networking, CDN, identity, and analytics services.',
      skills: [
        { name: 'EC2 & EFS', tag: 'Compute' },
        { name: 'Lambda & API Gateway', tag: 'Serverless' },
        { name: 'S3 & CloudFront', tag: 'Storage / CDN' },
        { name: 'VPC, NAT Gateway & ALB', tag: 'Networking' },
        { name: 'Route 53', tag: 'DNS' },
        { name: 'Cognito & IAM', tag: 'Security' },
        { name: 'CloudTrail, SSM & Athena', tag: 'Ops / Audit' },
      ],
    },
    {
      title: 'DevOps, Containers & Data',
      countLabel: '11 skills',
      blurb: 'Container orchestration, reverse proxies, Linux tooling, and databases.',
      skills: [
        { name: 'Docker', tag: 'Containers' },
        { name: 'Kubernetes (Minikube)', tag: 'Orchestration' },
        { name: 'NGINX & Apache', tag: 'Servers' },
        { name: 'Linux & Git', tag: 'Tooling' },
        { name: 'MySQL & MariaDB', tag: 'SQL' },
        { name: 'DynamoDB', tag: 'NoSQL' },
        { name: 'RDS & S3', tag: 'Managed Data' },
      ],
    },
  ];

  return (
    <section id="skills" className="sec-ivory">
      <div className="in">
        <div>
          <div className="mb-[22px] flex items-center gap-[14px]">
            <span className="iv-label iv-signal">06</span>
            <span className="h-px w-[44px] bg-vermilion" />
            <span className="iv-label iv-muted">Skill matrix</span>
          </div>
          <h2 className="max-w-[760px] text-[2rem] font-normal leading-[1.1] tracking-[-0.02em] text-graphite sm:text-[2.875rem]">
            A cloud-native, DevOps, and web toolkit.
          </h2>
          <p className="mt-4 max-w-[600px] text-[18px] leading-[1.6] text-bodyink">
            From AWS networking and serverless systems to containerized microservices and React apps.
          </p>
        </div>

        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="flex-1 border-b border-graphite pb-2.5 text-[24px] font-normal leading-[1.2] text-graphite">
                  {group.title}
                </h3>
                <span className="iv-label iv-muted">{group.countLabel}</span>
              </div>
              <p className="mb-3 mt-2.5 text-[15px] leading-[1.5] text-muteink">{group.blurb}</p>
              <div>
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-baseline gap-2 py-[5px] text-[17px] text-graphite"
                  >
                    <span>{skill.name}</span>
                    <span className="flex-1 -translate-y-1 border-b border-dotted border-ruleline" />
                    <em className="iv-num">{skill.tag}</em>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}