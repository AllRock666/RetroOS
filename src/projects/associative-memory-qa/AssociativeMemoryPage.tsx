import React from 'react';
import { ScreenshotLightbox } from '../../components/ScreenshotLightbox/ScreenshotLightbox';
import { useScreenshotLightbox } from '../../components/ScreenshotLightbox/useScreenshotLightbox';

const BENCHMARK_SCREENSHOT = {
  src: '/screenshots/associative-memory-qa.webp',
  alt: 'Associative-Memory-QA Scientific Benchmarks dashboard displaying HotpotQA All@10 metrics and artifact provenance',
  title: 'Associative-Memory-QA'
};

const AssociativeMemoryPage: React.FC = () => {
  const { activeImage, openLightbox, closeLightbox } = useScreenshotLightbox();

  return (
    <div className="neo-shell">
      <a href="#main-content" className="neo-skip-link">
        Skip to main content
      </a>

      <div className="neo-marquee-wrap" aria-label="Case study banner">
        <div className="neo-marquee-track">
          ★ CASE STUDY: ASSOCIATIVE-MEMORY-QA ★ MULTI-HOP RETRIEVAL &amp; BITEMPORAL LEGAL RAG ★ ALL METRICS VERIFIED AGAINST RESULTS/*.JSON ★
        </div>
      </div>

      <header className="neo-box">
        <div className="neo-titlebar">
          <span>ASSOCIATIVE_MEMORY_QA.HTM — Research Case Study</span>
          <span>[WIP • Python / PyTorch]</span>
        </div>
        <div className="neo-header-inner">
          <div>
            <h1 style={{ margin: 0, fontSize: '22px', color: '#000080' }}>
              ★ Associative-Memory-QA
            </h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#222' }}>
              Research study and RAG application testing whether modern Hopfield networks improve multi-hop and bitemporal legal retrieval.
            </p>
          </div>
          <div className="neo-header-actions">
            <a href="/" className="neo-btn">← Back to /</a>
            <a href="/os/" className="neo-btn">🖥️ RetroOS (/os/)</a>
            <a
              href="https://github.com/AllRock666/Associative-Memory-QA"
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
              <span>BENCHMARK_SCOPE.CFG</span>
            </div>
            <div style={{ padding: '8px', fontSize: '12px' }}>
              <div className="neo-sunken" style={{ padding: '8px', lineHeight: 1.5 }}>
                <div><b>Metric:</b> All@10 (multi-hop), Top-1 In-Force (temporal)</div>
                <div><b>Test Split:</b> 300 queries / dataset</div>
                <div><b>Dev Split:</b> 200 queries / dataset</div>
                <div><b>Embedder:</b> all-MiniLM-L6-v2</div>
                <div><b>Reranker:</b> ms-marco-MiniLM-L-6-v2</div>
                <div><b>Resamples:</b> 20,000 paired bootstrap</div>
              </div>
            </div>
          </div>
        </aside>

        <main id="main-content">
          {/* Screenshot */}
          <section className="neo-box">
            <div className="neo-titlebar">
              <span>BENCHMARK_DASHBOARD.WEBP</span>
            </div>
            <div style={{ padding: '8px' }}>
              <div className="neo-screenshot-frame">
                <button
                  type="button"
                  className="neo-screenshot-btn"
                  aria-label="Enlarge Associative-Memory-QA screenshot"
                  onClick={(e) => openLightbox(BENCHMARK_SCREENSHOT, e.currentTarget)}
                >
                  <img
                    src={BENCHMARK_SCREENSHOT.src}
                    alt={BENCHMARK_SCREENSHOT.alt}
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
                  Standard single-shot vector RAG fails on two structural retrieval tasks:
                </p>
                <ul className="neo-detail-list">
                  <li>
                    <b>Multi-hop bridge retrieval:</b> Queries requiring two supporting passages often miss the hidden second-hop bridge entity in a single cosine lookup (HotpotQA baseline <code>Method A</code>: <code>69.33%</code> All@10; MuSiQue: <code>23.67%</code>; 2WikiMultiHopQA: <code>42.67%</code>).
                  </li>
                  <li>
                    <b>Time-versioned legal corpora:</b> Standard dense/BM25/unfiltered Hopfield search ignores valid-time and transaction-time intervals, producing <code>76.00%</code>–<code>82.67%</code> wrong-version errors on multi-step amendment chains.
                  </li>
                  <li>
                    <b>Core research question:</b> Does Modern Hopfield continuous energy relaxation or soft attention readout (<code>R3</code>) yield genuine accuracy gains over strong hybrid/reranked pipelines and relational metadata tables?
                  </li>
                </ul>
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
                    <b>Reranked First-Hop Multi-Hop Pipeline (<code>R1</code>):</b> First-stage <code>HybridRRFBackend</code> (<code>k0 = 60</code>, dense <code>all-MiniLM-L6-v2</code> + BM25) feeds top-<code>K</code> candidates (<code>K = 50</code> on HotpotQA/MuSiQue, <code>K = 20</code> on 2WikiMultiHopQA) to a frozen cross-encoder (<code>cross-encoder/ms-marco-MiniLM-L-6-v2</code>). The top-1 passage <code>p1</code> is concatenated (<code>question + text(p1)</code>), re-encoded with <code>p1</code> masked, and fused via RRF (<code>k0 = 60</code>).
                  </li>
                  <li>
                    <b>Soft Readout &amp; Ablation Controls:</b> Soft Hopfield readout (<code>R3</code>, <code>m = 3</code>, <code>beta = 2.0</code> / <code>4.0</code>) was tested against hard <code>argmax</code> (<code>C1</code>), uniform weights (<code>C2</code>), and <code>E-beam</code> (<code>C3</code>). <code>MultiHopVectorMixingBackend</code> (<code>Method D</code>) was audited and proven algebraically identical to 2-step Rocchio PRF (<code>k = 1</code>, <code>100.0%</code> rank match).
                  </li>
                  <li>
                    <b>Bitemporal Legal Retrieval:</b> <code>LegalHybridRetriever</code> &amp; <code>BiTemporalGraph</code> (<code>core/bitemporal_graph.py</code>) filter by Valid Time <code>[valid_from, valid_to)</code> and Transaction Time (<code>recorded_at</code>), evaluated against <code>FlatTable-SameRules</code> and oracle metadata filters.
                  </li>
                  <li>
                    <b>Application Stack:</b> Streamlit UI (<code>app.py</code>), FastAPI backend (<code>api.py</code>), and verified benchmark dashboard/audit runner (<code>scripts/verify_dashboard.py</code>).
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
                  <b>Multi-Hop Retrieval — Metric: All@10 Retrieval Rate</b> (all supporting passages recalled in top 10; <code>results/reranked_phase1_results.json</code> &amp; <code>reranked_phase2_results.json</code>, <code>N = 300</code> test queries):
                </p>
                <div className="neo-table-scroll">
                  <table className="neo-detail-table">
                    <thead>
                      <tr>
                        <th>Dataset</th>
                        <th>Strongest Baseline (G2→E)</th>
                        <th>Reranked First Hop (R1)</th>
                        <th>Holm-Adjusted p (Family 1)</th>
                        <th>Soft Readout (R3) vs Hard Argmax (C1)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>HotpotQA (Distractor)</td>
                        <td>79.7% (0.7967)</td>
                        <td><b>85.0%</b> (0.8500)</td>
                        <td>0.0006</td>
                        <td>83.67% vs 84.00% (Holm p = 1.0)</td>
                      </tr>
                      <tr>
                        <td>MuSiQue</td>
                        <td>30.3% (0.3033)</td>
                        <td><b>37.0%</b> (0.3700)</td>
                        <td>0.0176</td>
                        <td>36.67% vs 36.33% (Holm p = 1.0)</td>
                      </tr>
                      <tr>
                        <td>2WikiMultiHopQA</td>
                        <td>60.7% (0.6067)</td>
                        <td><b>64.0%</b> (0.6400)</td>
                        <td>0.0387 (Bonf. 0.0516)</td>
                        <td>65.00% vs 64.67% (Holm p = 1.0)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <ul className="neo-detail-list" style={{ marginTop: '10px' }}>
                  <li>
                    <b>Negative Result (Family 2):</b> Global verdict is <code>NO GAIN FROM THE SOFT READOUT</code> — Hopfield soft readout (<code>R3</code>) did not outperform hard <code>argmax</code> (<code>C1</code>).
                  </li>
                  <li>
                    <b>Confidence Gating (<code>R4</code>, <code>reranked_phase3_results.json</code>):</b> Reranker margin AUROC (<code>0.850</code>, <code>0.786</code>, <code>0.900</code>) exceeds chance, yet ~40% target skip drops <code>-3.33</code> to <code>-8.00 pt</code> vs <code>R1</code> and loses to random gating.
                  </li>
                  <li>
                    <b>Bitemporal Legal Retrieval (<code>temporal_benchmark_results.json</code>, <code>ecfr_full_text_benchmark_results.json</code>):</b> <code>LegalHybridRetriever</code> outperforms <code>Unfiltered-FlatCosine</code> by <code>+63.33%</code> on Held-Out Contracts (<code>87.33%</code> vs <code>24.00%</code> Top-1), <code>+63.00%</code> on Held-Out Regulations (<code>81.67%</code> vs <code>18.67%</code>), and <code>+42.55%</code> on eCFR Title 17 (<code>61.70%</code> vs <code>19.15%</code>, <code>N = 47</code>), while matching <code>FlatTable-SameRules</code> (<code>0.00%</code> difference) and trailing oracle metadata filters (<code>-10.00%</code> to <code>-19.15%</code>; verdict: <code>NEGATIVE / NO_WIN</code>).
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
                    <b>Single-step equivalence &amp; multi-step drift:</b> At <code>n_iter = 1</code>, un-reranked Hopfield ranking equals cosine similarity (<code>300/300</code> exact top-10 match). Multi-step unanchored relaxation (<code>Method C</code>) drifts away from the query (<code>cos(z_3, z_0) = 0.810</code> on 93 HotpotQA queries, degrading gold passage rank from <code>5.22</code> to <code>104.54</code>).
                  </li>
                  <li>
                    <b>No graph advantage over a relational table:</b> <code>BiTemporalGraph</code> yields <code>+0.00%</code> accuracy over <code>FlatTable-SameRules</code> with identical valid/transaction-time rules.
                  </li>
                  <li>
                    <b>Documented code defects in legacy/auxiliary modules:</b> <code>HopfieldBackend</code> sorts by <code>final_attn</code> when <code>sparsemax</code>/<code>relu</code> zero out tail scores (crashing HotpotQA All@10 from <code>69.33%</code> to <code>23.00%</code>); <code>KnowledgeGraphEngine.expand_neighborhood()</code> scans stopwords via substring matching (<code>1,315.38 ms/query</code> mean latency on HotpotQA); and <code>HopfieldAssociativeEngine</code>&apos;s <code>top_attention &gt;= max(0.05, 1.5/N)</code> threshold flags <code>95%</code> of valid in-corpus HotpotQA queries as ungrounded at <code>beta = 8.0</code>.
                  </li>
                  <li>
                    <b>Unbenchmarked / blocked components:</b> <code>HopfieldVQAModel</code> and <code>BiLSTMQAHead</code> have no benchmark training/evaluation; live LLM answer faithfulness (with Ollama <code>llama3.2</code>) was blocked offline (<code>2/189</code> pytest failures in <code>test_regression_qa.py</code> and <code>test_verbafest_regression.py</code>).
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

export default AssociativeMemoryPage;
