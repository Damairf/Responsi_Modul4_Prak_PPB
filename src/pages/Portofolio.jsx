import "./Portofolio.css";

export default function Portfolio() {
  return (
    <div className="portfolio-wrapper">
      <h1 className="portfolio-title">Portofolio Saya</h1>

      <div className="portfolio-grid">
        <img src="/porto1.jpg" className="portfolio-card" alt="Porto 1" />
        <img src="/porto2.jpg" className="portfolio-card" alt="Porto 2" />
        <img src="/porto3.jpg" className="portfolio-card" alt="Porto 3" />
        <img src="/porto4.jpg" className="portfolio-card" alt="Porto 4" />
      </div>
    </div>
  );
}
