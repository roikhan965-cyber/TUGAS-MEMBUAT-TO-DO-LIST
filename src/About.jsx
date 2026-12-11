
function About() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "UI/UX Design"
  ];

  const isStudent = true;

  return (
    <section className="card">
      <span className="about-label">INTRODUCTION</span>

      <h2>Tentang Saya</h2>

      <p>
        Halo! Saya Roikhan Ghalib Arrianto,
        seorang mahasiswa Sistem Informasi yang
        memiliki ketertarikan dalam dunia teknologi,
        pemrograman, dan pengembangan website.
      </p>

      <p>
        Saya senang mempelajari hal baru,
        mengembangkan ide kreatif, serta membangun
        website yang modern, menarik, dan mudah
        digunakan.
      </p>

      <div className="about-divider"></div>

      <h3>Keahlian Saya</h3>

      <div className="skills">
        {skills.map((skill, index) => (
          <span className="skill" key={index}>
            {skill}
          </span>
        ))}
      </div>

      {isStudent && (
        <p className="student-note">
          ● Mahasiswa Aktif Sistem Informasi
        </p>
      )}
    </section>
  );
}

export default About;
