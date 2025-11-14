import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-left">
        <h1 className="title">Selamat Datang di Website Saya</h1>
        <p className="desc">
          Perkenalkan nama saya <strong>Damai Raya Fakhruddin</strong>
        </p>
      </div>

      <div className="home-right">
        <img src="/home.jpg" alt="Foto Home" className="home-photo" />
      </div>
    </div>
  );
}
