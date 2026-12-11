function Latihan() {
  // --- Expression ---
  const mataKuliah = "Teknologi Web";
  const sks = 3;
  const nilaiUTS = 85;
  const nilaiUAS = 90;

  // --- Conditional Rendering ---
  const rataRata = (nilaiUTS + nilaiUAS) / 2;
  const lulus = rataRata >= 60;

  // --- List Rendering ---
  const mahasiswa = [
    { id: 1, nama: "Andi", nilai: 88 },
    { id: 2, nama: "Budi", nilai: 75 },
    { id: 3, nama: "Citra", nilai: 92 },
    { id: 4, nama: "Diana", nilai: 58 },
  ];

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '1rem' }}>
      <h1>Latihan JSX</h1>

      {/* 1. Expressions */}
      <section>
        <h2>1. Expression dalam JSX</h2>
        <p>Mata Kuliah: {mataKuliah} ({sks} SKS)</p>
        <p>Nilai UTS: {nilaiUTS}</p>
        <p>Nilai UAS: {nilaiUAS}</p>
        <p>Rata-rata: {rataRata.toFixed(1)}</p>
      </section>

      {/* 2. Conditional Rendering */}
      <section>
        <h2>2. Conditional Rendering</h2>
        {lulus ? (
          <p style={{ color: 'green' }}>Status: LULUS</p>
        ) : (
          <p style={{ color: 'red' }}>Status: TIDAK LULUS</p>
        )}
        {rataRata >= 85 && <p><strong>Selamat! Anda mendapat nilai A.</strong></p>}
      </section>

      {/* 3. List Rendering */}
      <section>
        <h2>3. List Rendering</h2>
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Nilai</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {mahasiswa.map((mhs) => (
              <tr key={mhs.id}>
                <td>{mhs.id}</td>
                <td>{mhs.nama}</td>
                <td>{mhs.nilai}</td>
                <td>{mhs.nilai >= 60 ? "Lulus" : "Tidak Lulus"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Latihan;