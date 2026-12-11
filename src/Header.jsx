
function Header() {
  const name = "Roikhan Ghalib Arrianto";

  const tagline =
    "Mahasiswa Sistem Informasi | Web Developer";

  return (
    <header className="header">

      <span className="hero-label">
        PERSONAL PORTFOLIO
      </span>

      <div className="profile-avatar">
        👨‍💻
      </div>

      <h1>{name}</h1>

      <p className="hero-tagline">
        {tagline}
      </p>

      <p className="hero-description">
        Membangun ide kreatif menjadi pengalaman
        digital yang menarik dan bermanfaat.
      </p>

      <span className="status">
        <span className="status-dot"></span>
        Available for Collaboration
      </span>

    </header>
  );
}

export default Header;
