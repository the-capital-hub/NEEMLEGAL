import PageHero from "../../components/PageHero/PageHero";
import { Link } from "react-router-dom";
import "./Page.css";
export default function AttorneyProfile() {
  return (
    <>
      <PageHero
        eyebrow="ADVOCATE · NEEM LEGAL"
        title={
          <>
            Adv. SHOBHA.H.K
            <br />
            <span>Bengaluru, Karnataka</span>
          </>
        }
        copy="Advocate practising in Bengaluru, Karnataka, with professional interests across civil, criminal, property, family, commercial, documentation and litigation-related matters."
      />
      <section className="attorney-profile section">
        <div className="container">
          <div className="attorney-profile-grid">
            <div className="attorney-profile-content">
              <div className="eyebrow">PROFESSIONAL PROFILE</div>
              <h2 className="display section-title">
                Adv. SHOBHA.H.K
                <br />
                <span>NEEM LEGAL</span>
              </h2>
              <p className="section-copy">
                Adv. SHOBHA.H.K is an Advocate practising in Bengaluru,
                Karnataka. Her practice involves assisting clients with legal
                documentation, property document examination, title
                verification, legal notices, agreements, pleadings and other
                legal requirements, subject to the nature and circumstances of
                each matter.
              </p>
              <div className="attorney-facts">
                <div>
                  <span>01</span>
                  <small>Designation</small>
                  <strong>Advocate</strong>
                </div>
                <div>
                  <span>02</span>
                  <small>Firm</small>
                  <strong>NEEM LEGAL</strong>
                </div>
                <div>
                  <span>03</span>
                  <small>Place of Practice</small>
                  <strong>Bengaluru, Karnataka</strong>
                </div>
              </div>
              <Link to="/consultation" className="signature-button">
                Book a Consultation ↗
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
