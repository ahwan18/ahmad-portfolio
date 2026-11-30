const profileFacts = [
  { label: "University", value: "STIKOM EL-RAHMA — Informatics" },
  { label: "Current GPA", value: "3.87 / 4.00" },
  { label: "Academy", value: "Apple Developer Academy @ Batam" },
  { label: "Leadership", value: "Eagle Basketball Club Junior · HIMAIF" },
];

const experienceRows = [
  {
    title: "Apple Developer Academy · Researcher & Developer",
    detail:
      "Ideation, SwiftUI engineering, HealthKit/Vision integration, and structured user feedback loops.",
  },
  {
    title: "Eagle Basketball Club Junior · Leadership Role",
    detail:
      "Led team organization, mentored junior players, and built daily discipline and accountability.",
  },
  {
    title: "HIMAIF · Core Team Member",
    detail:
      "Coordinated Informatics student association events, peer resources, and academic advocacy.",
  },
];

const capabilityGroups = [
  {
    category: "Languages & Runtime",
    items: "Swift · Kotlin · TypeScript · JavaScript · Node.js · Python · PHP",
  },
  {
    category: "Product Frameworks",
    items: "SwiftUI · Jetpack Compose · Next.js · React · SwiftData · Vision · CoreML",
  },
  {
    category: "Tools & Databases",
    items: "Git · Figma · Xcode · Supabase · PostgreSQL · Vercel",
  },
];

export function ProfileSection() {
  return (
    <section
      id="profile"
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-4 pt-6 pb-14 md:gap-[72px] md:px-8 md:pt-14 md:pb-24"
    >
      {/* Profile & Experience Split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-12">
        <aside className="order-2 flex flex-col gap-6 lg:order-1">
          {profileFacts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-0.5">
              <p className="text-[14px] font-medium leading-[20px] text-muted">
                {fact.label}
              </p>
              <p className="type-card text-ink">{fact.value}</p>
            </div>
          ))}
        </aside>

        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <h2 className="type-h2 text-ink">Profile &amp; experience</h2>

          <p className="type-lead max-w-[760px] text-ink">
            I work at the intersection of native Apple engineering, responsive web
            systems, and user-centered product validation — turning open-ended user
            problems into clear, shippable builds.
          </p>

          <p className="max-w-[760px] text-[17px] leading-[26px] text-muted">
            At Apple Developer Academy @ Batam, I designed and built end-to-end iOS and
            macOS products through Challenge Based Learning: interviewing users, testing
            clickable Figma flows, and shipping production SwiftUI code onto TestFlight
            and the App Store.
          </p>

          <div className="flex flex-col gap-[6px]">
            {experienceRows.map((row) => (
              <div
                key={row.title}
                className="flex flex-col gap-1 bg-surface px-5 py-4 md:px-6 md:py-[18px]"
              >
                <h3 className="type-card text-ink">{row.title}</h3>
                <p className="text-[14px] font-medium leading-[20px] text-muted md:text-[17px] md:font-normal md:leading-[26px]">
                  {row.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technical Stack Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-12">
        <div className="flex flex-col gap-3">
          <h2 className="type-h2 text-ink">Technical stack</h2>
          <p className="max-w-[380px] text-[17px] leading-[26px] text-muted">
            Core languages, Apple frameworks, and full-stack web tooling used across all 9
            featured builds.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          {capabilityGroups.map((group) => (
            <div
              key={group.category}
              className="flex flex-col gap-1.5 bg-surface px-5 py-5 md:px-7 md:py-6"
            >
              <h3 className="type-card text-ink">{group.category}</h3>
              <p className="text-[17px] leading-[26px] text-muted">{group.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
