import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './HealthWealth.css'

export default function HealthWealth() {
  useEffect(() => {
    document.title = 'Health & Wealth – Ayusmart'
    return () => { document.title = 'Ayusmart – Natural Wellness Through Ayurveda' }
  }, [])

  return (
    <div className="health-wealth-page">
      {/* Hero */}
      <section className="hw-hero">
        <div className="container hw-hero-inner">
          <p className="hw-hero-brand">CARE & CURE AYURLABS</p>
          <h1 className="hw-hero-title">Health & Wealth</h1>
          <p className="hw-hero-tagline">A Revolutionary Concept That Transforms Lives</p>
          <p className="hw-hero-sub">
            Combining fast-acting Ayurvedic wellness with financial empowerment—because true prosperity includes both physical health and financial security
          </p>
          <div className="hw-hero-cta">
            <Link to="/products" className="btn btn-primary">Start Your Journey</Link>
            <Link to="/consultation" className="btn btn-outline">Free Consultation</Link>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section hw-section">
        <div className="container">
          <div className="hw-philosophy">
            <div className="hw-logo-block">
              <span className="hw-logo-icon">☸</span>
              <h2>Ayusmart</h2>
            </div>
            <h3>The Ayusmart Philosophy: Redefining Wellness</h3>
            <p className="hw-lead">
              At Ayusmart, we believe that true wellness is incomplete without financial security. What good is perfect health if you're constantly stressed about money? And what value does wealth hold if your health is deteriorating?
            </p>
            <p>
              That's why we created the <strong>Health & Wealth ecosystem</strong>—a revolutionary model that allows you to improve your physical well-being with fast, noticeable results while simultaneously building a sustainable income stream. It's not just about buying products; it's about joining a movement that transforms lives holistically.
            </p>
          </div>
        </div>
      </section>

      {/* Dual Benefit System */}
      <section className="section hw-dual">
        <div className="container">
          <div className="section-heading">
            <h2>The Dual Benefit System</h2>
          </div>
          <div className="hw-dual-grid">
            <div className="hw-dual-card hw-health">
              <h3>Health: Transform Your Well-Being Fast</h3>
              <p className="hw-dual-intro">Experience the transformative power of authentic Ayurvedic products enhanced with modern nutraceutical science. Our unique formulations deliver:</p>
              <ul>
                <li><strong>Fast, Visible Results:</strong> Unlike traditional Ayurvedic products that take months, our nutraceutical-enhanced formulations show noticeable benefits within 2–3 weeks—immediate relief you can feel</li>
                <li><strong>Root Cause Approach:</strong> Address underlying health issues rather than just symptoms, promoting lasting wellness and balance through holistic Ayurvedic principles</li>
                <li><strong>Scientific Enhancement:</strong> Advanced bioavailability technology ensures maximum absorption and efficacy—the perfect blend of tradition and innovation</li>
                <li><strong>100% Natural Ingredients:</strong> Pure, potent herbs and botanicals sourced from certified organic farms with no harmful chemicals</li>
                <li><strong>Free Expert Consultations:</strong> Get personalized guidance from experienced Ayurvedic practitioners at no additional cost</li>
              </ul>
            </div>
            <div className="hw-dual-card hw-wealth">
              <h3>Wealth: Build Financial Independence</h3>
              <p className="hw-dual-intro">Every customer automatically becomes an affiliate with unlimited earning potential. Our generous reward system includes:</p>
              <ul>
                <li><strong>100% Cashback on First Purchase:</strong> Get your entire first purchase amount back in your wallet—essentially try our products for free!</li>
                <li><strong>50% Wallet Savings:</strong> Use up to 50% of your wallet balance on future purchases, effectively getting products at half price forever</li>
                <li><strong>10% Commission on Referrals:</strong> Earn 10% commission on every purchase made by people you refer—passive income that grows with your network</li>
                <li><strong>Cash Payout Options:</strong> Request cash withdrawals anytime—your earnings are real money, not just store credit</li>
                <li><strong>Build a Livelihood:</strong> Turn wellness advocacy into a sustainable income stream—help others while helping yourself</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Science Behind - image left, text right */}
      <section className="section hw-science">
        <div className="container">
          <div className="section-heading">
            <h2>The Nutraceutical-Ayurvedic Revolution</h2>
            <p>The Secret Behind Our Fast, Effective Results</p>
          </div>
          <div className="hw-science-split">
            <div className="hw-science-image-wrap">
              <img
                src="/images/nutraceutical-ayurvedic.png"
                alt="Nutraceutical-Ayurvedic blend: natural herbs, scientific formulation, and wellness ingredients"
                className="hw-science-image"
              />
            </div>
            <div className="hw-science-content">
              <p className="hw-science-lead">
                What sets CARE & CURE AYURLABS apart is our groundbreaking approach to product formulation. We've pioneered a unique methodology that combines:
              </p>
              <ul className="hw-science-list">
                <li>
                  <span className="hw-science-list-icon" aria-hidden>🌿</span>
                  <span className="hw-science-list-text"><strong>Ancient Ayurvedic Formulations:</strong> Time-tested recipes passed down through generations, proven effective over 5,000+ years</span>
                </li>
                <li>
                  <span className="hw-science-list-icon" aria-hidden>⚡</span>
                  <span className="hw-science-list-text"><strong>Modern Nutraceutical Science:</strong> Advanced bioavailability enhancement, standardized extracts, and scientifically validated dosages for rapid absorption</span>
                </li>
                <li>
                  <span className="hw-science-list-icon" aria-hidden>✓</span>
                  <span className="hw-science-list-text"><strong>Fast, Visible Results:</strong> Unlike traditional Ayurvedic products that may take months, our formulations deliver noticeable benefits within 2–3 weeks</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="hw-science-below">
            <h3 className="hw-science-matters">Why This Revolutionary Blend Matters</h3>
            <div className="hw-science-grid">
              <div className="hw-science-card">
                <h4>Traditional Ayurvedic Wisdom</h4>
                <p>Based on 5,000+ years of proven formulations that address the root cause of health issues. These time-tested recipes have helped millions achieve holistic wellness through natural means.</p>
              </div>
              <div className="hw-science-card">
                <h4>Modern Nutraceutical Science</h4>
                <p>Enhanced with contemporary research on bioavailability, standardized extracts, and synergistic compounds. This ensures maximum absorption and faster, more noticeable results—often within the first week of use.</p>
              </div>
            </div>
            <p className="hw-science-result">
              <strong>The Result:</strong> Products that deliver the holistic, root-cause approach of Ayurveda with the speed and efficacy expected from modern supplements. You get immediate relief within days, lasting wellness transformation within weeks, and complete healing over time—not just temporary symptom relief.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works - 3 Steps */}
      <section className="section hw-steps">
        <div className="container">
          <div className="section-heading">
            <h2>How the Health & Wealth System Works</h2>
          </div>
          <div className="hw-steps-grid">
            <div className="hw-step">
              <span className="hw-step-num">Step 1</span>
              <h3>Purchase & Experience</h3>
              <p>Make your first purchase and receive 100% cashback in your wallet. Use the products and experience the transformative health benefits—feel the difference within days.</p>
            </div>
            <div className="hw-step">
              <span className="hw-step-num">Step 2</span>
              <h3>Share & Earn</h3>
              <p>Share your unique affiliate code with friends, family, and social networks. Earn 10% commission on every purchase they make—unlimited earning potential.</p>
            </div>
            <div className="hw-step">
              <span className="hw-step-num">Step 3</span>
              <h3>Grow & Prosper</h3>
              <p>Use 50% wallet balance on future purchases. Request cash payouts anytime. Build a sustainable income stream while maintaining optimal health.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sarah's Story */}
      <section className="section hw-story">
        <div className="container">
          <div className="section-heading">
            <h2>Real-World Example: Sarah's Success Story</h2>
          </div>
          <div className="hw-story-box">
            <p className="hw-story-intro"><strong>Sarah's Journey:</strong> Sarah purchased ₹5,000 worth of products for her digestive issues. Within one week, she noticed significant improvement in her symptoms. She received ₹5,000 cashback in her wallet. Excited about the fast results, she shared her affiliate code with 10 friends who each purchased ₹3,000 worth of products.</p>
            <div className="hw-story-stats">
              <div className="hw-stat">
                <span className="hw-stat-value">₹5,000</span>
                <span className="hw-stat-label">First Purchase Cashback</span>
              </div>
              <div className="hw-stat">
                <span className="hw-stat-value">₹3,000</span>
                <span className="hw-stat-label">Commission Earned (10% × ₹30,000)</span>
              </div>
              <div className="hw-stat hw-stat-total">
                <span className="hw-stat-value">₹8,000</span>
                <span className="hw-stat-label">Total Wallet Balance</span>
              </div>
            </div>
            <p className="hw-story-outro">
              Sarah can now use ₹4,000 (50% of ₹8,000) towards her next purchase, or request a cash payout. She continues to earn 10% on all future purchases made by her referrals. Within 3 months, Sarah built a passive income stream of <strong>₹15,000+ per month</strong> while maintaining her improved health!
            </p>
            <p className="hw-story-tagline">Health transformation + Financial empowerment = True prosperity</p>
          </div>
        </div>
      </section>

      {/* Why It Works */}
      <section className="section hw-why">
        <div className="container">
          <div className="section-heading">
            <h2>Why the Health & Wealth Model Works</h2>
          </div>
          <div className="hw-why-grid">
            <div className="hw-why-card">
              <span className="hw-why-icon">⚡</span>
              <h4>Fast Results</h4>
              <p>You experience noticeable health improvements within days, making it easy to share your genuine success story.</p>
            </div>
            <div className="hw-why-card">
              <span className="hw-why-icon">🎁</span>
              <h4>Generous Rewards</h4>
              <p>100% first purchase cashback and 10% ongoing commissions create real financial impact and motivation.</p>
            </div>
            <div className="hw-why-card">
              <span className="hw-why-icon">👥</span>
              <h4>Community Support</h4>
              <p>Join a thriving community of wellness advocates who support and inspire each other's success.</p>
            </div>
            <div className="hw-why-card">
              <span className="hw-why-icon">✓</span>
              <h4>No Risk</h4>
              <p>With 100% cashback on your first purchase, you have nothing to lose and everything to gain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section hw-cta">
        <div className="container hw-cta-inner">
          <h2>Ready to Transform Your Life?</h2>
          <p>Join thousands of satisfied customers who are experiencing better health with fast results and building wealth with Ayusmart</p>
          <p className="hw-cta-bullets">Start with 100% cashback on your first purchase. Feel the difference within days. Build a sustainable income stream. Achieve holistic wellness and financial freedom. It all begins with one simple step.</p>
          <div className="hw-cta-buttons">
            <Link to="/products" className="btn btn-primary">Shop Now & Get 100% Cashback</Link>
            <Link to="/health-wealth" className="btn btn-outline">Learn More About Health & Wealth</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
