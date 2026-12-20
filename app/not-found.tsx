import Link from "next/link";
export default function NotFound() {
  return (
    <main className="container" style={{ textAlign: "center" }}>
      <h1 className="section-title">Invitation not found · निमंत्रण नहीं मिला</h1>
      <Link className="btn" href="/">Nyota home</Link>
    </main>
  );
}
