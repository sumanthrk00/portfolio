import { Download } from 'lucide-react';

const skillsTicker = [
  'AWS',
  'EC2',
  'Lambda',
  'API Gateway',
  'S3',
  'DynamoDB',
  'CloudFront',
  'VPC',
  'Docker',
  'Kubernetes',
  'NGINX',
  'Linux',
  'Python',
  'JavaScript',
  'React.js',
  'React Native',
  'MySQL',
  'Git',
];

const chipsList = [
  'AWS',
  'Lambda',
  'VPC',
  'Docker',
  'Kubernetes',
  'Python',
  'React.js',
  'React Native',
];

export function Hero() {
  return (
    <>
      <section id="home" className="relative pt-2 sm:pt-4 lg:pt-6">
        <div className="in">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_390px] xl:grid-cols-[1fr_410px] 2xl:grid-cols-[1fr_560px] lg:gap-10 xl:gap-12 lg:items-stretch">
            {/* Monumental Heading */}
            <h1
              className="anim-up font-normal uppercase leading-[0.92] tracking-[-0.04em] text-graphite lg:col-start-1 lg:row-start-1"
              style={{
                fontSize: 'clamp(2.75rem, 5.6vw, 110px)',
                animationDelay: '0.2s',
              }}
            >
              Sumanth<i className="block font-normal italic text-vermilion">R K</i>
            </h1>

            {/* Hero Portrait Plate */}
            <div className="w-full max-w-[400px] sm:max-w-[460px] mx-auto lg:max-w-none lg:w-full lg:h-full lg:col-start-2 lg:row-start-1 lg:row-span-2">
              <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-full overflow-hidden border border-graphite/15 bg-[#16130f] shadow-[-10px_14px_30px_rgba(22,19,15,0.19)]">
                <span className="portrait-par relative block h-[106%] w-full overflow-hidden">
                  <img
                    src="/hero-portrait.jpg?v=2"
                    alt="Sumanth R K"
                    className="h-full w-full object-cover object-top"
                  />
                </span>
              </div>
            </div>

            {/* Intro & CTAs */}
            <div
              className="anim-up max-w-[580px] lg:col-start-1 lg:row-start-2"
              style={{ animationDelay: '0.45s' }}
            >
              <div className="mb-3.5 inline-flex items-center gap-[9px]">
                <span className="h-[7px] w-[7px] rounded-full bg-vermilion animate-pulse" />
                <span className="iv-label">Seeking full-time Cloud, DevOps &amp; Software roles</span>
              </div>

              <div className="mb-3.5 flex flex-wrap gap-x-[18px] gap-y-2">
                <span className="iv-label iv-signal">Cloud · DevOps · Software Developer</span>
                <span className="iv-label iv-muted">Chitradurga, Karnataka, India</span>
                <span className="iv-label iv-muted">14.2251° N / 76.3980° E</span>
              </div>

              <p className="max-w-[540px] text-[16.5px] leading-[1.6] text-bodyink sm:text-[17.5px] lg:text-[18.5px]">
                Computer Science Engineering student with hands-on experience designing and deploying
                production-grade AWS cloud architectures, serverless applications, and containerized
                microservices. Seeking a full-time Cloud Engineer, DevOps Engineer, or Software
                Developer role.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-wrap gap-2.5 sm:gap-3">
                <a
                  href="/Sumanth_RK_CV.pdf"
                  download="Sumanth_RK_CV.pdf"
                  className="btn-ivory btn-ivory-solid"
                >
                  <Download className="h-[13px] w-[13px]" />
                  Download Resume
                </a>
                <a
                  href="https://github.com/sumanthrk00"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ivory"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/sumanth-r-k"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ivory"
                >
                  LinkedIn
                </a>
                <a href="mailto:sumanthrk512@gmail.com" className="btn-ivory">
                  Email
                </a>
              </div>

              {/* Bottom Chips */}
              <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2">
                {chipsList.map((skill) => (
                  <span key={skill} className="chip-ivory whitespace-nowrap">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Ticker Track */}
      <div className="in w-full">
        <div className="mt-6 lg:mt-8 overflow-hidden whitespace-nowrap border-b border-t border-graphite py-[13px]">
          <div className="ticker-track">
            {[...skillsTicker, ...skillsTicker].map((skill, index) => (
              <span key={`${skill}-${index}`} className="inline-flex items-center gap-[30px]">
                <span className="iv-label iv-muted">{skill}</span>
                <span className="inline-block h-[5px] w-[5px] rounded-full bg-vermilion" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}