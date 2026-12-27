import { preload } from 'react-dom';
import CyberSabha2Awards from './CyberSabha2Awards';
import CyberSabha2Gallery from './CyberSabha2Gallery';
import './cybersabha2.css';

export default function CyberSabha2View() {
  preload('/fonts/cybersabha-2/oswald-700.ttf', {
    as: 'font',
    type: 'font/ttf',
    crossOrigin: 'anonymous',
  });

  return (
    <article data-event="cybersabha-2" id="cs-top">
      <div className="cs-wrap">
        <header className="cs-run cs-meta">
          <div className="cs-mark">
            <img
              src="/desoc-logo.png"
              alt="DESOC — Design Society logo"
              width={44}
              height={38}
              decoding="async"
              className="cs-logo"
            />
            <span className="cs-mark-text">
              <b>DESOC</b> / Event archive
            </span>
          </div>
          <nav className="cs-nav" aria-label="CyberSabha sections">
            <a href="#cs-proceedings">Proceedings ↓</a>
            <a href="#cs-awards">Awards ↓</a>
            <a href="#cs-gallery">Photos ↓</a>
            <a href="#cs-credits">Credits ↓</a>
          </nav>
        </header>

        <h1 className="cs-title">CyberSabha 2.0</h1>

        <div className="cs-cover">
          <figure className="cs-lead">
            <div className="cs-crop">
              <img
                className="cs-print"
                src="/images/cybersabha-2/floor.webp"
                alt="Students raise delegation placards in JVN Hall."
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption className="cs-meta cs-caption">
              <span>Fig. 01</span>
              <span>Delegates on the floor &nbsp; / &nbsp; Nashik</span>
            </figcaption>
          </figure>

          <div className="cs-info">
            <time className="cs-date" dateTime="2026-10-07">
              <span className="cs-day">
                07
                <svg
                  viewBox="0 0 160 130"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  aria-hidden="true"
                >
                  <path d="M136 28C99 -4 16 10 6 63S70 134 122 110S156 19 96 12C50 4 7 33 9 73S61 127 106 116C148 106 165 57 138 32" />
                </svg>
              </span>{' '}
              <span>
                October
                <br /> 2026
              </span>
            </time>

            <p className="cs-summary">
              <strong>51 students</strong> took the floor in a mock parliament
              and debate on technology and artificial intelligence. Representing
              tech companies and government bodies, delegates examined AI, data
              privacy, cybersecurity, digital rights and responsible innovation.
            </p>

            <dl className="cs-data cs-meta">
              <div>
                <dt>Venue</dt>
                <dd>
                  JVN Hall, 4th floor
                  <br />
                  CSD Department
                </dd>
              </div>
              <div>
                <dt>Schedule</dt>
                <dd>8:00 AM – 3:00 PM</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>Mock parliament · MUN-style</dd>
              </div>
              <div>
                <dt>Fee</dt>
                <dd>₹70 per delegate</dd>
              </div>
            </dl>
          </div>
        </div>

        <section
          className="cs-section"
          id="cs-proceedings"
          aria-labelledby="cs-proceedings-heading"
        >
          <div className="cs-heading">
            <span className="cs-meta cs-index">[ 01 ]</span>
            <h2 id="cs-proceedings-heading">Proceedings</h2>
          </div>

          <p className="cs-intro">
            CyberSabha 2.0 was a Model United Nations-style cybersecurity debate
            giving students the opportunity to step into the roles of major
            technology companies and policy institutions. Delegations presented
            organization perspectives, engaged in structured debate, negotiated
            with peers, and drafted resolutions for contemporary digital
            challenges.
          </p>

          <ol className="cs-notes">
            <li>
              <span className="cs-meta cs-index">08:15 AM</span>
              <h3>Roll call &amp; opening debate</h3>
              <p>
                Delegates answered for organisations including Google DeepMind,
                Apple, RBI and MEITY. Through research-backed presentations and
                structured debate, they put forward positions and questioned one
                another’s proposals on real-world digital issues.
              </p>
            </li>
            <li>
              <span className="cs-meta cs-index">12:00 – 01:00 PM</span>
              <h3>Caucus &amp; negotiation</h3>
              <p>
                Over lunch, delegations stepped outside formal procedure to
                build alliances, negotiate priorities and exchange ideas on
                responsible AI, privacy and governance before shaping joint
                solutions.
              </p>
            </li>
            <li>
              <span className="cs-meta cs-index">By 02:00 PM</span>
              <h3>Draft resolutions</h3>
              <p>
                Teams submitted and presented their draft resolutions to the
                floor. Delegates debated amendments collaboratively before
                putting the resolution to a formal vote ahead of the awards.
              </p>
            </li>
          </ol>

          <div className="cs-outcome">
            <div className="cs-slip">
              <strong>Resolution</strong>{' '}
              <strong className="cs-stamp">Passed</strong>
            </div>
          </div>

          <div className="cs-highlights">
            <div className="cs-highlight-col">
              <p className="cs-meta cs-index">Best moments</p>
              <p>
                Lively debates on AI and emerging technology, confident student
                presentations, candid exchange of viewpoints, and strong
                teamwork tackling real-world technological challenges.
              </p>
            </div>
            <div className="cs-highlight-col">
              <p className="cs-meta cs-index">What students learned</p>
              <p>
                Practical insight into artificial intelligence, cybersecurity,
                data privacy, data sovereignty and digital rights — alongside
                sharp communication, research, critical thinking and teamwork
                skills.
              </p>
            </div>
          </div>
        </section>

        <CyberSabha2Awards />

        <CyberSabha2Gallery />

        <footer
          className="cs-credits-section"
          id="cs-credits"
          aria-labelledby="cs-credits-heading"
        >
          <div className="cs-heading">
            <span className="cs-meta cs-index">[ 04 ]</span>
            <h2 id="cs-credits-heading">On the record</h2>
          </div>

          <div className="cs-credits-grid">
            <div className="cs-credit-block">
              <p className="cs-meta cs-index">Organised by</p>
              <p className="cs-credit-lead">
                <strong>Design Society (DESOC)</strong>
                <br />
                Department of Computer Science &amp; Design
                <br />
                K. K. Wagh Institute of Engineering Education and Research,
                Nashik
              </p>
              <p className="cs-credit-note">
                CyberSabha 2.0 gave students an open forum to examine the role
                of technology in society and the importance of responsible
                innovation.
              </p>
            </div>

            <div className="cs-credit-block">
              <p className="cs-meta cs-index">Special guests &amp; officials</p>
              <dl className="cs-credit-list">
                <div>
                  <dt className="cs-meta">Judge</dt>
                  <dd>
                    <strong>Prof. S. A. Tiwari</strong>
                  </dd>
                </div>
                <div>
                  <dt className="cs-meta">Moderators</dt>
                  <dd>
                    <strong>Soham Penshanwar</strong>
                    <br />
                    <strong>Shubham Chaudhari</strong>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="cs-credit-block">
              <p className="cs-meta cs-index">Event coordinators</p>
              <dl className="cs-credit-list">
                <div>
                  <dt className="cs-meta">Faculty Coordinator</dt>
                  <dd>
                    <strong>Prof. M. C. Pawar</strong>
                  </dd>
                </div>
                <div>
                  <dt className="cs-meta">Student Coordinator</dt>
                  <dd>
                    <strong>Ms. Ishani Murkewar</strong>
                    <span className="cs-credit-role">DESOC President</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="cs-colophon cs-meta">
            <span>51 delegates &nbsp; / &nbsp; 7 October 2026</span>
            <a href="#cs-top">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </article>
  );
}
