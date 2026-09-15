import { Link } from "react-router-dom";
import heroImage from "../../../assets/kumbhai/kumbhai-01.png";
import kumbhAI02 from "../../../assets/kumbhai/kumbhai-02.png";
import kumbhAI03 from "../../../assets/kumbhai/kumbhai-03.png";
import kumbhAI04 from "../../../assets/kumbhai/kumbhai-04.png";
import kumbhAI05 from "../../../assets/kumbhai/kumbhai-05.png";
import kumbhAI06 from "../../../assets/kumbhai/kumbhai-06.png";
import kumbhAI07 from "../../../assets/kumbhai/kumbhai-07.png";
import kumbhAI08 from "../../../assets/kumbhai/kumbhai-08.png";
import kumbhAI09 from "../../../assets/kumbhai/kumbhai-09.png";
import kumbhAI10 from "../../../assets/kumbhai/kumbhai-10.png";

function KumbhAI() {
  return (
    <main>
      <section className="px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24 lg:px-16">
        <div className="mx-auto max-w-7xl">

          {/* Back */}
          <Link
            to="/projects"
            className="text-sm text-muted transition-colors duration-300 hover:text-charcoal"
          >
            ← Back to projects
          </Link>

          {/* Header */}
          <div className="mt-12 grid gap-10 md:grid-cols-[0.7fr_0.3fr] md:items-end">
            <div>
              <p className="text-xs tracking-[0.18em] text-muted uppercase">
                Hackathon Project
              </p>

              <h1 className="mt-4 font-display text-6xl leading-[0.95] text-charcoal md:text-8xl">
                KumbhAI
              </h1>

              <p className="mt-7 max-w-3xl text-lg leading-8 text-muted md:text-xl">
                An AI-powered crowd management system designed to make
                large-scale religious gatherings safer, smoother, and more
                organized.
              </p>
            </div>

            <div className="border-l border-line pl-6 md:pb-2">
              <p className="text-xs tracking-[0.16em] text-muted uppercase">
                Built with
              </p>

              <p className="mt-3 text-sm leading-7 text-charcoal">
                React · Node.js · Express.js
                <br />
                Google Gemini API · Vercel
              </p>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="mt-14 overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
            <img
              src={heroImage}
              alt="KumbhAI application interface"
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Links */}
          <div className="mt-8 flex flex-wrap gap-6">
            <a
              href="https://kumbhai-crowd-management.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
            >
              Live demo <span>↗</span>
            </a>

            <a
              href="https://github.com/renugc9922/kumbhai-crowd-management"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
            >
              View GitHub <span>↗</span>
            </a>
          </div>

        </div>
      </section>

      {/* 01 / At a glance */}
      <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 border-t border-line pt-12 md:grid-cols-[0.3fr_0.7fr]">

          <div>
            <p className="text-xs tracking-[0.18em] text-muted uppercase">
              01 / At a glance
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">

            <div>
              <p className="text-sm text-muted">
                Problem
              </p>

              <p className="mt-3 text-base leading-7 text-charcoal">
                Large-scale religious gatherings can create congestion,
                uncertain waiting times, and safety challenges for pilgrims
                and on-ground teams.
              </p>
            </div>

            <div>
              <p className="text-sm text-muted">
                Approach
              </p>

              <p className="mt-3 text-base leading-7 text-charcoal">
                KumbhAI combines AI-powered insights, smart navigation,
                crowd monitoring, and operational tools into one connected
                platform.
              </p>
            </div>

            <div>
              <p className="text-sm text-muted">
                Users
              </p>

              <p className="mt-3 text-base leading-7 text-charcoal">
                Pilgrims, administrators, security teams, and medical
                support staff.
              </p>
            </div>

            <div>
              <p className="text-sm text-muted">
                Focus
              </p>

              <p className="mt-3 text-base leading-7 text-charcoal">
                Crowd flow · Safety · Navigation · AI decision support
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 02 / What it does */}
      <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
        <div className="mx-auto max-w-7xl border-t border-line pt-12">

          <div className="grid gap-10 md:grid-cols-[0.3fr_0.7fr]">

            <div>
              <p className="text-xs tracking-[0.18em] text-muted uppercase">
                02 / What it does
              </p>

              <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
                Designed around the people moving through the gathering and
                the teams responsible for keeping it safe.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2">

              <div className="bg-ivory p-7 md:p-9">
                <p className="text-sm text-muted">01</p>

                <h3 className="mt-4 font-display text-2xl text-charcoal">
                  Smart Slot Booking
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted">
                  Devotees can book slots, receive a unique QR code, and get
                  assigned entry-gate information.
                </p>
              </div>

              <div className="bg-ivory p-7 md:p-9">
                <p className="text-sm text-muted">02</p>

                <h3 className="mt-4 font-display text-2xl text-charcoal">
                  Crowd Intelligence
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted">
                  Crowd-density insights and prediction help identify
                  congestion and support better crowd flow.
                </p>
              </div>

              <div className="bg-ivory p-7 md:p-9">
                <p className="text-sm text-muted">03</p>

                <h3 className="mt-4 font-display text-2xl text-charcoal">
                  Smart Navigation
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted">
                  Smart Flow Navigation helps guide devotees toward safer,
                  less congested routes.
                </p>
              </div>

              <div className="bg-ivory p-7 md:p-9">
                <p className="text-sm text-muted">04</p>

                <h3 className="mt-4 font-display text-2xl text-charcoal">
                  Safety & Operations
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted">
                  SOS alerts, surveillance, high-density detection, and
                  medical coordination connect the operational side of the
                  system.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 03 / Inside KumbhAI */}
      <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
        <div className="mx-auto max-w-7xl border-t border-line pt-12">

          <div className="mb-12 grid gap-6 md:grid-cols-[0.3fr_0.7fr]">

            <div>
              <p className="text-xs tracking-[0.18em] text-muted uppercase">
                03 / Inside KumbhAI
              </p>
            </div>

            <div>
              <h2 className="font-display text-4xl text-charcoal md:text-5xl">
                Designed for people,
                <br />
                built for scale.
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
                A closer look at the interfaces created for pilgrims,
                operations teams, and real-time crowd management.
              </p>
            </div>

          </div>

          <div className="space-y-8">

            {/* Screenshot 02 */}
            <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
              <img
                src={kumbhAI02}
                alt="KumbhAI gateway identification interface"
                className="h-auto w-full"
              />
            </div>

            {/* Screenshots 03 + 04 */}
            <div className="grid gap-8 md:grid-cols-2">

              <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
                <img
                  src={kumbhAI03}
                  alt="KumbhAI pilgrim identity card interface"
                  className="h-auto w-full"
                />
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
                <img
                  src={kumbhAI04}
                  alt="KumbhAI Divine Guide interface"
                  className="h-auto w-full"
                />
              </div>

            </div>

            {/* Screenshot 05 */}
            <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
              <img
                src={kumbhAI05}
                alt="KumbhAI Smart Flow Navigation interface"
                className="h-auto w-full"
              />
            </div>

            {/* Screenshots 06 + 07 */}
            <div className="grid gap-8 md:grid-cols-2">

              <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
                <img
                  src={kumbhAI06}
                  alt="KumbhAI staff station allocation interface"
                  className="h-auto w-full"
                />
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
                <img
                  src={kumbhAI07}
                  alt="KumbhAI operations dashboard"
                  className="h-auto w-full"
                />
              </div>

            </div>

            {/* Screenshot 08 */}
            <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
              <img
                src={kumbhAI08}
                alt="KumbhAI analytics dashboard"
                className="h-auto w-full"
              />
            </div>

            {/* Screenshots 09 + 10 */}
            <div className="grid gap-8 md:grid-cols-2">

              <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
                <img
                  src={kumbhAI09}
                  alt="KumbhAI live command feed"
                  className="h-auto w-full"
                />
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
                <img
                  src={kumbhAI10}
                  alt="KumbhAI transmission archive"
                  className="h-auto w-full"
                />
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 04 / Technology */}
      <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
        <div className="mx-auto max-w-7xl border-t border-line pt-12">

          <div className="grid gap-10 md:grid-cols-[0.3fr_0.7fr]">

            <div>
              <p className="text-xs tracking-[0.18em] text-muted uppercase">
                04 / Technology
              </p>
            </div>

            <div>
              <h2 className="font-display text-4xl text-charcoal md:text-5xl">
                The stack behind
                <br />
                the experience.
              </h2>

              <div className="mt-10 divide-y divide-charcoal/10 border-y border-charcoal/10">

                <div className="grid gap-2 py-6 sm:grid-cols-[0.3fr_0.7fr]">
                  <p className="text-sm text-muted">
                    Frontend
                  </p>

                  <p className="text-base text-charcoal">
                    React.js · HTML · CSS · JavaScript
                  </p>
                </div>

                <div className="grid gap-2 py-6 sm:grid-cols-[0.3fr_0.7fr]">
                  <p className="text-sm text-muted">
                    Backend
                  </p>

                  <p className="text-base text-charcoal">
                    Node.js · Express.js
                  </p>
                </div>

                <div className="grid gap-2 py-6 sm:grid-cols-[0.3fr_0.7fr]">
                  <p className="text-sm text-muted">
                    AI
                  </p>

                  <p className="text-base text-charcoal">
                    Google Gemini API
                  </p>
                </div>

                <div className="grid gap-2 py-6 sm:grid-cols-[0.3fr_0.7fr]">
                  <p className="text-sm text-muted">
                    Deployment
                  </p>

                  <p className="text-base text-charcoal">
                    Vercel
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 05 / Explore */}
      <section className="px-6 pb-24 md:px-10 md:pb-32 lg:px-16">
        <div className="mx-auto max-w-7xl border-t border-line pt-12">

          <div className="grid gap-10 md:grid-cols-[0.3fr_0.7fr]">

            <div>
              <p className="text-xs tracking-[0.18em] text-muted uppercase">
                05 / Explore
              </p>
            </div>

            <div>
              <h2 className="font-display text-4xl text-charcoal md:text-6xl">
                See KumbhAI
                <br />
                in action.
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
                Explore the live application or dive into the source code
                behind the project.
              </p>

              <div className="mt-8 flex flex-wrap gap-6">

                <a
                  href="https://kumbhai-crowd-management.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
                >
                  Visit live demo
                  <span>↗</span>
                </a>

                <a
                  href="https://github.com/renugc9922/kumbhai-crowd-management"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
                >
                  View GitHub
                  <span>↗</span>
                </a>

              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default KumbhAI;