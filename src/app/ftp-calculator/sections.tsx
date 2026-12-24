import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  CONVERSION_FTP,
  CONVERSION_WEIGHTS,
  FTP_FAQ,
  Gender,
  LEVELS,
  levelFor,
  ZONES,
  zoneRange,
} from "@/config/ftp";
import { formatEuro, INSCYD_PPD_TEST } from "@/config/inscyd";

const T = {
  ink: "var(--bg)",
  char: "var(--surface)",
  bone: "var(--fg)",
  mist: "var(--fg-2)",
  gold: "var(--accent)",
  dim: "var(--muted)",
  hair: "var(--line)",
};

const th = "py-3 pr-3 text-left font-mono uppercase font-normal text-[10.5px] tracking-[0.12em]";
const num = "py-3 pr-3 font-mono text-sm whitespace-nowrap";
const line = { borderTop: `1px solid ${T.hair}` };

function Block({ title, intro, children }: { title: string; intro: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="pt-16 md:pt-24">
      <h2
        className="font-semibold mb-4"
        style={{ fontSize: "clamp(26px, 3.4vw, 40px)", lineHeight: 1.1, color: T.bone }}
      >
        {title}
      </h2>
      <div className="mb-8 max-w-2xl text-base leading-relaxed space-y-3" style={{ color: T.mist }}>
        {intro}
      </div>
      {children}
    </section>
  );
}

/** Reference tables and answers under the calculator. Always in the HTML; a result fills in the rider's own numbers. */
export function FtpReference({ ftp, wkg, gender }: { ftp: number | null; wkg: number | null; gender: Gender | "" }) {
  const level = wkg !== null && gender ? levelFor(wkg, gender) : null;

  return (
    <>
      <Block
        title="Power zones from your FTP"
        intro={
          <p>
            Seven training zones, each a share of your FTP.{" "}
            {ftp ? `The watts are for your FTP of ${ftp} W.` : "Use the calculator above to see them in watts."}
          </p>
        }
      >
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ color: T.dim }}>
              <th scope="col" className={th}>Zone</th>
              <th scope="col" className={th}>Training</th>
              <th scope="col" className={th}>% FTP</th>
              {ftp && <th scope="col" className={th}>Watts</th>}
            </tr>
          </thead>
          <tbody>
            {ZONES.map((z, i) => (
              <tr key={z.code} style={line}>
                <td className={num} style={{ color: T.dim }}>{z.code}</td>
                <td className="py-3 pr-3">
                  <span className="block font-semibold text-sm" style={{ color: T.bone }}>{z.name}</span>
                  <span className="block text-sm" style={{ color: T.dim }}>{z.use}</span>
                </td>
                <td className={num} style={{ color: T.mist }}>{zoneRange(i)}</td>
                {ftp && <td className={num} style={{ color: T.gold }}>{zoneRange(i, ftp)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </Block>

      <Block
        title="FTP to W/kg conversion"
        intro={<p>W/kg = FTP in watts ÷ body weight in kilograms. Find your FTP on the left and your weight at the top.</p>}
      >
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ color: T.dim }}>
              <th scope="col" className={th}>FTP</th>
              {CONVERSION_WEIGHTS.map((w) => (
                <th scope="col" key={w} className={th}>{w} kg</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CONVERSION_FTP.map((f) => (
              <tr key={f} style={line}>
                <th scope="row" className={`${num} text-left font-normal`} style={{ color: T.dim }}>{f} W</th>
                {CONVERSION_WEIGHTS.map((w) => (
                  <td key={w} className={num} style={{ color: T.bone }}>{(f / w).toFixed(2)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Block>

      <Block
        title="FTP levels by age and gender"
        intro={
          <>
            <p>
              The table shows the lowest W/kg for each level. Men and women have separate scales. It&apos;s only a guide, so don&apos;t take it too seriously.
            </p>
            <p>
              Age is not part of the formula: 3.5 W/kg is 3.5 W/kg at 25 or 55. Aerobic power tends to fall with age, and
              regular training slows that down. So the same number means more at 55. If you are a masters rider, compare
              yourself with your age group and with your own last test.
            </p>
          </>
        }
      >
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ color: T.dim }}>
              <th scope="col" className={th}>Level</th>
              <th scope="col" className={th}>Men, W/kg</th>
              <th scope="col" className={th}>Women, W/kg</th>
            </tr>
          </thead>
          <tbody>
            {LEVELS.map((l, i) => {
              const cell = (g: Gender) => (l[g] ? `${l[g].toFixed(1)}+` : `under ${LEVELS[i - 1][g].toFixed(1)}`);
              const mine = l.key === level;
              return (
                <tr key={l.key} style={line}>
                  <th scope="row" className="py-3 pr-3 text-left text-sm font-semibold" style={{ color: mine ? T.gold : T.bone }}>
                    {l.name}
                    {mine && <span className="font-mono font-normal text-[11px]"> · you</span>}
                  </th>
                  {(["male", "female"] as const).map((g) => (
                    <td key={g} className={num} style={{ color: mine && g === gender ? T.gold : T.mist }}>{cell(g)}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </Block>

      <Block
        title="FTP is one number"
        intro={
          <p>
            Two riders with the same FTP can need different training. The {INSCYD_PPD_TEST.name} also shows your VO2max,
            VLamax and FatMax. You ride it on your own power meter, wherever you live, for{" "}
            {formatEuro(INSCYD_PPD_TEST.price)}.
          </p>
        }
      >
        <Link
          href="/inscyd-remote-performance-test"
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg px-7 text-sm font-semibold"
          style={{ border: `1px solid ${T.hair}`, color: T.bone }}
        >
          See the INSCYD test
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </Block>

      <Block title="FTP questions" intro={null}>
        <div style={{ borderBottom: `1px solid ${T.hair}` }}>
          {FTP_FAQ.map(({ question, answer }) => (
            <details key={question} className="group" style={line}>
              <summary
                className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-base font-semibold [&::-webkit-details-marker]:hidden"
                style={{ color: T.bone }}
              >
                {question}
                <ChevronDown size={18} className="mt-1 shrink-0 transition-transform group-open:rotate-180" style={{ color: T.dim }} />
              </summary>
              <p className="max-w-2xl pb-5 text-base leading-relaxed" style={{ color: T.mist }}>{answer}</p>
            </details>
          ))}
        </div>
      </Block>
    </>
  );
}
