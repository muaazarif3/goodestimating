import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton, ScrollFillText } from "@/components/animation";
import { csiTrades } from "@/content/homepage";

export function TradesShowcase() {
  return (
    <section
      id="trades"
      className="trades-showcase"
      aria-labelledby="trades-heading"
    >
      <div className="trades-container">
        <div className="trades-header">
          <div className="trades-header-left">
            <div className="trades-eyebrow-row">
              <span className="about-pill-badge">CSI TRADES</span>
              <span className="about-section-index">04 / ALL 12 TRADES</span>
            </div>
            <ScrollFillText
              as="h2"
              id="trades-heading"
              className="trades-heading"
            >
              Takeoffs and estimates{" "}
              <span data-accent className="about-heading-accent">
                for every trade
              </span>
            </ScrollFillText>
            <p className="trades-lead">
              Need one trade or the whole project? Every estimate follows CSI
              MasterFormat divisions, so it drops straight into your bid.
            </p>
          </div>

          <div className="trades-header-action">
            <MagneticButton fill="dark">
              <Link className="trades-enquire-btn" href="/get-a-quote/">
                <span>Enquire Now</span>
                <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
              </Link>
            </MagneticButton>
          </div>
        </div>

        <div className="trades-rows">
          {csiTrades.map((trade) => {
            const isSvg = trade.image.endsWith(".svg");
            return (
              <Link
                key={trade.name}
                href={trade.href}
                className="trade-strip"
              >
                <div className="trade-strip-left">
                  <div className="trade-strip-copy">
                    <span className="trade-strip-div">{trade.division}</span>
                    <h3>{trade.name}</h3>
                    <p>{trade.description}</p>
                  </div>
                  <span className="trade-strip-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} strokeWidth={2.4} />
                  </span>
                </div>

                <div className="trade-strip-media img-zoom">
                  <Image
                    src={trade.image}
                    alt={trade.alt}
                    width={840}
                    height={420}
                    loading="lazy"
                    quality={75}
                    unoptimized={isSvg}
                    sizes="(max-width: 820px) 100vw, 48vw"
                    className="trade-strip-img"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
