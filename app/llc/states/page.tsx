import ErrorBoundary from '../../../components/ErrorBoundary';
import QRNavbar from '../../../components/QRNavbar';
import QRFooter from '../../../components/QRFooter';
import Link from 'next/link';

// Complete state fees data
const allStates = [
  { state: "Alabama", fee: "$200", processing: "2-3 weeks", description: "Business-friendly state with moderate fees" },
  { state: "Alaska", fee: "$250", processing: "3-4 weeks", description: "Higher fees but fewer ongoing requirements" },
  { state: "Arizona", fee: "$50", processing: "1-2 weeks", description: "Low filing fee and fast processing" },
  { state: "Arkansas", fee: "$45", processing: "2-3 weeks", description: "One of the lowest filing fees in the US" },
  { state: "California", fee: "$70", processing: "2-3 weeks", description: "Low filing fee but high annual franchise tax" },
  { state: "Colorado", fee: "$50", processing: "1-2 weeks", description: "Affordable filing with efficient processing" },
  { state: "Connecticut", fee: "$120", processing: "2-3 weeks", description: "Moderate fees with standard processing" },
  { state: "Delaware", fee: "$90", processing: "1-2 weeks", description: "Premier business state with advanced corporate laws" },
  { state: "Florida", fee: "$125", processing: "1-2 weeks", description: "No personal income tax and business-friendly" },
  { state: "Georgia", fee: "$100", processing: "1-2 weeks", description: "Growing business hub with reasonable fees" },
  { state: "Hawaii", fee: "$50", processing: "3-4 weeks", description: "Low fee but slower processing times" },
  { state: "Idaho", fee: "$100", processing: "2-3 weeks", description: "Moderate fees with standard processing" },
  { state: "Illinois", fee: "$150", processing: "2-3 weeks", description: "Higher fees but major business center" },
  { state: "Indiana", fee: "$95", processing: "2-3 weeks", description: "Reasonable fees with good business climate" },
  { state: "Iowa", fee: "$50", processing: "2-3 weeks", description: "Low filing fee and business-friendly policies" },
  { state: "Kansas", fee: "$165", processing: "2-3 weeks", description: "Moderate fees with standard processing" },
  { state: "Kentucky", fee: "$40", processing: "2-3 weeks", description: "Very low filing fee" },
  { state: "Louisiana", fee: "$100", processing: "2-3 weeks", description: "Moderate fees with unique legal system" },
  { state: "Maine", fee: "$175", processing: "2-3 weeks", description: "Higher fees but good business environment" },
  { state: "Maryland", fee: "$100", processing: "2-3 weeks", description: "Moderate fees near major markets" },
  { state: "Massachusetts", fee: "$500", processing: "2-3 weeks", description: "High fees but prime business location" },
  { state: "Michigan", fee: "$50", processing: "2-3 weeks", description: "Low filing fee and improving business climate" },
  { state: "Minnesota", fee: "$135", processing: "2-3 weeks", description: "Moderate fees with good infrastructure" },
  { state: "Mississippi", fee: "$50", processing: "2-3 weeks", description: "Low fees and business-friendly policies" },
  { state: "Missouri", fee: "$50", processing: "2-3 weeks", description: "Low filing fee in central location" },
  { state: "Montana", fee: "$35", processing: "2-3 weeks", description: "Lowest filing fee in the US" },
  { state: "Nebraska", fee: "$100", processing: "2-3 weeks", description: "Moderate fees with standard processing" },
  { state: "Nevada", fee: "$75", processing: "1-2 weeks", description: "No corporate income tax and privacy protection" },
  { state: "New Hampshire", fee: "$100", processing: "2-3 weeks", description: "No personal income tax or sales tax" },
  { state: "New Jersey", fee: "$125", processing: "2-3 weeks", description: "Moderate fees near major markets" },
  { state: "New Mexico", fee: "$50", processing: "2-3 weeks", description: "Low fees and growing business sector" },
  { state: "New York", fee: "$200", processing: "2-3 weeks", description: "Higher fees but premier business location" },
  { state: "North Carolina", fee: "$125", processing: "2-3 weeks", description: "Moderate fees with strong economy" },
  { state: "North Dakota", fee: "$135", processing: "2-3 weeks", description: "Moderate fees with energy sector growth" },
  { state: "Ohio", fee: "$99", processing: "2-3 weeks", description: "Reasonable fees with diverse economy" },
  { state: "Oklahoma", fee: "$100", processing: "2-3 weeks", description: "Moderate fees with energy sector focus" },
  { state: "Oregon", fee: "$100", processing: "2-3 weeks", description: "No sales tax and tech-friendly environment" },
  { state: "Pennsylvania", fee: "$125", processing: "2-3 weeks", description: "Moderate fees in major economic region" },
  { state: "Rhode Island", fee: "$150", processing: "2-3 weeks", description: "Higher fees but small business friendly" },
  { state: "South Carolina", fee: "$110", processing: "2-3 weeks", description: "Moderate fees with growing economy" },
  { state: "South Dakota", fee: "$150", processing: "2-3 weeks", description: "No personal income tax or corporate tax" },
  { state: "Tennessee", fee: "$300", processing: "2-3 weeks", description: "Higher fees but no personal income tax" },
  { state: "Texas", fee: "$300", processing: "2-3 weeks", description: "Higher fees but major business hub, no income tax" },
  { state: "Utah", fee: "$70", processing: "2-3 weeks", description: "Low fees with business-friendly environment" },
  { state: "Vermont", fee: "$125", processing: "2-3 weeks", description: "Moderate fees with small business focus" },
  { state: "Virginia", fee: "$100", processing: "2-3 weeks", description: "Moderate fees near Washington DC" },
  { state: "Washington", fee: "$200", processing: "2-3 weeks", description: "No personal income tax, tech hub" },
  { state: "West Virginia", fee: "$100", processing: "2-3 weeks", description: "Moderate fees with improving business climate" },
  { state: "Wisconsin", fee: "$130", processing: "2-3 weeks", description: "Moderate fees with diverse economy" },
  { state: "Wyoming", fee: "$100", processing: "1-2 weeks", description: "Business-friendly with strong privacy protection" }
];

export default function LLCStatesPage() {
  return (
    <ErrorBoundary>
      <div className="llc-states-page">
        <QRNavbar />
        
        <div className="states-hero">
          <div className="container">
            <h1>LLC Filing Fees by State</h1>
            <p>Compare filing fees, processing times, and benefits for all 50 US states</p>
            <div className="hero-stats">
              <div className="stat">
                <span className="number">50</span>
                <span className="label">States Available</span>
              </div>
              <div className="stat">
                <span className="number">$35-$500</span>
                <span className="label">Filing Fee Range</span>
              </div>
              <div className="stat">
                <span className="number">1-4</span>
                <span className="label">Weeks Processing</span>
              </div>
            </div>
          </div>
        </div>

        <div className="states-content">
          <div className="container">
            <div className="states-grid">
              {allStates.map((state, index) => (
                <div className="state-detail-card" key={index}>
                  <div className="state-header">
                    <h3>{state.state}</h3>
                    <div className="state-fee">{state.fee}</div>
                  </div>
                  <div className="state-info">
                    <div className="processing-time">
                      <strong>Processing:</strong> {state.processing}
                    </div>
                    <p className="state-description">{state.description}</p>
                  </div>
                  <Link href="/llc/order" className="select-state-btn">
                    Form LLC in {state.state}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="states-comparison">
          <div className="container">
            <h2>Popular State Comparison</h2>
            <div className="comparison-table">
              <div className="table-header">
                <div>State</div>
                <div>Filing Fee</div>
                <div>Annual Fee</div>
                <div>Processing</div>
                <div>Income Tax</div>
                <div>Benefits</div>
              </div>
              
              <div className="table-row">
                <div className="state-name">Delaware</div>
                <div>$90</div>
                <div>$300</div>
                <div>1-2 weeks</div>
                <div>Yes</div>
                <div>Premier corporate laws</div>
              </div>
              
              <div className="table-row">
                <div className="state-name">Wyoming</div>
                <div>$100</div>
                <div>$50</div>
                <div>1-2 weeks</div>
                <div>No</div>
                <div>Privacy protection</div>
              </div>
              
              <div className="table-row">
                <div className="state-name">Nevada</div>
                <div>$75</div>
                <div>$150</div>
                <div>1-2 weeks</div>
                <div>No</div>
                <div>Asset protection</div>
              </div>
              
              <div className="table-row">
                <div className="state-name">Florida</div>
                <div>$125</div>
                <div>$138.75</div>
                <div>1-2 weeks</div>
                <div>No</div>
                <div>No personal income tax</div>
              </div>
              
              <div className="table-row">
                <div className="state-name">Texas</div>
                <div>$300</div>
                <div>$0</div>
                <div>2-3 weeks</div>
                <div>No</div>
                <div>Large market, no income tax</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="llc-cta">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Start Your LLC?</h2>
              <p>Join thousands of entrepreneurs who've successfully formed their LLCs with our expert guidance.</p>
              <div className="cta-buttons">
                <Link href="/llc/order" className="primary-btn cta-button">Start My LLC Now</Link>
                <Link href="/llc/contact" className="secondary-btn cta-button">Speak with Expert</Link>
              </div>
            </div>
          </div>
        </div>

        <QRFooter />
      </div>
    </ErrorBoundary>
  );
}
