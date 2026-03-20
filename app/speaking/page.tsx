import Image from 'next/image'

export default function Speaking() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black px-8 py-4 flex justify-between items-center">
        <a href="/" className="text-2xl font-bold text-white hover:text-cyan-400">NAEEM MAHMOOD</a>
        <a href="/" className="text-white hover:text-cyan-400">← Back</a>
      </header>

      {/* Hero */}
      <section className="py-20 px-8 bg-gradient-to-r from-cyan-400 to-blue-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-6xl font-black mb-6">Keynote Speaking</h1>
          <p className="text-2xl mb-8 opacity-90">
            Inspire your audience with talks on peak performance, leadership, and transformation.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-black mb-12">Experience</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <p className="text-5xl font-black text-cyan-500 mb-2">1000+</p>
              <p className="text-lg text-gray-700">Speaking Engagements</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-black text-cyan-500 mb-2">50,000+</p>
              <p className="text-lg text-gray-700">Lives Impacted</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-black text-cyan-500 mb-2">20+</p>
              <p className="text-lg text-gray-700">Years of Experience</p>
            </div>
          </div>

          <h2 className="text-4xl font-black text-black mb-8">Topics</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-black mb-3">Peak Performance Under Pressure</h3>
              <p className="text-gray-700">Master your state and perform at your best when the stakes are highest.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-black mb-3">Leadership Mastery</h3>
              <p className="text-gray-700">Lead from clarity, not anxiety. Build teams that follow your vision.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-black mb-3">The Mood Method</h3>
              <p className="text-gray-700">Transform your inner game. Success starts with your state.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-black mb-3">Custom Keynotes</h3>
              <p className="text-gray-700">We build a keynote tailored to your audience and goals.</p>
            </div>
          </div>

          <h2 className="text-4xl font-black text-black mb-8">Companies & Events</h2>
          <p className="text-lg text-gray-700 mb-6">
            I've keynoted for Fortune 500 companies, industry conferences, and executive retreats including:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-4 rounded text-center text-gray-700">Salesforce</div>
            <div className="bg-gray-50 p-4 rounded text-center text-gray-700">SoFi</div>
            <div className="bg-gray-50 p-4 rounded text-center text-gray-700">Deloitte</div>
            <div className="bg-gray-50 p-4 rounded text-center text-gray-700">JP Morgan</div>
            <div className="bg-gray-50 p-4 rounded text-center text-gray-700">Northwestern Medicine</div>
            <div className="bg-gray-50 p-4 rounded text-center text-gray-700">U.S. Army</div>
            <div className="bg-gray-50 p-4 rounded text-center text-gray-700">Tony Robbins</div>
            <div className="bg-gray-50 p-4 rounded text-center text-gray-700">Alpha Bridge Ventures</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 bg-black text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-black mb-6">Book Naeem for your event</h2>
          <p className="text-lg mb-8">Let's discuss your audience, goals, and how we can deliver an unforgettable keynote.</p>
          <a href="mailto:hello@naeemmahmood.com?subject=Keynote Speaking Inquiry" className="inline-block bg-cyan-500 hover:bg-cyan-600 text-black px-8 py-4 rounded-full font-bold text-lg transition">
            Get in Touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 px-8 text-center text-white">
        <p>© 2026 Naeem Mahmood. All rights reserved.</p>
      </footer>
    </div>
  )
}
