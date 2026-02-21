import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './HeroSlideshow.css'

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1600&q=80',
    title: 'Natural Wellness Through Ayurveda',
    subtitle: 'Discover authentic Ayurvedic products for holistic health and natural healing',
    by: 'By CARE & CURE AYURLABS',
  },
  {
    image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=1600&q=80',
    title: 'Rooted in Nature, Backed by Science',
    subtitle: 'Traditional herbs meet modern nutraceutical excellence for fast, visible results',
    by: 'By CARE & CURE AYURLABS',
  },
  {
    image: 'https://images.unsplash.com/photo-1505751172876-928380283414?w=1600&q=80',
    title: 'Your Journey to Balance Starts Here',
    subtitle: 'Free expert consultations and 100% natural formulations for mind, body and spirit',
    by: 'By CARE & CURE AYURLABS',
  },
]

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length)
    }, 5000)
    return () => clearInterval(t)
  }, [])

  const slide = slides[current]

  return (
    <section className="hero-slideshow" aria-label="Hero slideshow">
      <div className="hero-slideshow__track">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`hero-slideshow__slide ${i === current ? 'hero-slideshow__slide--active' : ''}`}
            style={{ backgroundImage: `url(${s.image})` }}
            aria-hidden={i !== current}
          />
        ))}
      </div>
      <div className="hero-slideshow__overlay" />
      <div className="hero-slideshow__content">
        <p className="hero-slideshow__by">{slide.by}</p>
        <h1 className="hero-slideshow__title">{slide.title}</h1>
        <p className="hero-slideshow__subtitle">{slide.subtitle}</p>
        <div className="hero-slideshow__cta">
          <Link to="/products" className="btn btn-primary">Shop Products</Link>
          <Link to="/consultation" className="btn btn-outline">Free Consultation</Link>
        </div>
      </div>
      <button
        type="button"
        className="hero-slideshow__arrow hero-slideshow__arrow--prev"
        onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        type="button"
        className="hero-slideshow__arrow hero-slideshow__arrow--next"
        onClick={() => setCurrent((c) => (c + 1) % slides.length)}
        aria-label="Next slide"
      >
        ›
      </button>
      <div className="hero-slideshow__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`hero-slideshow__dot ${i === current ? 'hero-slideshow__dot--active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current}
          />
        ))}
      </div>
    </section>
  )
}
