import Image from "next/image";
import { BookButton, CallButton, QualifyLink } from "@/components/CTAButtons";
import {
  ArrowIcon,
  ChartIcon,
  CheckIcon,
  ClockIcon,
  ShieldIcon,
  TargetIcon,
  WaveIcon,
} from "@/components/Icons";
import {
  BOOK_HREF,
  HERO_CHIPS,
  IMAGES,
  SERVICES_SECTION_ID,
  SITE_SHORT,
  TRUST_ITEMS,
} from "@/lib/constants";

const ICONS = {
  shield: ShieldIcon,
  target: TargetIcon,
  clock: ClockIcon,
  chart: ChartIcon,
  wave: WaveIcon,
  check: CheckIcon,
} as const;

function ClinicPhotoTile() {
  return (
    <div className="hx-tile hx-tile-photo">
      <Image
        quality={100}
        src={IMAGES.reception}
        alt="The waiting area at McLean NTC."
        fill
        priority
        sizes="(max-width: 960px) 100vw, 720px"
        placeholder="blur"
        className="hx-photo"
      />
      <span className="hx-tile-tag">Our McLean clinic</span>
    </div>
  );
}

function BookTile() {
  return (
    <a href={BOOK_HREF} className="hx-tile hx-tile-book">
      <span className="hx-tile-kicker">Free consultation</span>
      <strong>No obligation to start treatment.</strong>
      <span className="hx-tile-arrow">
        <ArrowIcon className="icon-sm" />
      </span>
    </a>
  );
}

function TreatmentTile() {
  return (
    <a href={`#${SERVICES_SECTION_ID}`} className="hx-tile hx-tile-model">
      <Image
        src={IMAGES.tmsRoom}
        alt="A TMS treatment room with a reclining chair and the TMS system."
        fill
        sizes="(max-width: 960px) 50vw, 360px"
        quality={95}
        placeholder="blur"
        className="hx-photo"
      />
      <span className="hx-tile-tag">Our TMS treatment room</span>
    </a>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="hx"
      aria-labelledby="hero-heading"
    >
      <span className="hx-bg" aria-hidden="true" />
      <div className="wrap hx-grid">
        <div className="hx-copy">
          <p className="hx-tagline">
            <span className="hx-tagline-dot" />
            <span>Offering hope for depression</span>
            <span className="hx-tagline-sep" aria-hidden="true">
              ·
            </span>
            <span>
              McLean, <span className="hx-state-full">Virginia</span>
              <span className="hx-state-short">VA</span>
            </span>
          </p>

          <h1 id="hero-heading">
            Tried treatment after treatment?{" "}
            <em>There is more we can do.</em>
          </h1>

          <p className="hx-lead">
            Advanced, psychiatrist-led care for treatment-resistant depression:
            TMS, Spravato and ketamine under one roof. It starts with a free 10-15
            minute phone call consultation.
          </p>

          <ul className="hx-chips" aria-label="What to expect">
            {HERO_CHIPS.map((chip) => {
              const Icon = ICONS[chip.icon];
              return (
                <li key={chip.label}>
                  <Icon className="icon-sm" />
                  {chip.label}
                </li>
              );
            })}
          </ul>

          <div className="hx-ctas">
            <BookButton variant="navy" />
            <CallButton variant="outline" />
          </div>
          <div className="hx-secondary">
            <QualifyLink />
          </div>
        </div>

        <div className="hx-visual hx-bento">
          <ClinicPhotoTile />
          <BookTile />
          <TreatmentTile />
        </div>
      </div>

      <div className="wrap">
        <ul className="hx-trust" aria-label={`Why ${SITE_SHORT}`}>
          {TRUST_ITEMS.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li key={item.title}>
                <span className="hx-trust-icon">
                  <Icon className="icon-md" />
                </span>
                <div>
                  <p className="trust-title">{item.title}</p>
                  <p className="trust-subtitle">{item.subtitle}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
