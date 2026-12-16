"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Lock, Upload } from "lucide-react";
import { business } from "@/content/business";

const subscribe = () => () => {};

const PROJECT_TYPES = [
  "Commercial",
  "Residential",
  "Industrial",
  "Institutional / Healthcare",
  "Renovation / Tenant Improvement",
  "Civil / Infrastructure",
  "Other",
] as const;

export function HeroQuoteForm() {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [files, setFiles] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [result, setResult] = useState<{ summary: string; href: string } | null>(
    null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  function addFileList(list: FileList | null) {
    if (!list || list.length === 0) return;
    const names = Array.from(list).map((f) => f.name);
    setFiles((prev) => Array.from(new Set([...prev, ...names])).slice(0, 10));
    setResult(null);
  }

  function removeFile(name: string) {
    setFiles((prev) => prev.filter((item) => item !== name));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopyStatus("");
    const data = new FormData(event.currentTarget);
    const fullName = String(data.get("fullName") ?? "").trim();
    const workEmail = String(data.get("workEmail") ?? "").trim();
    const projectType = String(data.get("projectType") ?? "").trim();

    if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      setError("Please enter your full name and a valid work email.");
      setResult(null);
      requestAnimationFrame(() => errorRef.current?.focus());
      return;
    }

    const filesNote = files.length
      ? `${files.join(", ")} (please attach these file(s) before sending)`
      : "None selected";

    const summary = [
      "Project Quote Request — Good Estimating LLC",
      "",
      `Full Name: ${fullName}`,
      `Work Email: ${workEmail}`,
      `Project Type: ${projectType || "Not specified"}`,
      `Plans / Attachments: ${filesNote}`,
    ].join("\n");

    const href = `mailto:${business.email}?subject=${encodeURIComponent(
      "Project Quote Request — " + (projectType || "Construction Estimate"),
    )}&body=${encodeURIComponent(summary)}`;

    setError("");
    setResult({ summary, href });
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  async function copySummary() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summary);
      setCopyStatus(`Copied! Paste into an email to ${business.email}.`);
    } catch {
      setCopyStatus("Select and copy the summary below to email us.");
    }
  }

  return (
    <form
      id="hero-quote-form"
      className="hero-quote-form"
      onSubmit={handleSubmit}
      onChange={() => {
        setResult(null);
        setCopyStatus("");
      }}
      noValidate
    >
      <div className="hq-row">
        <label className="hq-field">
          <span className="hq-label">Full Name</span>
          <input
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="John Carter"
            required
            maxLength={200}
          />
        </label>
        <label className="hq-field">
          <span className="hq-label">Work Email</span>
          <input
            name="workEmail"
            type="email"
            autoComplete="email"
            placeholder="john@company.com"
            required
            maxLength={200}
          />
        </label>
      </div>

      <label className="hq-field">
        <span className="hq-label">Project Type</span>
        <div className="hq-select-wrap">
          <select name="projectType" defaultValue="">
            <option value="">Select project type</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <ChevronDown
            size={17}
            strokeWidth={2}
            className="hq-select-chevron"
            aria-hidden="true"
          />
        </div>
      </label>

      <div className="hq-field">
        <span className="hq-label">Upload Plans (PDF, DWG, DXF, ZIP)</span>
        <div
          className={`hq-dropzone${isDragging ? " is-dragging" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            addFileList(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          aria-label="Upload Plans (PDF, DWG, DXF, ZIP)"
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.dwg,.dxf,.zip"
            className="hq-file-input"
            tabIndex={-1}
            onChange={(e) => {
              addFileList(e.target.files);
              e.target.value = "";
            }}
          />
          <span className="hq-upload-row">
            <Upload
              size={18}
              strokeWidth={2.1}
              className="hq-upload-icon"
              aria-hidden="true"
            />
            <span>PDF, DWG, DXF, ZIP</span>
          </span>
        </div>
      </div>

      {files.length > 0 && (
        <ul className="hq-file-list" aria-label="Selected plan files">
          {files.map((fileName) => (
            <li key={fileName}>
              <span title={fileName}>{fileName}</span>
              <button
                type="button"
                onClick={() => removeFile(fileName)}
                aria-label={`Remove ${fileName}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p className="form-error" role="alert" tabIndex={-1} ref={errorRef}>
          {error}
        </p>
      )}

      <button className="hq-submit" type="submit" disabled={!ready}>
        <span>Get My Free Quote</span>
        <span className="hq-submit-circle" aria-hidden="true">
          <ArrowUpRight size={17} strokeWidth={2.4} />
        </span>
      </button>

      <p className="hq-footer">
        <Lock size={12} strokeWidth={2.2} aria-hidden="true" />
        <span>
          Your plans remain confidential.{" "}
          <Link href="/contact/">Privacy Policy.</Link>
        </span>
      </p>

      {result && (
        <div className="hq-result" ref={resultRef} tabIndex={-1}>
          <p className="hq-result-title">Your quote email is ready</p>
          <p className="hq-result-note">
            Open your email app to review, attach your plans, and send to{" "}
            {business.email}.
          </p>
          <div className="hq-result-actions">
            <a className="button" href={result.href}>
              Open Email Draft ↗
            </a>
            <button
              className="button button-outline"
              type="button"
              onClick={copySummary}
            >
              Copy Summary
            </button>
          </div>
          {copyStatus && <p role="status">{copyStatus}</p>}
        </div>
      )}
    </form>
  );
}
