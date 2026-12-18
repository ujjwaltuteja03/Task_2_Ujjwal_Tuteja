export default function App() {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  };
  return (
    <main style={{ padding: "var(--s-6)" }}>
      <h1>Studio Hub</h1>
      <p style={{ color: "var(--text-soft)", margin: "var(--s-3) 0 var(--s-4)" }}>
        Tokens are loaded.
      </p>
      <button onClick={toggle}>Toggle theme</button>
    </main>
  );
}