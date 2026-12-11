
function Projects() {
  const projects = [
    {
      id: 1,
      number: "01",
      category: "PERSONAL WEBSITE",
      name: "Website Portfolio",
      description:
        "Website profil pribadi untuk memperkenalkan identitas, kemampuan, dan pengalaman saya menggunakan React."
    },
    {
      id: 2,
      number: "02",
      category: "WEB APPLICATION",
      name: "Aplikasi Kasir",
      description:
        "Aplikasi sederhana untuk membantu pengelolaan transaksi dan pencatatan penjualan."
    },
    {
      id: 3,
      number: "03",
      category: "UMKM WEBSITE",
      name: "Website UMKM",
      description:
        "Website untuk memperkenalkan produk, informasi usaha, dan meningkatkan jangkauan pemasaran UMKM."
    }
  ];

  return (
    <section className="projects-section">
      <div className="section-heading">
        <span className="section-label">MY WORK</span>
        <h2>Proyek Saya</h2>
        <p>
          Beberapa proyek yang saya kembangkan
          sebagai bagian dari proses belajar.
        </p>
      </div>

      <div className="projects">
        {projects.map((project) => (
          <div className="project-item" key={project.id}>

            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-icon">
                ↗
              </span>
            </div>

            <span className="project-category">
              {project.category}
            </span>

            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <div className="project-line"></div>

            <span className="project-footer">
              Personal Project
            </span>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
