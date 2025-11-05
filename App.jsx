import React from 'react'

export default function App(){
  const subjects = ['math','science','geography','art','history','languages','computer-science','music','physical-education']
  const sampleCountries = [{code:'us',name:'United States'},{code:'uk',name:'United Kingdom'},{code:'br',name:'Brazil'}]
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e8f4ff] to-white text-slate-900">
      <header className="max-w-7xl mx-auto p-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold">GH</div>
          <div>
            <h1 className="text-2xl font-semibold">Global Help</h1>
            <p className="text-sm text-slate-600">Curriculum-aligned diagrams for every teacher, worldwide</p>
          </div>
        </div>
        <nav className="flex gap-4 items-center">
          <a className="text-sm text-slate-700 hover:text-blue-700">Docs</a>
          <a className="text-sm text-slate-700 hover:text-blue-700">About</a>
          <button className="px-4 py-2 rounded-lg bg-white shadow">Sign in</button>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-slate-900">Professional, curriculum-based diagram library.</h2>
            <p className="mt-4 text-slate-600">High-contrast, print-ready diagrams in SVG/PNG/PDF. Organized by subject (subdomain) and country curriculum (category) so teachers can find exactly what they need.</p>
            <div className="mt-6 flex gap-3">
              <input placeholder="Search diagrams, topics, curriculum" className="flex-1 rounded-lg p-3 border border-slate-200" />
              <button className="px-5 py-3 rounded-lg bg-blue-600 text-white">Search</button>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {subjects.slice(0,6).map(s => (
                <a key={s} className="p-3 rounded-lg bg-white shadow flex flex-col items-start">
                  <span className="text-sm font-semibold capitalize">{s.replace('-', ' ')}</span>
                  <span className="text-xs text-slate-500">Visit {s}.globalhelp.example</span>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-semibold">Browse by country curriculum</h3>
            <p className="text-sm text-slate-500 mt-2">Select a country to view categories and grade-level aligned diagrams.</p>
            <div className="mt-4 grid grid-cols-1 gap-3">
              {sampleCountries.map(c => (
                <a key={c.code} className="p-4 rounded-lg border border-slate-100 flex items-center justify-between" href={`/${c.code}`}>
                  <div>
                    <div className="text-sm font-medium">{c.name}</div>
                    <div className="text-xs text-slate-500">Sample curriculum mapping</div>
                  </div>
                  <div className="text-sm text-blue-600">Explore →</div>
                </a>
              ))}
            </div>
            <div className="mt-6 text-xs text-slate-500">(All countries supported — this demo includes USA, UK, Brazil examples.)</div>
          </div>
        </section>

        <section className="mt-12">
          <h3 className="text-xl font-semibold">Example: Math subdomain (math.globalhelp.example)</h3>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3].map(i => (
              <div key={i} className="bg-white rounded-lg shadow p-4">
                <div className="h-40 bg-gray-50 border rounded-md flex items-center justify-center text-slate-400">Diagram preview</div>
                <div className="mt-3">
                  <div className="font-medium">Geometry — Angles & Triangles</div>
                  <div className="text-xs text-slate-500 mt-1">Available: SVG • PNG • PDF</div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="px-3 py-2 rounded bg-blue-50 text-blue-700">Preview</button>
                  <button className="px-3 py-2 rounded bg-white border">Download</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-16 border-t pt-6 text-sm text-slate-600">
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="font-semibold">Global Help</div>
              <div className="text-xs mt-2">Design system, curriculum mapping, global coverage — ready for schools and ministries.</div>
            </div>
            <div>
              <div className="font-semibold">Subjects</div>
              <ul className="mt-2 text-slate-500 text-xs">
                {subjects.map(s => <li key={s} className="capitalize">{s.replace('-', ' ')}</li>)}
              </ul>
            </div>
            <div>
              <div className="font-semibold">Countries</div>
              <div className="mt-2 text-slate-500 text-xs">All countries supported — examples: United States, United Kingdom, Brazil</div>
            </div>
            <div>
              <div className="font-semibold">Get started</div>
              <div className="mt-2 text-slate-500 text-xs">Deploy on Netlify, map subdomains, or run locally with Vite.</div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
