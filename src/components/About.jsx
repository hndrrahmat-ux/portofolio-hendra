import SectionTitle from "./SectionTitle";

function StatCard({ value, label }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3 text-center sm:p-4">
      <p className="text-2xl font-extrabold text-brand sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs text-muted sm:text-sm">{label}</p>
    </div>
  );
}

function FocusItem({ number, title, description }) {
  return (
    <li className="flex gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-sm font-bold text-brand">
        {String(number).padStart(2, "0")}
      </span>
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </li>
  );
}

export default function About({ profile }) {
  const aboutList = profile?.about ?? [];
  const statsList = profile?.stats ?? [];
  const focusList = profile?.focusAreas ?? [];
  const domainList = profile?.domains ?? [];

  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="About Me"
          title="Designing meaningful learning experiences"
        />

        <div className="mt-6 grid gap-8 sm:mt-8 md:grid-cols-2 md:items-start md:gap-10">
          <div className="space-y-4 text-left text-base leading-relaxed text-muted sm:text-lg">
            {aboutList.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-4">
              {statsList.map((stat) => (
                <StatCard
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                />
              ))}
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold">What I Do</h3>
              <ul className="mt-4 space-y-4">
                {focusList.map((area, index) => (
                  <FocusItem
                    key={area.title}
                    number={index + 1}
                    title={area.title}
                    description={area.description}
                  />
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold">Domains</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {domainList.map((domain) => (
                  <li
                    key={domain}
                    className="rounded-full bg-brand-soft px-3 py-1.5 text-sm font-medium text-brand"
                  >
                    {domain}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}