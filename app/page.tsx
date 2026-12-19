import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import Demo from "@/components/Demo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bidlyra | AI tender assistant for small businesses",
  description: "Bidlyra finds government tenders that fit your business, checks if you are eligible and prepares the bid papers.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Bidlyra | AI tender assistant for small businesses",
    description: "Bidlyra finds government tenders that fit your business, checks if you are eligible and prepares the bid papers.",
    type: "website",
    url: "/",
    images: [
      "/assets/img/share.png"
    ]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function Home() {
  return (
    <>
      <section className="hero ">
        <div className="wrap">
          <div className="copy">
            <h1>Bid for the tenders you can actually win</h1>
            <p className="lead">Bidlyra reads long tender documents for you. It tells you in minutes whether you qualify, what is missing and what to submit.</p>
            <div className="btns"><a className="btn" href="#try">Check your eligibility</a><Link className="btn line" href="/contact">Get early access</Link></div>
          </div>
          <div className="art">
            <svg viewBox="30 20 600 600" role="img" aria-label="A tender notice with an eligibility checklist and a round stamp reading Good fit">
              <g transform="rotate(-7 320 320)">
                <rect x="96" y="70" width="430" height="520" rx="6" fill="#17140d" opacity=".18"></rect>
                <rect x="84" y="56" width="430" height="520" rx="6" fill="#e98fb0"></rect>
              </g>
              <g transform="rotate(4 320 320)">
                <rect x="132" y="62" width="430" height="520" rx="6" fill="#17140d" opacity=".2"></rect>
                <rect x="120" y="50" width="430" height="520" rx="6" fill="#fff"></rect>
                <path d="M490 50h54a6 6 0 0 1 6 6v54z" fill="#17140d" opacity=".12"></path>
                <path d="M490 50v54a6 6 0 0 0 6 6h54z" fill="#e9e6f8"></path>
                <g fill="#17140d">
                  <text x="152" y="102" fontSize="17" fontWeight="600">Tender notice</text>
                  <text x="152" y="140" fontSize="27" fontWeight="700">Supply of LED street</text>
                  <text x="152" y="172" fontSize="27" fontWeight="700">lights, 400 units</text>
                </g>
                <path d="M152 196h366" stroke="#17140d" strokeWidth="2"></path>
                <g fontSize="18" fill="#17140d">
                  <text x="152" y="230">Closes in</text>
                  <text x="152" y="260" fontWeight="700" fontSize="24">12 days</text>
                  <text x="292" y="230">Value</text>
                  <text x="292" y="260" fontWeight="700" fontSize="24">₹38 lakh</text>
                  <text x="430" y="230">EMD</text>
                  <text x="430" y="260" fontWeight="700" fontSize="24">₹76,000</text>
                </g>
                <path d="M152 284h366" stroke="#17140d" strokeWidth="2"></path>
                <g fontSize="19" fill="#17140d">
                  <text x="196" y="325">Turnover above ₹20 lakh</text>
                  <text x="196" y="367">3 years in business</text>
                  <text x="196" y="409">One similar order done</text>
                  <text x="196" y="451">BIS certificate for lights</text>
                </g>
                <g fill="#4a2fd0">
                  <rect x="152" y="306" width="26" height="26" rx="5"></rect>
                  <rect x="152" y="348" width="26" height="26" rx="5"></rect>
                  <rect x="152" y="390" width="26" height="26" rx="5"></rect>
                </g>
                <rect x="154" y="434" width="22" height="22" rx="4" fill="none" stroke="#c9302c" strokeWidth="4"></rect>
                <path d="m158 319 6 7 11-13M158 361l6 7 11-13M158 403l6 7 11-13" stroke="#fff" strokeWidth="3.5" fill="none"></path>
                <rect x="152" y="490" width="216" height="44" rx="8" fill="#17140d"></rect>
                <text x="260" y="518" fontSize="18" fontWeight="600" fill="#fff" textAnchor="middle">1 document missing</text>
              </g>
              <g transform="rotate(-14 500 470)" fill="none" stroke="#4a2fd0">
                <circle cx="500" cy="470" r="92" strokeWidth="8" fill="#fff" fillOpacity=".72"></circle>
                <circle cx="500" cy="470" r="74" strokeWidth="3"></circle>
                <text x="500" y="480" textAnchor="middle" fontSize="29" fontWeight="800" fill="#4a2fd0" stroke="none">Good fit</text>
                <path d="M448 440h104M448 500h104" strokeWidth="3"></path>
              </g>
            </svg>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>Good suppliers lose on paperwork</h2>
            <p className="lead">Many small firms never bid, or bid and get rejected for a missing page.</p>
          </div>
          <div className="cols">
            <div>
              <h3>Too many portals</h3>
              <p>Tenders sit on GeM, state portals and department sites. Checking them all takes hours every week.</p>
            </div>
            <div>
              <h3>Too many pages</h3>
              <p>One tender can run past a hundred pages, with the key condition hidden in an annexure.</p>
            </div>
            <div>
              <h3>Too little time</h3>
              <p>By the time the papers are ready, the last date has passed.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="band brand" id="try">
        <div className="wrap">
          <div className="head">
            <h2>Would you qualify?</h2>
            <p className="lead">Move the sliders to match your firm. The sample tender updates as you go.</p>
          </div>
          <Demo />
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
            <div><Link className="btn" href="/product">See the full product</Link></div>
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
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap">
          <div className="head">
            <h2>From notice to submission</h2>
            <p className="lead">You stay in charge. Bidlyra does the reading and the typing.</p>
          </div>
          <ol className="steps" style={{ margin: "0", padding: "0", listStyle: "none" }}>
            <li>
              <h3>Tell us what you supply</h3>
              <p>Add your products, certificates, turnover and the areas you serve.</p>
            </li>
            <li>
              <h3>Get matched tenders</h3>
              <p>A short list each morning, with the reason each one fits.</p>
            </li>
            <li>
              <h3>Check and decide</h3>
              <p>See conditions met, conditions missed and the risk points.</p>
            </li>
            <li>
              <h3>Prepare the bid</h3>
              <p>Forms filled, papers sorted in order and a checklist before you upload.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>Your bids, dates and papers in one place</h2>
            <p className="lead">No more last dates written on the office wall.</p>
          </div>
          <div className="dash">
            <div className="dbar"><span className="logo"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 307 64" role="img" aria-label="Bidlyra">
                  <path fill="var(--ink)" d="M10 6h26a13 13 0 0 1 9.500 22H10z"></path>
                  <path fill="var(--accent)" d="M10 32h30a13.500 13.500 0 0 1 0 27H10z"></path>
                  <path d="m20 45 7 7 13-13" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path fill="var(--ink)" transform="translate(78 52)" d="M4.6 0V-40.1H33.2Q36.4 -40.1 38.9 -38.8Q41.5 -37.6 43 -35.4Q44.5 -33.2 44.5 -30.2Q44.5 -27.6 43.6 -25.7Q42.7 -23.9 41.2 -22.7Q39.6 -21.5 37.7 -21V-20.7Q39.9 -20.3 41.7 -19Q43.5 -17.8 44.5 -15.8Q45.6 -13.8 45.6 -10.8Q45.6 -7.4 43.9 -5Q42.3 -2.5 39.5 -1.3Q36.8 0 33.4 0ZM15.8 -8.2H30Q31.8 -8.2 33 -9.3Q34.2 -10.4 34.2 -12.6Q34.2 -13.7 33.7 -14.6Q33.2 -15.6 32.2 -16.1Q31.2 -16.6 29.8 -16.6H15.8ZM15.8 -24.2H29Q30.4 -24.2 31.3 -24.7Q32.2 -25.2 32.7 -26.1Q33.2 -27 33.2 -28.3Q33.2 -30.1 32 -31.1Q30.9 -32.1 29.2 -32.1H15.8ZM51.9 -34.9V-42.2H62V-34.9ZM51.9 0V-30.7H62V0ZM82.4 0.7Q78.1 0.7 74.8 -1Q71.6 -2.8 69.8 -6.3Q68 -9.9 68 -15.4Q68 -20.9 69.8 -24.4Q71.6 -28 74.8 -29.7Q78 -31.4 82.1 -31.4Q84.1 -31.4 85.9 -31Q87.8 -30.6 89.4 -29.7Q90.9 -28.8 92 -27.4H92.4V-42.2H102.6V0H94.3L93.5 -4.5H93.1Q91.2 -1.7 88.4 -0.5Q85.6 0.7 82.4 0.7ZM85.4 -7Q87.8 -7 89.4 -8Q91 -9 91.7 -10.8Q92.5 -12.5 92.5 -14.9V-15.8Q92.5 -17.6 92.1 -19Q91.6 -20.5 90.8 -21.5Q89.9 -22.6 88.5 -23.1Q87.2 -23.7 85.4 -23.7Q82.9 -23.7 81.4 -22.8Q79.8 -21.9 79.1 -20.2Q78.3 -18.5 78.3 -16.1V-14.6Q78.3 -12.2 79.1 -10.5Q79.8 -8.8 81.4 -7.9Q82.9 -7 85.4 -7ZM110 0V-42.2H120.1V0ZM132.6 11.7Q130.6 11.7 129 11.4Q127.4 11.1 126.5 10.8V4.6H130.9Q132.9 4.6 134.2 3.9Q135.5 3.3 136.2 2.2Q137 1.2 137.5 0L124 -30.7H134.9L140.1 -16.9Q140.5 -16 141 -14.5Q141.5 -13.1 142 -11.6Q142.5 -10.1 142.8 -9H143.3Q143.5 -9.6 143.7 -10.6Q144 -11.6 144.4 -12.8Q144.8 -13.9 145.2 -15Q145.6 -16.1 145.8 -17L150.5 -30.7H160.9L149.1 -1.9Q147.8 1 146.5 3.4Q145.1 5.9 143.2 7.8Q141.4 9.7 138.8 10.7Q136.2 11.7 132.6 11.7ZM164.7 0V-30.7H173L173.7 -25.8H174.1Q174.9 -27.5 176.1 -28.8Q177.4 -30.1 179 -30.8Q180.6 -31.5 182.6 -31.5Q183.7 -31.5 184.6 -31.3Q185.6 -31.1 186.3 -30.8V-22.4H182.2Q180.3 -22.4 178.9 -21.8Q177.5 -21.3 176.6 -20.2Q175.7 -19.1 175.3 -17.7Q174.8 -16.2 174.8 -14.5V0ZM200.6 0.7Q198.3 0.7 196.2 0.3Q194 -0.1 192.3 -1.1Q190.7 -2.1 189.7 -3.8Q188.8 -5.5 188.8 -8.2Q188.8 -11.7 190.5 -13.8Q192.2 -15.9 195.3 -17Q198.4 -18.1 202.8 -18.4Q207.1 -18.8 212.4 -18.8V-20.3Q212.4 -21.8 211.7 -22.8Q211 -23.8 209.7 -24.2Q208.3 -24.7 206.2 -24.7Q204.5 -24.7 203.1 -24.4Q201.7 -24.1 200.8 -23.4Q200 -22.8 200 -21.8V-21.3H189.9Q189.9 -21.6 189.9 -21.8Q189.8 -22 189.8 -22.3Q189.8 -25 191.8 -27.1Q193.7 -29.1 197.4 -30.3Q201.1 -31.4 206.5 -31.4Q211.5 -31.4 215.1 -30.4Q218.7 -29.4 220.6 -27.2Q222.6 -25 222.6 -21.4V-8.6Q222.6 -7.6 223.1 -7Q223.6 -6.4 224.5 -6.4H227V-0.4Q226.3 -0 224.7 0.3Q223.1 0.7 221.2 0.7Q218.7 0.7 217.1 0.2Q215.5 -0.4 214.6 -1.3Q213.7 -2.3 213.3 -3.5H212.9Q211.5 -2.3 209.7 -1.3Q207.9 -0.3 205.7 0.2Q203.4 0.7 200.6 0.7ZM203.9 -6Q205.3 -6 206.8 -6.4Q208.3 -6.7 209.6 -7.4Q210.8 -8.1 211.6 -9.1Q212.4 -10.2 212.4 -11.5V-13.4Q207.9 -13.4 204.9 -13Q201.9 -12.5 200.4 -11.5Q198.9 -10.6 198.9 -9Q198.9 -7.9 199.6 -7.2Q200.3 -6.5 201.5 -6.3Q202.6 -6 203.9 -6Z"></path>
                </svg></span><span>Shreeji Electricals · December</span></div>
            <div className="dm">
              <div className="kp">
                <div><span>New matches</span><b>18</b></div>
                <div><span>Worth bidding</span><b>6</b></div>
                <div><span>In progress</span><b>3</b></div>
                <div><span>Closing in 10 days</span><b>2</b></div>
              </div>
              <div className="dg">
                <div>
                  <h3>Matches by category</h3>
                  <div className="chart">
                    <div className="hi"><span>7</span><i style={{ height: "120px" }}></i><span>Lights</span></div>
                    <div><span>5</span><i style={{ height: "86px" }}></i><span>Cable</span></div>
                    <div><span>3</span><i style={{ height: "51px" }}></i><span>Panels</span></div>
                    <div><span>2</span><i style={{ height: "34px" }}></i><span>Pumps</span></div>
                    <div><span>1</span><i style={{ height: "17px" }}></i><span>Fans</span></div>
                  </div>
                </div>
                <div>
                  <h3>Bids in progress</h3>
                  <div className="scroll">
                    <table>
                      <tbody>
                        <tr>
                          <th>Tender</th>
                          <th>Closes</th>
                          <th>Status</th>
                        </tr>
                        <tr>
                          <td>LED street lights, 400 units</td>
                          <td>31 Dec</td>
                          <td><span className="tag bad">1 paper missing</span></td>
                        </tr>
                        <tr>
                          <td>Cable supply, 2 km</td>
                          <td>24 Dec</td>
                          <td><span className="tag ok">Ready to submit</span></td>
                        </tr>
                        <tr>
                          <td>Panel repair, 3 sites</td>
                          <td>28 Dec</td>
                          <td><span className="tag mid">Pricing</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="small sample">Product preview with sample data.</p>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap">
          <div className="head">
            <h2>For firms that do good work and hate paperwork</h2>
          </div>
          <div className="wl"><Link href="/solutions#suppliers"><h3>MSME suppliers</h3>
              <p>Find orders beyond your regular buyers.</p></Link><Link href="/solutions#contractors"><h3>Contractors</h3>
              <p>Choose the right work, not all the work.</p></Link><Link href="/solutions#services"><h3>Service firms</h3>
              <p>Security, housekeeping, IT and staffing.</p></Link><Link href="/solutions#consultants"><h3>Tender consultants</h3>
              <p>Serve more clients with the same team.</p></Link></div>
        </div>
      </section>
      <section className="band ">
        <div className="wrap faq">
          <h2>Questions people ask first</h2>
          <div>
            <details open>
              <summary>Is Bidlyra a government website?</summary>
              <p>No. Bidlyra is an independent private product. It isn't connected to GeM or any government department.</p>
            </details>
            <details>
              <summary>Do you submit the bid for me?</summary>
              <p>No. You upload and sign it on the official portal with your own login. We never ask for your portal password or digital signature.</p>
            </details>
            <details>
              <summary>Can I trust the summary?</summary>
              <p>Each point shows its page number so you can check it. For the final bid, read the original conditions too.</p>
            </details>
            <details>
              <summary>Which languages does it read?</summary>
              <p>We are starting with English and Hindi tenders, with Gujarati next.</p>
            </details>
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
