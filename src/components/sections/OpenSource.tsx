export function OpenSource() {
  const repos = [
    {
      num: '01',
      title: 'Live Chart (Orbyntra)',
      desc: 'Multimodal AI workspace for interactive charts, image editing, and video generation with Next.js 15, TypeScript, and Recharts.',
      url: 'https://github.com/sumanthrk00/Live-Chart-',
      liveUrl: 'https://live-chart-theta.vercel.app',
    },
    {
      num: '02',
      title: 'Mark L',
      desc: 'Software project with clean architecture and modern developer tooling.',
      url: 'https://github.com/sumanthrk00/Mark-L',
    },
    {
      num: '03',
      title: 'Portfolio',
      desc: 'Full-stack responsive developer portfolio application built with React, TypeScript, and Tailwind CSS.',
      url: 'https://github.com/sumanthrk00/portfolio',
    },
    {
      num: '04',
      title: 'Multi Tenant Platform',
      desc: 'Open-source software project with clean architecture and modern developer tooling.',
      url: 'https://github.com/sumanthrk00/multi-tenant-platform',
    },
    {
      num: '05',
      title: 'Aria Assistant',
      desc: 'Open-source software project with clean architecture and modern developer tooling.',
      url: 'https://github.com/sumanthrk00/Aria-assistant',
    },
    {
      num: '06',
      title: 'Offline Sync App',
      desc: 'Open-source software project with clean architecture and modern developer tooling.',
      url: 'https://github.com/sumanthrk00/offline-sync-app',
    },
    {
      num: '07',
      title: 'Event Ingestion Pipeline 123',
      desc: 'Open-source software project with clean architecture and modern developer tooling.',
      url: 'https://github.com/sumanthrk00/event-ingestion-pipeline-123',
    },
  ];

  return (
    <section id="opensource" className="sec-ivory">
      <div className="in">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="mb-[22px] flex items-center gap-[14px]">
              <span className="iv-label iv-signal">08</span>
              <span className="h-px w-[44px] bg-vermilion" />
              <span className="iv-label iv-muted">Open source</span>
            </div>
            <h2 className="max-w-[760px] text-[2rem] font-normal leading-[1.1] tracking-[-0.02em] text-graphite sm:text-[2.875rem]">
              Code in the open.
            </h2>
            <p className="mt-4 max-w-[600px] text-[18px] leading-[1.6] text-bodyink">
              Side projects and experiments, all public on GitHub.
            </p>
          </div>
          <a
            href="https://github.com/sumanthrk00"
            target="_blank"
            rel="noreferrer"
            className="btn-ivory"
          >
            @sumanthrk00
          </a>
        </div>

        <div className="mt-10 border-t border-graphite">
          {repos.map((repo) => (
            <div
              key={repo.num}
              className="wash-row group grid gap-x-5 gap-y-2 border-b border-ruleline py-5 sm:grid-cols-[50px_260px_1fr_auto] sm:items-baseline"
            >
              <span className="iv-label iv-muted">{repo.num}</span>
              <a
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="text-[21px] font-normal leading-[1.25] text-graphite transition-colors group-hover:text-vermilion"
              >
                {repo.title}
              </a>
              <p className="text-[16px] leading-[1.55] text-bodyink">{repo.desc}</p>
              <div className="flex items-center gap-4 justify-self-end">
                {repo.liveUrl && (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="iv-label iv-signal lnk whitespace-nowrap"
                  >
                    Live Demo ↗
                  </a>
                )}
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${repo.title} on GitHub`}
                  className="iv-label iv-signal"
                >
                  ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
