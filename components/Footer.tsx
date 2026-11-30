"use client";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0 });
  };

  return (
    <footer
      id="contact"
      className="w-full bg-footer-bg text-footer-ink"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 pt-14 pb-10 md:gap-11 md:px-8 md:pt-24 md:pb-14">
        <div className="flex flex-col gap-3.5">
          <p className="type-lead max-w-[760px] text-footer-muted">
            Open to Software Engineering internships and product collaborations.
          </p>

          <a
            href="mailto:ahmadkurniawanibrahim@gmail.com"
            className="font-display block w-fit max-w-full whitespace-nowrap font-bold text-footer-accent text-[clamp(1.25rem,6.4vw,3.75rem)] leading-[1.15] tracking-[-0.02em] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            ahmadkurniawanibrahim@gmail.com
          </a>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[15px] font-semibold leading-[20px] text-footer-ink md:gap-x-7">
            <a
              href="/ahmad-kurniawan-ibrahim-cv.pdf"
              download
              className="hover:text-footer-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span className="md:hidden">Download CV</span>
              <span className="hidden md:inline">Download CV (PDF)</span>
            </a>

            <a
              href="https://github.com/ahwan18"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-footer-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              GitHub
            </a>

            <a
              href="https://id.linkedin.com/in/ahmadkurniawanibrahim"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-footer-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              LinkedIn
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="cursor-pointer hover:text-footer-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span className="md:hidden">Top</span>
              <span className="hidden md:inline">Back to top</span>
            </button>
          </div>

          <p className="text-[14px] font-medium leading-[20px] text-footer-muted">
            <span className="md:hidden">STIKOM EL-RAHMA · Batam</span>
            <span className="hidden md:inline">
              STIKOM EL-RAHMA · Apple Developer Academy Alumnus · Batam
            </span>
          </p>
        </div>

        <p
          aria-hidden="true"
          className="font-display font-bold text-[clamp(3.25rem,8.4vw,7rem)] leading-[0.88] tracking-[-0.028em] text-footer-muted"
        >
          <span className="md:hidden">AHMAD IBRAHIM</span>
          <span className="hidden md:inline">AHMAD KURNIAWAN IBRAHIM</span>
        </p>
      </div>
    </footer>
  );
}
