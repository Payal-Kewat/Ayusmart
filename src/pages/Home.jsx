import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import HeroSlideshow from '../components/HeroSlideshow'
import { products } from '../data/products'
import './Home.css'

const featuredIds = ['1', '3', '6', '5']

export default function Home() {
  const featured = products.filter(p => featuredIds.includes(p.id))

  return (
    <div className="home">
      <HeroSlideshow />

      <section className="section why-choose">
        <div className="container">
          <div className="section-heading">
            <h2>Why Choose Ayusmart</h2>
            <p>Trusted by thousands for authentic Ayurvedic care</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🌿</span>
              <h3>100% Natural</h3>
              <p>Pure, authentic Ayurvedic ingredients</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">☯</span>
              <h3>Holistic Wellness</h3>
              <p>Complete mind-body-spirit balance</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">✓</span>
              <h3>Quality Assured</h3>
              <p>Certified and tested products</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">👩‍⚕️</span>
              <h3>Expert Guidance</h3>
              <p>Free consultations with practitioners</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section featured">
        <div className="container">
          <div className="section-heading">
            <h2>Featured Products</h2>
            <p>Traditional remedies for modern wellness</p>
          </div>
          <div className="products-grid">
            {featured.map(p => (
              <ProductCard key={p.id} product={p} compact />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/products" className="btn btn-primary">View All Products</Link>
          </div>
        </div>
      </section>

      <section className="section consultation-cta">
        <div className="container consultation-cta-inner">
          <h2>Free Ayurvedic Consultation</h2>
          <p>Get personalized health advice from experienced Ayurvedic practitioners</p>
          <Link to="/consultation" className="btn btn-forest">Book Consultation</Link>
        </div>
      </section>

      <section className="section testimonials">
        <div className="container">
          <div className="section-heading">
            <h2>What Our Customers Say</h2>
            <p>Real experiences from the Ayusmart community</p>
          </div>
          <div className="testimonials-grid">
            <blockquote className="testimonial">
              <p>“The Ashwagandha has genuinely helped my stress and sleep. Authentic and effective.”</p>
              <cite>— Priya M.</cite>
            </blockquote>
            <blockquote className="testimonial">
              <p>“Kumkumadi serum gave my skin a glow I hadn’t seen in years. Worth every rupee.”</p>
              <cite>— Anjali K.</cite>
            </blockquote>
            <blockquote className="testimonial">
              <p>“Free consultation helped me choose the right herbs. Very professional team.”</p>
              <cite>— Ravi S.</cite>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section affiliate-cta">
        <div className="container affiliate-cta-inner">
          <h2>Join Our Affiliate Program</h2>
          <p>Earn cashback by sharing Ayusmart products with your network. Every customer gets a unique code!</p>
          <ul>
            <li>50% wallet deduction (max allowed) on all purchases</li>
            <li>100% cashback on the amount you pay (excluding wallet) on all purchases</li>
            <li>Earn transferable cash rewards for every referral sale</li>
          </ul>
          <Link to="/health-wealth" className="btn btn-primary">Get Started</Link>
        </div>
      </section>
    </div>
  )
}
