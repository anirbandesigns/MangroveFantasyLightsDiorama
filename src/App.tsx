// Mangrove Lights — the diorama is a self-contained WebGL page (public/mangrove-lights.html)
// with its own import map, so it is embedded full-bleed here.
export default function App() {
  const src = `${import.meta.env.BASE_URL}mangrove-lights.html?v=13`
  return (
    <iframe
      title="Mangrove Lights — an interactive WebGL diorama"
      src={src}
      allow="fullscreen; autoplay"
      allowFullScreen
      className="fixed inset-0 h-full w-full border-0"
    />
  )
}
