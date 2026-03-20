import Image from 'next/image'

export default function Mastermind() {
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
          <h1 className="text-6xl font-black mb-6">The Mood Method Mastermind</h1>
          <p className="text-2xl mb-8 opacity-90">
            A high-level group experience for entrepreneurs ready to operate at their peak.
          </p>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-black mb-12">What's Included</h2>
          
          <div className="space-y-8 mb-16">
            <div className="flex items-start">
              <div className="text-4xl mr-6">📞</div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">Weekly Virtual Calls</h3>
                <p className="text-gray-700">Connection, breakthrough, and accountability with the group every week.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-4xl mr-6">🏨</div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">Quarterly In-Person Meetings</h3>
                <p className="text-gray-700">Deep work sessions where we solve real problems and build real relationships.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-4xl mr-6">🌟</div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">Annual Live Event</h3>
                <p className="text-gray-700">A transformational experience with the full community, live trainings, and celebrations.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-4xl mr-6">👥</div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">Curated Community</h3>
                <p className="text-gray-700">Access to a network of high-performing entrepreneurs and coaches who hold the same standard.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-4xl mr-6">🧠</div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">The Mood Method Framework</h3>
                <p className="text-gray-700">Master state management, decision-making, and leadership mastery together.</p>
              </div>
            </div>
          </div>

          <h2 className="text-4xl font-black text-black mb-12">Who Should Join</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-cyan-50 p-8 rounded-lg border border-cyan-200">
              <h3 className="text-xl font-bold text-black mb-3">✅ You're Ready If:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• You're running a profitable business or coaching practice</li>
                <li>• You want to level up your inner game and leadership</li>
                <li>• You value community and peer accountability</li>
                <li>• You're committed to investing in yourself</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-black mb-3">❌ This Isn't For:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• People looking for a quick fix</li>
                <li>• Those not ready to invest in themselves</li>
                <li>• People who won't show up fully</li>
                <li>• Those seeking generic business tactics</li>
              </ul>
            </div>
          </div>

          <h2 className="text-4xl font-black text-black mb-8">Investment</h2>
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-12 rounded-lg border border-cyan-200 text-center mb-16">
            <p className="text-gray-700 mb-4">The Mood Method Mastermind is an investment in your transformation.</p>
            <p className="text-gray-700 mb-4">For pricing and details, let's connect.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-black mb-12 text-center">What Members Say</h2>
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <p className="text-gray-700 mb-4 italic">"Being part of this mastermind has accelerated my growth in ways I didn't expect. The accountability and insights from the group are invaluable."</p>
              <p className="font-bold text-black">— Member, Tech CEO</p>
            </div>
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <p className="text-gray-700 mb-4 italic">"The real transformation happened inside me. Naeem's framework and the community support made all the difference."</p>
              <p className="font-bold text-black">— Member, Coaching Business</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 bg-black text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-black mb-6">Ready to join?</h2>
          <p className="text-lg mb-8">Apply for the mastermind. We'll discuss if it's the right fit for you.</p>
          <a href="mailto:hello@naeemmahmood.com?subject=Mastermind Application" className="inline-block bg-cyan-500 hover:bg-cyan-600 text-black px-8 py-4 rounded-full font-bold text-lg transition">
            Apply for Mastermind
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
