export default function Categories() {
  const categories = ["Pekerjaan", "Belajar", "Olahraga", "Pribadi", "Lainnya"];

  return (
    <div>
      <h2>Kategori Tugas</h2>
      <ul>
        {categories.map((cat, index) => (
          <li key={index}>{cat}</li>
        ))}
      </ul>
    </div>
  );
}
