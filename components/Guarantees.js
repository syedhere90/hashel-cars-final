"use client";

import { useEffect, useRef, useState } from "react";

const guarantees = [
  {
    title: "Verified cars",
    copy: "Every vehicle passes a 128-point inspection and comes with a full HPI check, MOT history and clear mileage verification.",
    icon: (
      <path
        d="M12 3l7 3v5.5c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Zm-2.4 8.6 1.9 1.9 3.4-3.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Low mileage",
    copy: "We favour low-mileage, grade-5 Japanese stock. Most cars arrive with under 30,000 miles and a documented service record.",
    icon: (
      <>
        <path d="M5 17a8 8 0 1 1 14 0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M12 14l4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="12" cy="14" r="1.6" fill="currentColor" />
        <path d="M4 20h16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Japanese imported",
    copy: "Direct trade links across Japan mean clean, rust-free cars with authentic auction sheets and export paperwork included.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M3.5 12h17M12 3.5c2.6 2.3 4 5.4 4 8.5s-1.4 6.2-4 8.5c-2.6-2.3-4-5.4-4-8.5s1.4-6.2 4-8.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </>
    ),
  },
  {
    title: "24-month warranty",
    copy: "Drive away with a comprehensive parts and labour warranty, plus 12 months of breakdown cover and free first service.",
    icon: (
      <>
        <path d="M14.5 6.5l3 1.3 1.3 3-2 2.4 1.2 4.3-3.3 2.1-3.4-1.6-3.4 1.6L5 17.5l1.2-4.3-2-2.4 1.3-3 3-1.3L12 3.4l2.5 3.1Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M12 7.5v5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="12" cy="15.4" r="1" fill="currentColor" />
      </>
    ),
  },
];

const stats = [
  { value: "120+", label: "Cars in stock" },
  { value: "15 yrs", label: "Importing experience" },
  { value: "4.9/5", label: "Customer rating" },
  { value: "3,000+", label: "Cars sold" },
];

export default function Guarantees() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`section guarantees ${visible ? "is-visible" : ""}`} id="about" ref={sectionRef}>
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Why Hashel</span>
          <h2 className="section-title">Buy with confidence, every single time</h2>
          <p className="section-lead">
            No auctions, no surprises. Just carefully sourced Japanese cars and a team that
            answers the phone after you drive away.
          </p>
        </div>

        <div className="guarantees__grid">
          {guarantees.map((item, index) => (
            <article
              className="guarantee"
              key={item.title}
              style={{ transitionDelay: `${index * 110}ms` }}
            >
              <span className="guarantee__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">{item.icon}</svg>
              </span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>

        <div className="stats">
          {stats.map((stat, index) => (
            <div className="stats__item" key={stat.label} style={{ transitionDelay: `${300 + index * 90}ms` }}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
