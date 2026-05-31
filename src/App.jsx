import { useState } from 'react'
import './index.css'

const GITHUB_URL = 'https://github.com/jtajmahal04/qss20-final-project/tree/main'
const SLIDES_URL = 'https://docs.google.com/presentation/d/1YckztJEAynZLG9WzBK5o4i6Mq7sYwwqr/edit?usp=sharing&ouid=116089819225348592281&rtpof=true&sd=true'

function Lightbox({ src, alt, onClose }) {
  return (
    <div className="lightbox-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <img src={src} alt={alt} onClick={e => e.stopPropagation()} />
    </div>
  )
}

function Figure({ src, alt, title, description, tag, tagClass, fullWidth }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className={`figure-card${fullWidth ? ' full-width' : ''}`}>
        <div className="figure-img-wrap" onClick={() => setOpen(true)} title="Click to enlarge">
          <img src={src} alt={alt} loading="lazy" />
        </div>
        <div className="figure-caption">
          <h4>{title}</h4>
          <p>{description}</p>
          {tag && <span className={`finding-tag ${tagClass}`}>{tag}</span>}
        </div>
      </div>
      {open && <Lightbox src={src} alt={alt} onClose={() => setOpen(false)} />}
    </>
  )
}

export default function App() {
  return (
    <>
      {/* Nav */}
      <nav>
        <div className="nav-inner">
          <a className="nav-brand" href="#top">QSS 20 · Final Project</a>
          <ul className="nav-links">
            <li><a href="#question">Question</a></li>
            <li><a href="#data">Data</a></li>
            <li><a href="#methods">Methods</a></li>
            <li><a href="#results">Results</a></li>
            <li><a href="#takeaways">Takeaways</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="top">
        <div className="hero-inner">
          <div className="hero-tag">QSS 20 · Dartmouth College</div>
          <h1>What Predicts State-Level Math Performance on the NAEP?</h1>
          <p className="hero-sub">
            A quantitative investigation of how adult education, household income, and socioeconomic inequality shape
            fourth- and eighth-grade math scores across U.S. states from 2013 to 2019.
          </p>
          <div className="hero-meta">
            <span>📊 NAEP 2013–2019</span>
            <span>🗺 50 States</span>
            <span>📐 OLS Regression</span>
            <span>📚 ACS 2018</span>
          </div>
          <div className="hero-buttons">
            <a className="btn btn-primary" href={GITHUB_URL} target="_blank" rel="noreferrer">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              View on GitHub
            </a>
            <a className="btn btn-outline" href={SLIDES_URL} target="_blank" rel="noreferrer">
              🖥 View Presentation
            </a>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="stats-bar">
        <div className="stats-inner">
          <div>
            <span className="stat-value">50</span>
            <span className="stat-label">U.S. States</span>
          </div>
          <div>
            <span className="stat-value">4</span>
            <span className="stat-label">NAEP Years</span>
          </div>
          <div>
            <span className="stat-value">r = 0.69</span>
            <span className="stat-label">Education Correlation</span>
          </div>
          <div>
            <span className="stat-value">R² = 0.53</span>
            <span className="stat-label">OLS Model Fit</span>
          </div>
          <div>
            <span className="stat-value">5</span>
            <span className="stat-label">Predictors Tested</span>
          </div>
        </div>
      </div>

      {/* Research Question */}
      <section className="section" id="question">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-eyebrow">Research Question</div>
            <h2>What are we trying to understand?</h2>
            <p>
              Education researchers have long debated whether state math achievement reflects the quality of
              schooling or the broader socioeconomic context students bring to school. This project uses public
              data to quantify those relationships at the state level.
            </p>
          </div>
          <div className="rq-card">
            <blockquote>
              "To what extent do state-level socioeconomic characteristics — adult educational attainment,
              median household income, and poverty — predict average NAEP math scores at grades 4 and 8,
              and does the free-lunch score gap widen in wealthier states?"
            </blockquote>
            <div className="rq-grid">
              <div className="rq-item">
                <div className="rq-item-label">Outcome</div>
                <div className="rq-item-text">Mean NAEP Math Score (Gr. 4 & 8, 2013–2019)</div>
              </div>
              <div className="rq-item">
                <div className="rq-item-label">Primary Predictors</div>
                <div className="rq-item-text">Adult bachelor's degree rate, median household income, poverty rate</div>
              </div>
              <div className="rq-item">
                <div className="rq-item-label">Equity Lens</div>
                <div className="rq-item-text">Free-lunch eligibility score gap as a measure of within-state inequality</div>
              </div>
              <div className="rq-item">
                <div className="rq-item-label">Scope</div>
                <div className="rq-item-text">50 U.S. states, state-year panel, cross-sectional correlations</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data */}
      <section className="section section-alt" id="data">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-eyebrow">Data Sources</div>
            <h2>Where does the data come from?</h2>
            <p>
              The analysis combines two nationally representative public datasets, merging them at the
              state level to create a panel spanning 2013–2019.
            </p>
          </div>
          <div className="data-grid">
            <div className="data-card">
              <div className="data-card-icon">📐</div>
              <h3>NAEP — National Assessment of Educational Progress</h3>
              <p>
                Biennial math scores for grades 4 and 8 across all 50 states. Known as "the Nation's Report Card,"
                NAEP uses matrix-sampling so individual students are not identifiable. Scores are reported on a
                0–500 scale with stable trend data from 2013, 2015, 2017, and 2019.
              </p>
              <span className="badge badge-blue">Outcome Variable</span>
            </div>
            <div className="data-card">
              <div className="data-card-icon">🏠</div>
              <h3>ACS — American Community Survey (2018)</h3>
              <p>
                U.S. Census Bureau's rolling household survey providing state-level estimates of adult
                educational attainment (bachelor's, graduate, less than HS), median household income,
                and poverty rates. The 2018 5-year estimates are used as a cross-sectional snapshot
                matched to the NAEP panel.
              </p>
              <span className="badge badge-teal">Predictor Variables</span>
            </div>
            <div className="data-card">
              <div className="data-card-icon">🍽</div>
              <h3>Free/Reduced-Price Lunch Eligibility (NAEP)</h3>
              <p>
                Within the NAEP dataset, scores are disaggregated by free/reduced-price lunch eligibility —
                a standard proxy for student-level poverty. The gap between eligible and non-eligible
                students serves as a within-state inequality measure.
              </p>
              <span className="badge badge-amber">Equity Measure</span>
            </div>
          </div>
        </div>
      </section>

      {/* Methods */}
      <section className="section" id="methods">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-eyebrow">Methods</div>
            <h2>How was the analysis conducted?</h2>
            <p>
              The analysis moves from exploratory visualization to formal regression, building
              intuition before testing statistical significance.
            </p>
          </div>
          <div className="methods-steps">
            <div className="method-step">
              <div className="step-num">1</div>
              <div className="step-body">
                <h4>Data Cleaning & Merging</h4>
                <p>
                  NAEP state-level score files were loaded for 2013, 2015, 2017, and 2019 and averaged
                  across grades 4 and 8. ACS 2018 socioeconomic indicators were joined on state FIPS codes
                  to produce a flat analysis file (one row per state).
                </p>
              </div>
            </div>
            <div className="method-step">
              <div className="step-num">2</div>
              <div className="step-body">
                <h4>Bivariate Scatter Plots with Pearson Correlation</h4>
                <p>
                  Each socioeconomic predictor was plotted against mean NAEP math score with a
                  least-squares trend line and 95% confidence interval band. Pearson r and
                  associated p-values were computed to quantify linear association strength.
                </p>
              </div>
            </div>
            <div className="method-step">
              <div className="step-num">3</div>
              <div className="step-body">
                <h4>Equity Analysis — Free-Lunch Score Gap</h4>
                <p>
                  The NAEP score gap between students not eligible and eligible for free/reduced-price
                  lunch was computed per state and plotted against median household income to test whether
                  wealthier states show larger within-state inequality.
                </p>
              </div>
            </div>
            <div className="method-step">
              <div className="step-num">4</div>
              <div className="step-body">
                <h4>OLS Multiple Regression (Grade 8 Panel)</h4>
                <p>
                  An ordinary least squares model was fit with standardized beta coefficients to allow
                  direct comparison of effect sizes across predictors. The model included adult
                  bachelor's degree rate, graduate degree rate, less-than-HS rate, median income,
                  and poverty rate. State-year observations (n = 200) were used; R² = 0.53.
                </p>
              </div>
            </div>
            <div className="method-step">
              <div className="step-num">5</div>
              <div className="step-body">
                <h4>Gender Gap Trend Analysis</h4>
                <p>
                  Male vs. female mean NAEP scores were extracted from the NAEP dataset for each
                  year and grade. Linear trend lines were fitted to assess whether the gender gap
                  is widening, narrowing, or stable over the 2013–2019 window.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="section section-alt" id="results">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-eyebrow">Results</div>
            <h2>What did we find?</h2>
            <p>
              Click any figure to enlarge it. All scatter plots show state-level averages across grades 4
              and 8, 2013–2019. Confidence bands are 95%.
            </p>
          </div>
          <div className="figures-grid">
            <Figure
              src="/figures/education_score.png"
              alt="Scatter plot: Adult Education vs. Mean NAEP Math Score"
              title="Figure 1 — Adult Education & Math Achievement"
              description="States where more adults hold a bachelor's degree score markedly higher on NAEP math. The relationship is strong (r = 0.69, p < 0.001), with Massachusetts, Minnesota, and New Hampshire clustered at the top-right and Alabama, Louisiana, and West Virginia at the bottom-left."
              tag="r = 0.69 · p < 0.001"
              tagClass="tag-strong"
            />
            <Figure
              src="/figures/income_score.png"
              alt="Scatter plot: State Income vs. Mean NAEP Math Score"
              title="Figure 2 — Median Household Income & Math Achievement"
              description="Higher median household income is positively associated with NAEP scores (r = 0.47, p < 0.001), but the relationship is weaker than adult education attainment. Several high-income states (California, Maryland) fall well below the regression line, suggesting income alone is not deterministic."
              tag="r = 0.47 · p < 0.001"
              tagClass="tag-moderate"
            />
            <Figure
              src="/figures/wealth_free_lunch_gap.png"
              alt="Scatter plot: State Wealth vs. Free-Lunch Score Gap"
              title="Figure 3 — State Wealth & the Achievement Gap"
              description="Wealthier states tend to have a larger gap between students eligible and not eligible for free/reduced lunch (r = 0.39, p = 0.005). This suggests that higher overall prosperity does not eliminate — and may even accompany — greater within-state inequality in educational outcomes."
              tag="r = 0.39 · p = 0.005"
              tagClass="tag-note"
            />
            <Figure
              src="/figures/predictors.png"
              alt="OLS Regression: Standardized Beta Coefficients"
              title="Figure 4 — OLS Regression: What Matters Most?"
              description="In a multivariate model controlling for all predictors simultaneously, adult bachelor's degree rate (β ≈ 0.55***) is the strongest positive predictor of state NAEP math scores. Graduate degree rate adds an independent positive effect (β ≈ 0.25**). Median household income and poverty rate both show negative coefficients when education is controlled, suggesting collinearity and potential suppression effects. R² = 0.53."
              tag="R² = 0.53 · n = 200 state-year obs"
              tagClass="tag-strong"
            />
            <Figure
              src="/figures/gender_math_gap.png"
              alt="Male vs. Female NAEP Math Scores Over Time"
              title="Figure 5 — Gender Gap in Math Scores (2013–2019)"
              description="Males consistently outscore females on NAEP math at both grade 4 (gap ≈ 1–3 pts) and grade 8 (gap ≈ 1–4 pts). Both sexes show a slight downward trend across the period. Notably, females are declining somewhat faster than males in grade 4 (−0.57 vs. −0.25 pts/yr), while at grade 8 the decline rates are more similar (−0.52 vs. −0.39 pts/yr)."
              tag="Persistent gap across both grades"
              tagClass="tag-note"
              fullWidth
            />
          </div>
        </div>
      </section>

      {/* Key Findings Summary */}
      <section className="section" id="findings">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-eyebrow">Key Findings</div>
            <h2>Summary of results</h2>
          </div>
          <div className="findings-list">
            <div className="finding-item">
              <span className="finding-icon">🎓</span>
              <div>
                <h4>Adult education is the strongest state-level predictor</h4>
                <p>
                  The share of adults with a bachelor's degree (r = 0.69) explains more variance in
                  state NAEP math scores than income or poverty. In the OLS model, it carries the
                  largest standardized coefficient (β ≈ 0.55, p &lt; 0.001), even after controlling for
                  other socioeconomic factors.
                </p>
              </div>
            </div>
            <div className="finding-item teal">
              <span className="finding-icon">💰</span>
              <div>
                <h4>Income matters, but education matters more</h4>
                <p>
                  Median household income shows a moderate positive correlation with NAEP scores
                  (r = 0.47). However, once adult educational attainment is included in the regression,
                  the income coefficient turns negative — indicating that its bivariate effect is
                  largely mediated by education.
                </p>
              </div>
            </div>
            <div className="finding-item amber">
              <span className="finding-icon">⚖️</span>
              <div>
                <h4>Wealthier states have wider achievement gaps</h4>
                <p>
                  The free/reduced-lunch score gap is positively correlated with state wealth
                  (r = 0.39, p = 0.005). Connecticut, Maryland, and New Jersey — some of the wealthiest
                  states — have the largest gaps, while West Virginia and Wyoming have among the smallest.
                </p>
              </div>
            </div>
            <div className="finding-item red">
              <span className="finding-icon">⬇️</span>
              <div>
                <h4>Overall math scores declined slightly from 2013 to 2019</h4>
                <p>
                  Both male and female national averages trended downward across the study window,
                  with females declining slightly faster at grade 4. A male advantage of roughly
                  1–4 points persisted throughout, consistent with prior national NAEP literature.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Takeaways */}
      <section className="section section-alt" id="takeaways">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-eyebrow">Takeaways & Implications</div>
            <h2>What should we conclude?</h2>
            <p>
              The results carry practical implications for policymakers and researchers, while also
              highlighting important caveats about causal inference from observational data.
            </p>
          </div>
          <div className="takeaways-grid">
            <div className="takeaway-card">
              <div className="takeaway-num">01</div>
              <h4>Human capital drives state performance</h4>
              <p>
                The robustness of the adult education effect suggests that states with more
                college-educated adults tend to produce higher-scoring students — likely through
                home learning environments, peer effects, and community resources, not just school
                quality alone.
              </p>
            </div>
            <div className="takeaway-card">
              <div className="takeaway-num">02</div>
              <h4>Income is a proxy, not a cause</h4>
              <p>
                The income–score relationship largely disappears when education is controlled.
                Policies aimed purely at raising incomes without expanding educational access
                may see limited returns in student achievement.
              </p>
            </div>
            <div className="takeaway-card">
              <div className="takeaway-num">03</div>
              <h4>Prosperity doesn't eliminate inequality</h4>
              <p>
                The positive correlation between state wealth and the free-lunch achievement gap
                is a striking equity finding. Wealthier states may concentrate advantage among
                already-advantaged students, widening the gap even as average scores rise.
              </p>
            </div>
            <div className="takeaway-card">
              <div className="takeaway-num">04</div>
              <h4>Gender gaps are persistent and worth monitoring</h4>
              <p>
                The consistent male advantage in math, combined with the faster female decline
                at grade 4, warrants ongoing attention — particularly given broader national
                conversations about gender and STEM equity.
              </p>
            </div>
          </div>
          <div className="limitations-box">
            <h3>⚠️ Limitations & Caution on Causal Claims</h3>
            <ul>
              <li>All findings are correlational. No causal claims can be made from cross-sectional observational data.</li>
              <li>The ACS 2018 snapshot is used as a proxy for conditions across 2013–2019; temporal mismatch may introduce measurement error.</li>
              <li>State-level aggregation masks substantial within-state variation in districts, schools, and student populations.</li>
              <li>Omitted variable bias is likely; school funding levels, curriculum quality, and demographic composition are not controlled.</li>
              <li>The free-lunch gap conflates school poverty with family poverty; a portion of variation reflects state participation rules, not just student socioeconomic status.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-inner">
          <h3>QSS 20 Final Project · Dartmouth College</h3>
          <p>Socioeconomic Predictors of State-Level NAEP Math Performance, 2013–2019</p>
          <div className="footer-links">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              GitHub Repository
            </a>
            <a href={SLIDES_URL} target="_blank" rel="noreferrer">
              🖥 Slide Presentation
            </a>
          </div>
          <div className="divider"></div>
          <p className="copyright">
            Data: NAEP (NCES) · ACS 2018 (U.S. Census Bureau) · Analysis in Python
          </p>
        </div>
      </footer>
    </>
  )
}
