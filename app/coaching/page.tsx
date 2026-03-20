import Image from 'next/image'

export default function Coaching() {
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
          <h1 className="text-6xl font-black mb-6">1-on-1 Private Coaching</h1>
          <p className="text-2xl mb-8 opacity-90">
            For founders and executives who want direct, high-touch access to transform your inner game.
          </p>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-black mb-12">What's Included</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="border-l-4 border-cyan-500 pl-6">
              <h3 className="text-xl font-bold text-black mb-2">State Management</h3>
              <p className="text-gray-700">Master your nervous system so you lead from clarity, not anxiety.</p>
            </div>
            <div className="border-l-4 border-cyan-500 pl-6">
              <h3 className="text-xl font-bold text-black mb-2">Decision-Making</h3>
              <p className="text-gray-700">Make aligned decisions that move your business and life forward.</p>
            </div>
            <div className="border-l-4 border-cyan-500 pl-6">
              <h3 className="text-xl font-bold text-black mb-2">Identity Clarity</h3>
              <p className="text-gray-700">Get clear on who you are and who you're becoming as a leader.</p>
            </div>
            <div className="border-l-4 border-cyan-500 pl-6">
              <h3 className="text-xl font-bold text-black mb-2">Performance Under Pressure</h3>
              <p className="text-gray-700">Perform at your best when the stakes are highest.</p>
            </div>
          </div>

          <h2 className="text-4xl font-black text-black mb-8 mt-16">The Process</h2>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-cyan-500 text-black font-bold rounded-full flex items-center justify-center mr-6 flex-shrink-0">1</div>
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Application</h3>
                <p className="text-gray-700">Tell us where you are and where you want to go. We make sure we're the right fit.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-12 h-12 bg-cyan-500 text-black font-bold rounded-full flex items-center justify-center mr-6 flex-shrink-0">2</div>
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Strategy Call</h3>
                <p className="text-gray-700">We get on a call and figure out exactly what's in the way and create your roadmap.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-12 h-12 bg-cyan-500 text-black font-bold rounded-full flex items-center justify-center mr-6 flex-shrink-0">3</div>
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Weekly Sessions</h3>
                <p className="text-gray-700">We work together on your transformation. Most clients notice a shift within the first two sessions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 bg-black text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-black mb-6">Ready to transform?</h2>
          <p className="text-lg mb-8">Apply for 1-on-1 coaching and let's discuss if we're the right fit.</p>
          <a href="mailto:hello@naeemmahmood.com?subject=1-on-1 Coaching Application" className="inline-block bg-cyan-500 hover:bg-cyan-600 text-black px-8 py-4 rounded-full font-bold text-lg transition">
            Apply for Coaching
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
