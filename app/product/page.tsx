import LeadForm from "@/components/LeadForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product | Bidlyra",
  description: "Matching, checking and preparing tenders in one simple workspace.",
  alternates: {
    canonical: "/product"
  },
  openGraph: {
    title: "Product | Bidlyra",
    description: "Matching, checking and preparing tenders in one simple workspace.",
    type: "website",
    url: "/product",
    images: [
      "/assets/img/share.png"
    ]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function ProductPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <h1>Read less, bid better</h1>
          <p className="lead">Matching, checking and preparing tenders in one simple workspace.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap split flip">
          <div className="stackv">
            <h2>A hundred pages, cut to one</h2>
            <p className="lead">Bidlyra pulls out the points that decide a bid and shows the page each one came from.</p>
            <ul className="ticks">
              <li>Eligibility, dates, EMD and penalties up front</li>
              <li>Every point linked to its page</li>
              <li>Risky clauses marked in plain words</li>
            </ul>
          </div>
          <div>
            <div className="phone">
              <div className="screen">
                <div className="ph"><b>LED street lights</b><span>Summary of 118 pages</span></div>
                <div className="pb">
                  <span className="tag mid">You meet 3 of 4</span>
                  <div className="tile">
                    <div className="row"><span>Last date</span><b>31 Dec, 3 pm</b></div>
                    <div className="row"><span>EMD</span><b>₹76,000</b></div>
                    <div className="row"><span>Delivery</span><b>45 days</b></div>
                  </div>
                  <div className="tile"><b>Watch out</b><span>Penalty of 0.5% for each week of delay.</span><span className="small">Page 41, clause 12.3</span></div>
                  <div className="tile"><b>Missing</b><span>BIS certificate for the light fitting.</span><span className="small">Page 67, annexure C</span></div>
                  <div className="pbtn">Start this bid</div>
                </div>
              </div>
            </div>
            <p className="small sample" style={{ textAlign: "center" }}>Sample screen</p>
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap split">
          <div className="stackv">
            <h2>Tenders that come to you</h2>
            <p className="lead">Get a short list on WhatsApp each morning. Reply with a number to see more.</p>
            <ul className="ticks">
              <li>Matched to what you really supply</li>
              <li>Filter by value, state and department</li>
              <li>Reminder before the last date</li>
            </ul>
          </div>
          <div>
            <div className="phone">
              <div className="screen wa">
                <div className="ph"><b>Bidlyra</b><span>Tender alerts</span></div>
                <div className="pb">
                  <div className="msg">Good morning. 3 new tenders fit your firm.</div>
                  <div className="msg"><b>1.</b>{" "}LED street lights, 400 units<br />₹38 lakh · closes 31 Dec<br /><br /><b>2.</b>{" "}Cable supply, 2 km<br />₹9 lakh · closes 24 Dec<br /><br /><b>3.</b>{" "}Panel repair, 3 sites<br />₹6 lakh · closes 28 Dec</div>
                  <div className="msg me">1</div>
                  <div className="msg">You meet 3 of 4 main conditions. The BIS certificate is missing. Shall I save this tender?</div>
                  <div className="msg me">Yes</div>
                </div>
              </div>
            </div>
            <p className="small sample" style={{ textAlign: "center" }}>Sample screen</p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split flip">
          <div className="stackv">
            <h2>Papers sorted before you upload</h2>
            <p className="lead">Keep your certificates once. Bidlyra picks the right ones for each tender and fills the standard forms.</p>
            <ul className="ticks">
              <li>Warns you before a certificate expires</li>
              <li>Fills declarations with your details</li>
              <li>Final checklist in the order asked</li>
            </ul>
          </div>
          <div>
            <div className="phone">
              <div className="screen">
                <div className="ph"><b>Bid papers</b><span>Cable supply, 2 km</span></div>
                <div className="pb">
                  <div>
                    <div className="row"><span>Ready</span><b>7 of 8</b></div>
                    <div className="bar"><i style={{ width: "87%" }}></i></div>
                  </div>
                  <div className="tile">
                    <div className="row"><span>GST certificate</span><b>Added</b></div>
                    <div className="row"><span>Udyam certificate</span><b>Added</b></div>
                    <div className="row"><span>Turnover, 3 years</span><b>Added</b></div>
                    <div className="row"><span>Declaration form</span><b>Filled</b></div>
                  </div>
                  <div className="tile">
                    <div className="row"><span>Price bid</span><b>To do</b></div>
                    <span>Enter your rates. We check the totals.</span>
                  </div>
                  <span className="tag ok">GST certificate read: valid</span>
                  <div className="pbtn">Continue</div>
                </div>
              </div>
            </div>
            <p className="small sample" style={{ textAlign: "center" }}>Sample screen</p>
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap">
          <div className="head">
            <h2>Everything included</h2>
          </div>
          <div className="cols">
            <div>
              <h3>Tender matching</h3>
              <p>Matches by what the buyer needs, not only by keywords.</p>
            </div>
            <div>
              <h3>Go or skip advice</h3>
              <p>A clear view of conditions met and missed.</p>
            </div>
            <div>
              <h3>Clause finder</h3>
              <p>Ask a question and get the answer with its page number.</p>
            </div>
            <div>
              <h3>Document locker</h3>
              <p>Certificates in one place, with expiry reminders.</p>
            </div>
            <div>
              <h3>Form filling</h3>
              <p>Standard declarations and cover letters drafted from your profile.</p>
            </div>
            <div>
              <h3>Team tasks</h3>
              <p>Share the work between owner, accountant and engineer.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="band brand">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="stackv">
            <h2>Help with the work, not a shortcut</h2>
            <p className="lead">Public buying has rules, and Bidlyra keeps you inside them.</p>
          </div>
          <ul className="ticks">
            <li>You review and submit every bid yourself.</li>
            <li>We never fill in a fact you haven't confirmed.</li>
            <li>We can't influence a result, and we don't promise one.</li>
            <li>Corrections to a tender can come late, so always check the portal before you submit.</li>
          </ul>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>Start in an afternoon</h2>
            <p className="lead">Bring what you already have.</p>
          </div>
          <div className="cols">
            <div>
              <h3>Business details</h3>
              <p>GST number, Udyam certificate and what you supply.</p>
            </div>
            <div>
              <h3>Past work</h3>
              <p>Two or three completion certificates or purchase orders.</p>
            </div>
            <div>
              <h3>Your target</h3>
              <p>The states, departments and order sizes you want.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="band brand cta" id="access">
        <div className="wrap">
          <div className="stackv">
            <h2>Find your next order</h2>
            <p className="lead">Share your email and what you supply, and we'll set up your first matches.</p>
          </div>
          <div className="stackv">
            <LeadForm subject="Early access to Bidlyra" className="join">
              <input id="join1" type="email" name="Email" required placeholder="Your work email" aria-label="Your work email" autoComplete="email" /><button className="btn">Request access</button>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
