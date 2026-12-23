export function About() {
  const chips = [
    'Chitradurga, Karnataka',
    'AWS Cloud',
    'DevOps & Containers',
    'English (Professional)',
    'Kannada (Native)',
    'Hindi (Conversational)',
  ];

  const education = [
    {
      num: '01',
      score: '7.3 CGPA',
      degree: 'B.E. in Computer Science and Engineering',
      field: 'August 2023 – Present',
      institution: 'VTU / SJMIT, Chitradurga',
    },
    {
      num: '02',
      score: '59.12%',
      degree: 'Senior Secondary (Class XII)',
      field: 'Science (PCMB) · June 2022 – May 2023',
      institution: 'Chitradurga',
    },
  ];

  return (
    <section id="about" className="sec-ivory">
      <div className="in">
        <div>
          <div className="mb-[22px] flex items-center gap-[14px]">
            <span className="iv-label iv-signal">02</span>
            <span className="h-px w-[44px] bg-vermilion" />
            <span className="iv-label iv-muted">About me</span>
          </div>
          <h2 className="max-w-[760px] text-[2rem] font-normal leading-[1.1] tracking-[-0.02em] text-graphite sm:text-[2.875rem]">
            Designing production-grade AWS cloud architectures, serverless systems, and web apps.
          </h2>
        </div>

        <div className="mt-9 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div>
            <p className="mb-[18px] text-[18px] leading-[1.75] text-inkdeep dropcap">
              Computer Science Engineering student with hands-on experience designing and deploying
              production-grade AWS cloud architectures, serverless applications, and containerized
              microservices.
            </p>
            <p className="mb-[18px] text-[18px] leading-[1.75] text-inkdeep">
              Delivered 4 cloud projects covering multi-region serverless systems, Kubernetes
              orchestration, secure multi-tier VPCs, and REST APIs. Completed internships as Junior
              Software Intern at CodeOrigin.AI Private Limited and Frontend Development Intern at
              MetaQode Technologies Pvt. Ltd. (React.js, React Native).
            </p>
            <p className="mb-[18px] text-[18px] leading-[1.75] text-inkdeep">
              Seeking a full-time Cloud Engineer, DevOps Engineer, or Software Developer role.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span key={chip} className="chip-ivory">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="plate-ivory">
            <span className="inline-block relative aspect-[4/3] w-full object-cover">
              <img
                src="/about-plate.jpg"
                alt="Systems in detail"
                className="h-full w-full object-cover"
              />
            </span>
            <p className="cap-ivory">Fig. 02 — Systems, in detail</p>
          </div>
        </div>

        {/* Education Subsection */}
        <div className="mt-16 border-t border-graphite pt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="iv-label iv-signal">Education</span>
            <span className="h-px w-10 bg-vermilion" />
            <span className="iv-label iv-muted">Academic record</span>
          </div>

          <div className="mt-8 grid border-l border-t border-ruleline lg:grid-cols-2">
            {education.map((item) => (
              <div
                key={item.num}
                className="wash-row border-b border-r border-ruleline px-6 py-7"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="iv-label iv-muted">{item.num}</span>
                  <span className="text-[22px] leading-none text-vermilion">{item.score}</span>
                </div>
                <h3 className="mt-5 text-[19px] leading-[1.25] text-graphite">{item.degree}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-bodyink">{item.field}</p>
                <p className="iv-label iv-muted mt-4 leading-[1.7]">{item.institution}</p>
              </div>
            ))}
          </div>

          <p className="iv-label iv-muted mt-6 leading-[1.9]">
            Academic journey in Chitradurga from Senior Secondary (Class XII, PCMB) to B.E. in
            Computer Science and Engineering at VTU / SJMIT.
          </p>
        </div>
      </div>
    </section>
  );
}