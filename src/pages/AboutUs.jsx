import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './AboutUs.css'

export default function AboutUs() {
  useEffect(() => {
    document.title = 'About Us – Ayusmart | CARE & CURE AYURLABS'
    return () => { document.title = 'Ayusmart – Natural Wellness Through Ayurveda' }
  }, [])

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container about-hero-inner">
          <p className="about-hero-brand">CARE & CURE AYURLABS</p>
          <h1 className="about-hero-title">About Us</h1>
          <p className="about-hero-tagline">Bridging Ancient Ayurvedic Wisdom with Modern Nutraceutical Science</p>
          <p className="about-hero-sub">For Fast, Effective Results That Transform Lives</p>
        </div>
      </section>

      {/* Welcome - with image */}
      <section className="section about-welcome">
        <div className="container">
          <div className="about-welcome-split">
            <div className="about-welcome-content">
              <div className="about-logo-block">
                <span className="about-logo-icon">☸</span>
                <h2>Ayusmart</h2>
              </div>
              <h3>Welcome to Ayusmart by CARE & CURE AYURLABS</h3>
              <p>CARE & CURE AYURLABS was born from a profound vision: to make authentic Ayurvedic wellness accessible to everyone while creating opportunities for financial empowerment. We are not just a company; we are a movement dedicated to transforming lives through the timeless wisdom of Ayurveda combined with cutting-edge nutraceutical science.</p>
              <p>Our flagship platform, Ayusmart, represents the perfect fusion of tradition and innovation—offering products that deliver fast, visible results within weeks while maintaining the holistic, root-cause approach that has made Ayurveda trusted for over 5,000 years.</p>
            </div>
            <div className="about-welcome-image-wrap">
              <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=85" alt="Wellness and balance" className="about-welcome-image" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section about-mission">
        <div className="container">
          <h2 className="about-section-title">Our Mission</h2>
          <div className="about-text-block">
            <p>To democratize authentic Ayurvedic wellness by making it accessible, affordable, and—most importantly—effective for everyone, regardless of their background or location.</p>
            <p>We are committed to creating sustainable income opportunities through our innovative affiliate program, empowering individuals to build financial independence while promoting holistic health. Our mission extends beyond selling products—we're building a community of wellness advocates who believe in the power of natural healing and shared prosperity.</p>
            <p>Through our unique Health & Wealth model, we ensure that every customer experiences both physical transformation and financial opportunity.</p>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="section about-vision">
        <div className="container">
          <h2 className="about-section-title">Our Vision</h2>
          <div className="about-text-block">
            <p>To become the world's leading platform that seamlessly bridges traditional Ayurvedic wisdom with modern e-commerce innovation and scientific validation.</p>
            <p>We envision a future where holistic wellness and financial empowerment go hand in hand, where every individual has access to authentic Ayurvedic products that deliver immediate relief and lasting results, along with the opportunity to build a sustainable income stream.</p>
            <p>Through our unique Health & Wealth ecosystem, we're creating a new paradigm in wellness commerce—one where customers don't just buy products, they invest in their health and their future prosperity.</p>
          </div>
        </div>
      </section>

      {/* Nutraceutical-Ayurvedic Revolution - image left, content right */}
      <section className="section about-revolution">
        <div className="container">
          <div className="section-heading">
            <h2>The Nutraceutical-Ayurvedic Revolution</h2>
            <p>The Secret Behind Our Fast, Effective Results</p>
          </div>
          <div className="about-revolution-split">
            <div className="about-revolution-image-wrap">
              <img src="/images/nutraceutical-ayurvedic.png" alt="Nutraceutical-Ayurvedic blend: herbs, science, and wellness" className="about-revolution-image" />
            </div>
            <div className="about-revolution-content">
              <p className="about-revolution-label">Nutraceutical-Ayurvedic Blend</p>
              <p className="about-revolution-lead">What sets CARE & CURE AYURLABS apart is our groundbreaking approach to product formulation. We've pioneered a unique methodology that combines:</p>
              <ul className="about-revolution-list">
                <li><span className="about-revolution-icon">🌿</span> <span className="about-revolution-list-text"><strong>Ancient Ayurvedic Formulations:</strong> Time-tested recipes passed down through generations, proven effective over 5,000+ years</span></li>
                <li><span className="about-revolution-icon">⚡</span> <span className="about-revolution-list-text"><strong>Modern Nutraceutical Science:</strong> Advanced bioavailability enhancement, standardized extracts, and scientifically validated dosages for rapid absorption</span></li>
                <li><span className="about-revolution-icon">✓</span> <span className="about-revolution-list-text"><strong>Fast, Visible Results:</strong> Unlike traditional Ayurvedic products that may take months, our formulations deliver noticeable benefits within 2–3 weeks</span></li>
              </ul>
            </div>
          </div>
          <div className="about-revolution-below">
            <h3 className="about-revolution-matters">Why This Revolutionary Blend Matters</h3>
            <p>Traditional Ayurvedic products are incredibly effective at addressing root causes, but they often require patience—sometimes 3–6 months to see significant results. Modern supplements work quickly but only mask symptoms without true healing.</p>
            <p>Our breakthrough: By enhancing Ayurvedic herbs with nutraceutical compounds that increase bioavailability and cellular absorption, we've created formulations that provide immediate relief within days while simultaneously working on the root cause for lasting transformation.</p>
            <div className="about-revolution-cards">
              <div className="about-rev-card">
                <span className="about-rev-card-icon">⚡</span>
                <h4>Immediate Relief</h4>
                <p>Feel the difference within days—enhanced absorption delivers fast symptom relief</p>
              </div>
              <div className="about-rev-card">
                <span className="about-rev-card-icon">🌿</span>
                <h4>Root Cause Healing</h4>
                <p>Ayurvedic wisdom addresses underlying imbalances for lasting wellness</p>
              </div>
              <div className="about-rev-card">
                <span className="about-rev-card-icon">✓</span>
                <h4>100% Natural</h4>
                <p>Pure botanical ingredients with no harmful chemicals or synthetic additives</p>
              </div>
            </div>
            <p className="about-revolution-closing">This revolutionary blend ensures you get the holistic, root-cause approach of Ayurveda with the speed and efficacy expected from modern supplements. It's the best of both worlds—tradition meets innovation for results you can feel fast and trust to last.</p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section about-story">
        <div className="container">
          <h2 className="about-section-title">Our Story: From Frustration to Innovation</h2>
          <div className="about-text-block">
            <p>CARE & CURE AYURLABS was founded by a team of passionate Ayurvedic practitioners, modern scientists, and wellness entrepreneurs who shared a common frustration: traditional Ayurvedic products were often slow to show results, while modern supplements lacked the holistic approach that addresses root causes.</p>
            <p>We asked ourselves: "What if we could combine the wisdom of 5,000-year-old Ayurvedic formulations with the precision of modern nutraceutical science?"</p>
            <p>After years of research and development, we created a proprietary methodology that extracts the most potent compounds from Ayurvedic herbs and combines them with bioavailability enhancers and synergistic nutraceuticals. The result? Products that work faster, more effectively, and more comprehensively than anything available in the market.</p>
            <p>But we didn't stop at creating exceptional products. We recognized that true wellness encompasses both physical health and financial security. That's why we built the Ayusmart platform with an integrated affiliate system that allows every customer to become a wellness entrepreneur.</p>
            <p>Today, thousands of satisfied customers are not only experiencing transformative health benefits—with noticeable improvements in energy, immunity, digestion, and overall vitality within weeks—but also building sustainable income streams by sharing products they genuinely believe in. This is the essence of our Health & Wealth philosophy: prosperity through wellness, wellness through community.</p>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className="section about-pillars">
        <div className="container">
          <div className="about-pillars-grid">
            <div className="about-pillar">
              <span className="about-pillar-icon">🌿</span>
              <h3>100% Natural Ingredients</h3>
              <p>We source the finest herbs and botanicals from certified organic farms, ensuring purity, potency, and sustainability in every product we create.</p>
            </div>
            <div className="about-pillar">
              <span className="about-pillar-icon">☯</span>
              <h3>Holistic Wellness</h3>
              <p>Our products address the root cause of health issues, promoting balance and harmony across body, mind, and spirit for lasting transformation.</p>
            </div>
            <div className="about-pillar">
              <span className="about-pillar-icon">👥</span>
              <h3>Community Empowerment</h3>
              <p>We empower our customers to become wellness advocates and entrepreneurs, creating a thriving community of health-conscious individuals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section about-values">
        <div className="container">
          <h2 className="about-section-title">Our Core Values</h2>
          <div className="about-values-grid">
            <div className="about-value">
              <h4>Authenticity</h4>
              <p>We stay true to traditional Ayurvedic principles while embracing modern scientific validation and innovation.</p>
            </div>
            <div className="about-value">
              <h4>Compassion</h4>
              <p>We care deeply about the health, well-being, and financial prosperity of our customers and community members.</p>
            </div>
            <div className="about-value">
              <h4>Excellence</h4>
              <p>We maintain the highest standards in product quality, customer service, and business practices at every level.</p>
            </div>
            <div className="about-value">
              <h4>Sustainability</h4>
              <p>We are committed to sustainable sourcing, eco-friendly packaging, and environmentally responsible practices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section about-cta">
        <div className="container about-cta-inner">
          <h2>Join the Ayusmart Revolution</h2>
          <p>Experience the perfect blend of ancient wisdom and modern science. Start your journey to holistic wellness and financial empowerment today.</p>
          <div className="about-cta-buttons">
            <Link to="/products" className="btn btn-primary">Explore Products</Link>
            <Link to="/health-wealth" className="btn btn-outline">Learn About Health & Wealth</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
