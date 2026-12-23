export function Journey() {
  const experiences = [
    {
      num: '01',
      tag: 'May – Nov 2026',
      title: 'Junior Software Intern',
      company: 'CodeOrigin.AI Private Limited · Chitradurga, Karnataka, India',
      bullets: [
        'Successfully completed a 7-month full-time internship, contributing to software development projects and demonstrating strong technical skills, commitment, and willingness to learn.',
        'Collaborated with the engineering team on coding, debugging, and feature implementation while following industry best practices; gained practical exposure to software engineering workflows and version control.',
      ],
    },
    {
      num: '02',
      tag: 'Jan – May 2026',
      title: 'Frontend Development Intern',
      company: 'MetaQode Technologies Pvt. Ltd. · Chitradurga, Karnataka, India',
      bullets: [
        'Developed 5+ responsive websites with React.js and 2 cross-platform mobile apps (Android & iOS) using React Native, expanding platform coverage by 100%.',
        'Leveraged AI-assisted development tools to accelerate feature delivery by 30% and reduce reported bugs by 25% while maintaining high code quality.',
        'Designed and implemented a reusable UI component library of 15+ components, cutting new feature development time by 40%.',
        'Collaborated with a 4-member design team to standardize data handling and deliver consistent UI/UX across web and mobile platforms.',
      ],
    },
  ];

  return (
    <section id="journey" className="sec-ivory">
      <div className="in">
        <div>
          <div className="mb-[22px] flex items-center gap-[14px]">
            <span className="iv-label iv-signal">05</span>
            <span className="h-px w-[44px] bg-vermilion" />
            <span className="iv-label iv-muted">Professional experience</span>
          </div>
          <h2 className="max-w-[760px] text-[2rem] font-normal leading-[1.1] tracking-[-0.02em] text-graphite sm:text-[2.875rem]">
            Internships, deliverables, and measurable impact.
          </h2>
          <p className="mt-4 max-w-[600px] text-[18px] leading-[1.6] text-bodyink">
            Hands-on software and frontend engineering experience across web, mobile, and team
            delivery workflows.
          </p>
        </div>

        <div className="mt-10 border-t border-graphite">
          {experiences.map((item) => (
            <div
              key={item.num}
              className="wash-row grid gap-x-6 gap-y-3 border-b border-ruleline py-7 lg:grid-cols-[60px_140px_1fr_1.4fr] lg:items-start"
            >
              <span className="iv-label iv-muted pt-1">{item.num}</span>
              <span className="tag-ivory justify-self-start whitespace-nowrap">{item.tag}</span>
              <div>
                <h3 className="text-[22px] font-normal leading-[1.25] text-graphite">
                  {item.title}
                </h3>
                <p className="iv-label iv-muted mt-2 leading-[1.6]">{item.company}</p>
              </div>
              <ul className="space-y-2.5">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-[16px] leading-[1.6] text-bodyink">
                    <span className="mt-[9px] h-[5px] w-[5px] shrink-0 bg-vermilion" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}