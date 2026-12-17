"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { prepareQuote } from "@/lib/quote";
import { MagneticButton } from "@/components/animation";
const subscribe = () => () => {};
export function QuoteForm() {
  // Do not allow a native GET submission to put enquiry details in the URL
  // before hydration or when JavaScript is disabled.
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [result, setResult] = useState<{
    summary: string;
    href: string;
  } | null>(null);
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopyStatus("");
    try {
      setResult(prepareQuote(new FormData(event.currentTarget)));
      setError("");
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Check the form and try again.",
      );
      setResult(null);
      requestAnimationFrame(() => errorRef.current?.focus());
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(result!.summary);
      setCopyStatus(
        "Enquiry copied. Paste it into an email and send it to info@goodestimatings.com.",
      );
    } catch {
      setCopyStatus(
        "Automatic copying is unavailable. Select and copy the summary below.",
      );
    }
  }
  return (
    <form
      className="quote-form"
      onSubmit={submit}
      onChange={() => {
        setResult(null);
        setCopyStatus("");
      }}
    >
      <p className="form-intro">
        Fields marked * are required. This form prepares an email; it does not
        send your enquiry.
      </p>
      <div className="form-grid">
        <label>
          Name *
          <input name="name" autoComplete="name" required maxLength={200} />
        </label>
        <label>
          Company <span>(optional)</span>
          <input name="company" autoComplete="organization" maxLength={200} />
        </label>
        <label>
          Email *
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
          />
        </label>
        <label>
          Phone <span>(optional)</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={200} />
        </label>
        <label>
          Project location *
          <input
            name="location"
            placeholder="City and state"
            required
            maxLength={200}
          />
        </label>
        <label>
          Bid deadline <span>(optional)</span>
          <input name="deadline" type="date" />
        </label>
      </div>
      <fieldset>
        <legend>Required trade(s) *</legend>
        <div className="trade-options">
          {["Mechanical", "Electrical", "Plumbing", "Combined MEP"].map(
            (trade) => (
              <label key={trade}>
                <input type="checkbox" name="trades" value={trade} />
                {trade}
              </label>
            ),
          )}
        </div>
      </fieldset>
      <label>
        Plans/document link <span>(optional)</span>
        <input
          name="plans"
          type="url"
          placeholder="https://"
          maxLength={2000}
          aria-describedby="plans-help"
        />
      </label>
      <p id="plans-help" className="small">
        Use a shareable document link and check that the recipient can access
        it. You can also attach plans in your email app.
      </p>
      <label>
        Project notes <span>(optional)</span>
        <textarea
          name="notes"
          rows={5}
          maxLength={3000}
          placeholder="Tell us the scope, available documents and whether you need quantities, costs or both."
        />
      </label>
      {error && (
        <p className="form-error" role="alert" tabIndex={-1} ref={errorRef}>
          {error}
        </p>
      )}
      <MagneticButton fill="dark">
        <button className="button" type="submit" disabled={!ready}>
          Prepare Email <span aria-hidden="true">↗</span>
        </button>
      </MagneticButton>
      <noscript>
        <p>
          Preparing an email requires JavaScript. Please send your project
          details and plans directly to info@goodestimatings.com.
        </p>
      </noscript>
      {result && (
        <div className="quote-result" ref={resultRef} tabIndex={-1}>
          <h2>Your enquiry is ready to send</h2>
          <p>
            Nothing has been sent. Open the draft in your email app, review it
            and send the message yourself. If the draft does not open or is
            incomplete, copy the summary below.
          </p>
          <div className="actions">
            <a className="button" href={result.href}>
              Open Email Draft ↗
            </a>
            <button
              className="button button-outline"
              type="button"
              onClick={copy}
            >
              Copy Enquiry
            </button>
          </div>
          <label htmlFor="summary">Enquiry summary</label>
          <textarea id="summary" rows={12} readOnly value={result.summary} />
          <p role="status">{copyStatus}</p>
        </div>
      )}
    </form>
  );
}
