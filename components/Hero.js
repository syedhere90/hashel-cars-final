"use client";

import { useCallback, useEffect, useRef, useState } from "react";
const slides = [
  {
    id: "flagship",
    badge: "Flagship of the month",
    name: "Lexus IS200 F Sport",
    trim: "2.0 F Sport",
    blurb:
      "Our headline car this month. A grade-5 Lexus IS200 F Sport prepared to the highest standard with full service history and a 24-month warranty.",
    price: "€24,995",
    specs: ["2021", "22,800 miles", "Petrol", "Automatic"],
    image: "/cars/lexus-white-front.jpg",
  },
  {
    id: "low-mileage",
    badge: "Low mileage",
    name: "Lexus IS200 F Sport",
    trim: "2.0 F Sport",
    blurb:
      "A genuinely low-mileage IS200 F Sport that still feels factory-fresh. Fully inspected, HPI clear and ready for its next owner.",
    price: "€22,750",
    specs: ["2022", "11,500 miles", "Petrol", "Automatic"],
    image: "/cars/lexus-blue-rear.jpg",
  },
  {
    id: "verified",
    badge: "Just arrived",
    name: "Lexus IS200 F Sport",
    trim: "2.0 F Sport",
    blurb:
      "Verified, documented and fully prepared. This IS200 F Sport has passed our 128-point inspection and comes with a clear mileage check.",
    price: "€20,995",
    specs: ["2021", "18,200 miles", "Petrol", "Automatic"],
    image: "/cars/lexus-silver-front.jpg",
  },
];

export default function Hero() {
  const [pos, setPos] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [duration, setDuration] = useState(0.8);
  const [cycle, setCycle] = useState(0);
  const touchStart = useRef(null);

  const count = slides.length;
  const trackSlides = [slides[count - 1], ...slides, slides[0]];
  const activeIndex = pos === 0 ? count - 1 : pos === count + 1 ? 0 : pos - 1;

  const move = useCallback((delta) => {
    setDuration(0.8);
    setAnimate(true);
    setPos((current) => {
      if (current <= 0 || current >= slides.length + 1) return current;
      return current + delta;
    });
    setCycle((value) => value + 1);
  }, []);

  const goTo = (index) => {
    const target = index + 1;
    setDuration(0.8);
    setAnimate(true);
    setPos(target);
    setCycle((value) => value + 1);
  };

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return;
    if (pos === 0) {
      setAnimate(false);
      setPos(count);
    } else if (pos === count + 1) {
      setAnimate(false);
      setPos(1);
    }
  };

  useEffect(() => {
    if (pos !== 0 && pos !== count + 1) return undefined;

    const timer = setTimeout(() => {
      setAnimate(false);
      setPos(pos === 0 ? count : 1);
    }, 850);

    return () => clearTimeout(timer);
  }, [pos, count]);

  useEffect(() => {
    if (animate) return undefined;

    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, [animate]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDuration(0.8);
      setAnimate(true);
      setPos((current) => (current >= count + 1 ? current : current + 1));
    }, 7000);

    return () => clearTimeout(timer);
  }, [pos, cycle, count]);

  const handleTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
  };

  return (
    <section className="hero" id="home" aria-label="Featured cars">
      <div className="hero__glow" aria-hidden="true" />

      <div
        className="hero__viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={`hero__track ${animate ? "is-animating" : ""}`}
          style={{
            transform: `translateX(-${pos * 100}%)`,
            transitionDuration: `${duration}s`,
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {trackSlides.map((slide, index) => {
            const isActive = index === pos;
            return (
              <div
                className={`hero__slide ${isActive ? "is-active" : ""}`}
                key={`${slide.id}-${index}`}
                aria-hidden={!isActive}
                inert={!isActive}
              >
                <div className="container hero__inner">
                  <div className="hero__copy">
                    <span className="hero__badge">{slide.badge}</span>
                    <h1 className="hero__title">{slide.name}</h1>
                    <p className="hero__trim">{slide.trim}</p>
                    <p className="hero__blurb">{slide.blurb}</p>

                    <ul className="hero__specs">
                      {slide.specs.map((spec) => (
                        <li key={spec}>{spec}</li>
                      ))}
                    </ul>

                    <div className="hero__price-row">
                      <div>
                        <span className="hero__price-label">From</span>
                        <strong className="hero__price">{slide.price}</strong>
                      </div>
                      <div className="hero__actions">
                        <a href="#cars" className="btn btn--light">
                          Browse offers
                        </a>
                        <a href="#contact" className="btn btn--ghost">
                          Book a viewing
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="hero__stage">
                    <div className="hero__stage-ring" aria-hidden="true" />
                    <div className="hero__car">
                      <img src={slide.image} alt={`${slide.name} ${slide.trim}`} />
                    </div>
                    <div className="hero__stage-meta">
                      <span className="hero__stage-tag">Hashel certified</span>
                      <span className="hero__stage-count">
                        {String(
                          index === 0 ? count : index === count + 1 ? 1 : index
                        ).padStart(2, "0")}
                        <span> / {String(count).padStart(2, "0")}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="container hero__controls">
        <div className="hero__dots" role="tablist" aria-label="Choose featured car">
          {slides.map((item, dotIndex) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={dotIndex === activeIndex}
              aria-label={`Show ${item.name}`}
              className={`hero__dot ${dotIndex === activeIndex ? "is-active" : ""}`}
              onClick={() => goTo(dotIndex)}
            />
          ))}
        </div>

        <div className="hero__arrows">
          <button type="button" aria-label="Previous car" onClick={() => move(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" aria-label="Next car" onClick={() => move(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
