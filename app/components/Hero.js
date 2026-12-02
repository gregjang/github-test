"use client";

import { useEffect, useState } from "react";

const EVENTS = [
  {
    name: "SessionStart",
    caption: "Load project context before the first prompt.",
    file: "hooks/load-context.sh",
    matcher: null,
  },
  {
    name: "UserPromptSubmit",
    caption: "Append team conventions to every prompt.",
    file: "hooks/inject-conventions.sh",
    matcher: null,
  },
  {
    name: "PreToolUse",
    caption: "Stop risky shell commands before they run.",
    file: "hooks/guard-bash.sh",
    matcher: "Bash",
  },
  {
    name: "PostToolUse",
    caption: "Format every file Claude writes or edits.",
    file: "hooks/format.sh",
    matcher: "Edit|Write",
  },
  {
    name: "Stop",
    caption: "Run the test suite when Claude says it's done.",
    file: "hooks/run-tests.sh",
    matcher: null,
  },
];

const INTERVAL_MS = 3200;

function HookGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M9 3v9.5a4.5 4.5 0 1 0 9 0V10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M15.2 12.6 18 9.8l2.8 2.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Snippet({ event }) {
  const indent = (n) => "  ".repeat(n);
  return (
    <pre className="snippet" key={event.name}>
      <code>
        <span className="tok-p">{"{"}</span>
        {"\n"}
        {indent(1)}
        <span className="tok-k">"hooks"</span>
        <span className="tok-p">: {"{"}</span>
        {"\n"}
        {indent(2)}
        <span className="tok-k tok-hl">"{event.name}"</span>
        <span className="tok-p">: [{"{"}</span>
        {"\n"}
        {event.matcher && (
          <>
            {indent(3)}
            <span className="tok-k">"matcher"</span>
            <span className="tok-p">: </span>
            <span className="tok-s">"{event.matcher}"</span>
            <span className="tok-p">,</span>
            {"\n"}
          </>
        )}
        {indent(3)}
        <span className="tok-k">"hooks"</span>
        <span className="tok-p">: [{"{"}</span>
        {"\n"}
        {indent(4)}
        <span className="tok-k">"type"</span>
        <span className="tok-p">: </span>
        <span className="tok-s">"command"</span>
        <span className="tok-p">,</span>
        {"\n"}
        {indent(4)}
        <span className="tok-k">"command"</span>
        <span className="tok-p">: </span>
        <span className="tok-s">"{event.file}"</span>
        {"\n"}
        {indent(3)}
        <span className="tok-p">{"}]"}</span>
        {"\n"}
        {indent(2)}
        <span className="tok-p">{"}]"}</span>
        {"\n"}
        {indent(1)}
        <span className="tok-p">{"}"}</span>
        {"\n"}
        <span className="tok-p">{"}"}</span>
      </code>
    </pre>
  );
}

export default function Hero() {
  const [active, setActive] = useState(2);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce) return;
    const id = setInterval(() => setActive((i) => (i + 1) % EVENTS.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused]);

  const event = EVENTS[active];

  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        <svg className="arcs" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice">
          {[120, 200, 280, 360, 440].map((r, i) => (
            <circle key={r} cx="640" cy="160" r={r} style={{ animationDelay: `${i * -4}s` }} />
          ))}
        </svg>
        <div className="grain" />
      </div>

      <nav className="nav">
        <a className="wordmark" href="/">
          <span className="wordmark-glyph">
            <HookGlyph />
          </span>
          HookHub
        </a>
        <div className="nav-links">
          <a href="#browse">Browse</a>
          <a href="#events">Events</a>
          <a href="#submit">Submit a hook</a>
        </div>
      </nav>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            A community directory of Claude Code hooks
          </p>
          <h1 className="headline">
            Shape what Claude does, <em>at every step.</em>
          </h1>
          <p className="lede">
            Hooks run your own scripts at fixed points in a Claude Code session. Guard commands,
            format code, run tests, inject context. Find one that fits, paste it into
            <code className="inline-code">settings.json</code>, and it just runs.
          </p>
          <div className="ctas">
            <a className="btn btn-primary" href="#browse">
              Browse hooks
            </a>
            <a className="btn btn-ghost" href="#submit">
              Share your own <span aria-hidden="true">→</span>
            </a>
          </div>
          <ul className="facts">
            <li>Copy-paste JSON</li>
            <li>Every lifecycle event</li>
            <li>Open source</li>
          </ul>
        </div>

        <div
          className="hero-visual"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ol className="timeline" role="tablist" aria-label="Hook lifecycle events">
            {EVENTS.map((e, i) => (
              <li key={e.name}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={`step ${i === active ? "is-active" : ""} ${i < active ? "is-past" : ""}`}
                  onClick={() => setActive(i)}
                  onFocus={() => setPaused(true)}
                  onBlur={() => setPaused(false)}
                >
                  <span className="step-dot" />
                  <span className="step-name">{e.name}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="card" role="tabpanel">
            <div className="card-head">
              <span className="card-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="card-file">.claude/settings.json</span>
            </div>
            <p className="card-caption" key={`c-${event.name}`}>
              {event.caption}
            </p>
            <Snippet event={event} />
            <div className="progress" key={`p-${event.name}-${paused}`}>
              <span className={paused ? "is-paused" : ""} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
