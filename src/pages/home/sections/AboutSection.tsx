import logo from '../../../assets/tierratrace-logo-large.png';
import { ABOUT } from '../../../data/siteContent';
import { InView, Words } from '../../../lib/motion';
import { Pill } from './shared';

/** Frame 2 — asymmetric editorial intro: small label left, large statement right. */
export function AboutSection() {
  return (
    <section id="about" className="ab sx" aria-labelledby="about-title">
      <div className="ab-top">
        <div className="ab-left">
          <Pill className="ab-pill">{ABOUT.label}</Pill>
          <InView className="ab-logo m-rise" delay={120}>
            <img src={logo} alt="TierraTrace" width={672} height={303} loading="lazy" decoding="async" />
          </InView>
        </div>
        <div className="ab-main">
          <Words as="h2" text={ABOUT.headline} id="about-title" className="ab-title" step={22} />
          <InView className="ab-support m-rise" delay={250}>
            <InView as="ul" className="ab-chips m-stagger" delay={300}>
              {ABOUT.chips.map((c) => (
                <li key={c.src}>
                  <img src={c.src} alt={c.alt} width={160} height={160} loading="lazy" decoding="async" />
                </li>
              ))}
            </InView>
            <p>
              {ABOUT.support[0]}
              <br className="ab-br" /> {ABOUT.support[1]}
            </p>
          </InView>
        </div>
      </div>
    </section>
  );
}
