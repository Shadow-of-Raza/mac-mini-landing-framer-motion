import MacMiniLanding from './components/MacMiniLanding'

function App() {
  return (
    <main className="bg-black min-h-[1200vh] relative hide-scrollbar">
      {/* Landing Section with frame animation */}
      <section className="h-screen sticky top-0 overflow-hidden">
        <MacMiniLanding />
      </section>

      {/* Placeholder Footer/End section */}
      <section id="main-cta" className="h-screen flex items-center justify-center bg-black relative z-30">
        <div className="text-center space-y-6 px-6">
          <h2 className="text-white text-3xl md:text-5xl font-bold">Unleash the Power.</h2>
          <p className="text-white/60 text-lg">Coming Fall 2026</p>
          <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-white/90 transition-colors">
            Notify Me
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
