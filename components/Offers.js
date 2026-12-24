const offers = [
  {
    name: "Lexus IS200 F Sport",
    trim: "2.0 F Sport",
    year: "2021",
    mileage: "18,200 miles",
    fuel: "Petrol",
    was: "€28,995",
    now: "€26,450",
    save: "Save €2,545",
    image: "/cars/lexus-white-front.jpg",
    tag: "Japanese import",
  },
  {
    name: "Lexus IS200 F Sport",
    trim: "2.0 F Sport",
    year: "2022",
    mileage: "11,500 miles",
    fuel: "Petrol",
    was: "€34,900",
    now: "€32,750",
    save: "Save €2,150",
    image: "/cars/lexus-blue-rear.jpg",
    tag: "Low mileage",
  },
  {
    name: "Lexus IS200 F Sport",
    trim: "2.0 F Sport",
    year: "2021",
    mileage: "22,800 miles",
    fuel: "Petrol",
    was: "€22,400",
    now: "€20,995",
    save: "Save €1,405",
    image: "/cars/lexus-silver-rear.jpg",
    tag: "Verified",
  },
  {
    name: "Lexus IS200 F Sport",
    trim: "2.0 F Sport",
    year: "2020",
    mileage: "27,400 miles",
    fuel: "Petrol",
    was: "€19,750",
    now: "€18,250",
    save: "Save €1,500",
    image: "/cars/lexus-silver-front-rain.jpg",
    tag: "Grade 5 import",
  },
  {
    name: "Lexus IS200 F Sport",
    trim: "2.0 F Sport",
    year: "2022",
    mileage: "14,600 miles",
    fuel: "Petrol",
    was: "€27,500",
    now: "€25,495",
    save: "Save €2,005",
    image: "/cars/lexus-silver-front.jpg",
    tag: "Just arrived",
  },
];

export default function Offers() {
  return (
    <section className="section offers" id="cars">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Current offers</span>
            <h2 className="section-title">This month&apos;s hand-picked deals</h2>
          </div>
          <p className="section-lead">
            Every car below is fully inspected, HPI clear and backed by our 24-month warranty.
            Prices include a fresh service and a full tank.
          </p>
        </div>

        <div className="offers__grid">
          {offers.map((car) => (
            <article className="car-card" key={car.name + car.year + car.mileage}>
              <div className="car-card__media">
                <span className="car-card__tag">{car.tag}</span>
                <img src={car.image} alt={`${car.name} ${car.trim}`} />
              </div>
              <div className="car-card__body">
                <h3>{car.name}</h3>
                <p className="car-card__trim">{car.trim}</p>

                <ul className="car-card__meta">
                  <li>{car.year}</li>
                  <li>{car.mileage}</li>
                  <li>{car.fuel}</li>
                </ul>

                <div className="car-card__price-row">
                  <div className="car-card__price">
                    <strong>{car.now}</strong>
                    <span className="car-card__was">{car.was}</span>
                  </div>
                  <span className="car-card__save">{car.save}</span>
                </div>

                <a href="#contact" className="car-card__link">
                  Enquire about this car
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
