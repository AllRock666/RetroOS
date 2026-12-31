import React from 'react';
import { ScreenshotLightbox } from '../../components/ScreenshotLightbox/ScreenshotLightbox';
import { useScreenshotLightbox } from '../../components/ScreenshotLightbox/useScreenshotLightbox';

const REPORT_SCREENSHOT = {
  src: '/screenshots/veripoc.webp',
  alt: 'VeriPoC triage report view showing 100% precision, 100% recall, 85.7% strict FPRR, and CWE-89 SQLi verification proof',
  title: 'VeriPoC'
};

const VeriPoCPage: React.FC = () => {
  const { activeImage, openLightbox, closeLightbox } = useScreenshotLightbox();

  return (
    <div className="neo-shell">
      <a href="#main-content" className="neo-skip-link">
        Skip to main content
      </a>

      <div className="neo-marquee-wrap" aria-label="Case study banner">
        <div className="neo-marquee-track">
          ★ CASE STUDY: VERIPOC ★ DOCKER SANDBOX POC VERIFICATION &amp; DETERMINISTIC ORACLES ★ 20-FINDING BENCHMARK × 3 RUNS ★
        </div>
      </div>

      <header className="neo-box">
        <div className="neo-titlebar">
          <span>VERIPOC.HTM — Security Verification Case Study</span>
          <span>[WIP • Python / Docker]</span>
        </div>
        <div className="neo-header-inner">
          <div>
            <h1 style={{ margin: 0, fontSize: '22px', color: '#000080' }}>
              VeriPoC
            </h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#222' }}>
              Checks security scanner alerts by running proofs of concept in a Docker sandbox and judging them with deterministic oracles.
            </p>
          </div>
          <div className="neo-header-actions">
            <a href="/" className="neo-btn">← Back to /</a>
            <a href="/os/" className="neo-btn">🖥️ RetroOS (/os/)</a>
            <a
              href="https://github.com/AllRock666/veripoc"
              target="_blank"
              rel="noreferrer"
              className="neo-btn neo-btn-primary"
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              GitHub Repository ↗
            </a>
          </div>
        </div>
      </header>

      <div className="neo-layout">
        <aside aria-label="Case study navigation">
          <div className="neo-box">
            <div className="neo-titlebar">
              <span>SECTIONS</span>
            </div>
            <div style={{ padding: '8px' }}>
              <nav className="neo-sidebar-nav" aria-label="Case study sections">
                <a href="#problem" className="neo-nav-link">▶ 1. Problem</a>
                <a href="#architecture" className="neo-nav-link">▶ 2. Architecture</a>
                <a href="#results" className="neo-nav-link">▶ 3. Results</a>
                <a href="#limitations" className="neo-nav-link">▶ 4. Limitations</a>
                <a href="/" className="neo-nav-link">← Homepage (/)</a>
                <a href="/os/" className="neo-nav-link" style={{ background: '#000080', color: '#ffff00' }}>
                  ⚡ Enter RetroOS (/os/)
                </a>
              </nav>
            </div>
          </div>

          <div className="neo-box">
            <div className="neo-titlebar">
              <span>BENCHMARK_ENV.CFG</span>
            </div>
            <div style={{ padding: '8px', fontSize: '12px' }}>
              <div className="neo-sunken" style={{ padding: '8px', lineHeight: 1.5 }}>
                <div><b>Dataset:</b> 20 lab findings (6 TP, 14 Negatives)</div>
                <div><b>Targets:</b> OWASP Juice Shop, DVWA</div>
                <div><b>Scanners:</b> OWASP ZAP, Nuclei, Semgrep</div>
                <div><b>Model:</b> qwen2.5-coder:7b (Ollama)</div>
                <div><b>Repeats:</b> 3 independent runs</div>
              </div>
            </div>
          </div>
        </aside>

        <main id="main-content">
          {/* Screenshot */}
          <section className="neo-box">
            <div className="neo-titlebar">
              <span>TRIAGE_REPORT.WEBP</span>
            </div>
            <div style={{ padding: '8px' }}>
              <div className="neo-screenshot-frame">
                <button
                  type="button"
                  className="neo-screenshot-btn"
                  aria-label="Enlarge VeriPoC screenshot"
                  onClick={(e) => openLightbox(REPORT_SCREENSHOT, e.currentTarget)}
                >
                  <img
                    src={REPORT_SCREENSHOT.src}
                    alt={REPORT_SCREENSHOT.alt}
                    loading="lazy"
                    decoding="async"
                    className="neo-screenshot-img"
                  />
                  <span className="neo-screenshot-hint" aria-hidden="true">
                    🔍 Click to enlarge
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* 1. Problem */}
          <section id="problem" className="neo-box">
            <div className="neo-titlebar">
              <span>1. PROBLEM.TXT</span>
            </div>
            <div style={{ padding: '8px' }}>
              <div className="neo-sunken" style={{ fontSize: '13px', lineHeight: 1.55 }}>
                <p style={{ marginTop: 0 }}>
                  Automated AppSec scanners (OWASP ZAP, Nuclei, Semgrep) produce substantial false-positive noise — on the 20-finding evaluation set, the raw scanner baseline achieved only <code>30.0%</code> precision (6 true vulnerabilities, 14 negatives including parameterized ORM queries, client-side sanitization, non-outbound tracking parameters, and auth-guarded routes).
                </p>
                <p style={{ marginBottom: 0 }}>
                  Asking an LLM to triage scanner text without execution fails in both directions: zero-shot LLM triage reached only <code>36.0%</code> precision, while skeptical chain-of-thought prompting dismissed all <code>20/20</code> alerts (<code>0.0%</code> recall). VeriPoC replaces text-only judgment with isolated PoC execution and deterministic code oracles.
                </p>
              </div>
            </div>
          </section>

          {/* 2. Architecture */}
          <section id="architecture" className="neo-box">
            <div className="neo-titlebar">
              <span>2. ARCHITECTURE.MD</span>
            </div>
            <div style={{ padding: '8px' }}>
              <div className="neo-sunken" style={{ fontSize: '13px', lineHeight: 1.55 }}>
                <ul className="neo-detail-list" style={{ marginTop: 0 }}>
                  <li>
                    <b>Stage 1 — Ingestion &amp; Normalization:</b> Parses OWASP ZAP, Nuclei, and Semgrep SARIF alerts and deduplicates by <code>(canonical_path, parameter_name, cwe_id)</code>.
                  </li>
                  <li>
                    <b>Stage 2 — Strategy Synthesis (LLM):</b> Pinned local model <code>qwen2.5-coder:7b</code> (Ollama, temperature <code>0.2</code>) generates isolated Python verification scripts (<code>requests</code> for SQLi/SSRF/IDOR, Playwright for XSS) outputting a single JSON telemetry line, with up to 3 self-correction attempts on feedback.
                  </li>
                  <li>
                    <b>Stage 3 — Ephemeral Docker Sandbox (<code>src/sandbox/runner.py</code>):</b> Runs each script inside an internal <code>lab_net</code> (zero internet egress), <code>read_only=True</code> root filesystem, read-only <code>/work</code> script mount, memory <code>tmpfs</code> (<code>16m</code> standard / <code>64m</code> browser), <code>cap_drop=[&quot;ALL&quot;]</code>, <code>no-new-privileges</code>, unprivileged UID, CPU/RAM/PID limits (<code>0.5</code> CPU / <code>256m</code> / <code>64</code> PIDs standard; <code>1.0</code> CPU / <code>512m</code> / <code>256</code> PIDs browser), and a <code>30s</code>/<code>40s</code> <code>SIGKILL</code> watchdog.
                  </li>
                  <li>
                    <b>Stage 4 — Deterministic Code Oracles (<code>src/oracles/base.py</code>):</b> The LLM is excluded from verdict decisions. Code oracles verify SQLi (UNION canary extraction, timing delta <code>&gt;= 0.8 * delay</code>, boolean differential response), XSS (headless Chromium <code>dialog</code> event), SSRF (canary HTTP callback token), and IDOR (cross-user canary read at HTTP <code>200</code>).
                  </li>
                  <li>
                    <b>Stage 5 — Reporting &amp; Failure Taxonomy:</b> Assigns <code>CONFIRMED</code>, <code>FALSE_POSITIVE</code>, or <code>INCONCLUSIVE</code> (<code>TIMEOUT</code>, <code>SYNTAX_OR_RUNTIME_ERROR</code>, <code>AUTH_FAILURE</code>, <code>ORACLE_UNMATCHED</code>, <code>OTHER</code>).
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 3. Results */}
          <section id="results" className="neo-box">
            <div className="neo-titlebar">
              <span>3. RESULTS.JSON</span>
            </div>
            <div style={{ padding: '8px' }}>
              <div className="neo-sunken" style={{ fontSize: '13px', lineHeight: 1.55 }}>
                <p style={{ marginTop: 0 }}>
                  <b>Four-Configuration Ablation Across 3 Independent Runs</b> (<code>results/ablation_summary.json</code>, 20-finding benchmark across OWASP Juice Shop and DVWA):
                </p>
                <div className="neo-table-scroll">
                  <table className="neo-detail-table">
                    <thead>
                      <tr>
                        <th>Configuration</th>
                        <th>Confirmed</th>
                        <th>False Positive</th>
                        <th>Inconclusive</th>
                        <th>Precision (%)</th>
                        <th>Recall (%)</th>
                        <th>Strict FPRR (%)</th>
                        <th>Mean Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>A: Raw Scanner Baseline</td>
                        <td>20.0</td>
                        <td>0.0</td>
                        <td>0.0</td>
                        <td>30.0 ± 0.0</td>
                        <td>100.0 ± 0.0</td>
                        <td>0.0 ± 0.0</td>
                        <td>0.01s</td>
                      </tr>
                      <tr>
                        <td>B1: Zero-Shot LLM Triage</td>
                        <td>16.7</td>
                        <td>2.0</td>
                        <td>1.3</td>
                        <td>36.0 ± 1.0</td>
                        <td>100.0 ± 0.0</td>
                        <td>14.3 ± 5.8</td>
                        <td>9.28s</td>
                      </tr>
                      <tr>
                        <td>B2: Skeptical CoT Triage</td>
                        <td>0.0</td>
                        <td>20.0</td>
                        <td>0.0</td>
                        <td>0.0 ± 0.0</td>
                        <td>0.0 ± 0.0</td>
                        <td>100.0 ± 0.0</td>
                        <td>16.14s</td>
                      </tr>
                      <tr>
                        <td><b>C: VeriPoC</b></td>
                        <td><b>6.0</b></td>
                        <td><b>12.3</b></td>
                        <td><b>1.7</b></td>
                        <td><b>100.0 ± 0.0</b></td>
                        <td><b>100.0 ± 0.0</b></td>
                        <td><b>88.1 ± 3.4</b></td>
                        <td><b>3.39s</b></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <ul className="neo-detail-list" style={{ marginTop: '10px' }}>
                  <li>
                    <b>Strict FPRR definition:</b> Gives zero credit to <code>INCONCLUSIVE</code> findings (<code>Verified_False_Positives / Total_Ground_Truth_Negatives</code>). On non-strict FPRR, Config C recorded <code>100.0 ± 0.0%</code>; average LLM usage was <code>1,039.7 ± 55.8</code> tokens per finding.
                  </li>
                  <li>
                    <b>Self-correction convergence:</b> <code>70.0%</code> of findings resolved on Attempt 1, <code>20.0%</code> on Attempt 2, and <code>10.0%</code> on Attempt 3.
                  </li>
                  <li>
                    <b>Confirmed vs eliminated in <code>results/triage_report.md</code>:</b> Confirmed all <code>6</code> true vulnerabilities (CWE-89 SQLi UNION/boolean/time-based, CWE-79 DOM XSS, CWE-918 SSRF, CWE-639 IDOR) and eliminated <code>12</code> false positives in that run.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 4. Limitations */}
          <section id="limitations" className="neo-box">
            <div className="neo-titlebar">
              <span>4. LIMITATIONS.LOG</span>
            </div>
            <div style={{ padding: '8px' }}>
              <div className="neo-sunken" style={{ fontSize: '13px', lineHeight: 1.55 }}>
                <ul className="neo-detail-list" style={{ marginTop: 0 }}>
                  <li>
                    <b>Small controlled lab benchmark:</b> Evaluated on <code>20</code> findings against local intentionally vulnerable apps (OWASP Juice Shop and DVWA), not production targets or large-scale external benchmarks.
                  </li>
                  <li>
                    <b>Fixed 4-class oracle coverage (<code>src/oracles/base.py</code>):</b> Deterministic oracles exist only for <code>SQLi</code>, <code>XSS</code>, <code>SSRF</code>, and <code>IDOR</code>; any other vulnerability class returns <code>INCONCLUSIVE</code> (<code>&quot;no oracle for ...&quot;</code>).
                  </li>
                  <li>
                    <b>Pre-seeded canary &amp; auth dependency:</b> Verification relies on seeded database canaries, an out-of-band callback listener, and pre-provisioned auth tokens (<code>AUTH_TOKEN</code>, <code>DVWA_PHPSESSID</code>). In <code>results/triage_report.md</code>, <code>2/20</code> SSRF alerts (<code>/rest/saveLoginIp</code> and <code>/api/Quantitys</code>, CWE-918) remained <code>INCONCLUSIVE</code> after 3 attempts due to <code>&quot;no token / test incomplete&quot;</code>.
                  </li>
                  <li>
                    <b>Local runtime dependencies:</b> Requires a running Docker daemon (with pre-built runner images) and local Ollama serving <code>qwen2.5-coder:7b</code>.
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </main>
      </div>

      <ScreenshotLightbox image={activeImage} onClose={closeLightbox} />
    </div>
  );
};

export default VeriPoCPage;
