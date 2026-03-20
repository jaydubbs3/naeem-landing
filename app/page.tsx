import Image from 'next/image'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">NAEEM MAHMOOD</h1>
        <nav className="hidden md:flex gap-8 text-white text-sm">
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#programs" className="hover:text-cyan-400">Programs</a>
          <a href="#coaching" className="hover:text-cyan-400">Coaching</a>
          <a href="#speaking" className="hover:text-cyan-400">Speaking</a>
        </nav>
        <button className="bg-white text-black px-6 py-2 rounded-full font-semibold text-sm hover:bg-gray-100">
          Start Now
        </button>
      </header>

      {/* Hero Section - MOOD VENTURES */}
      <section className="relative h-screen bg-gradient-to-r from-cyan-400 to-blue-600 flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/naeem-coach-1.png"
            alt="You've built something real"
            fill
            className="object-cover object-top"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-8 w-full">
          <h2 className="text-7xl font-black text-white leading-tight mb-6 max-w-3xl">
            You've built something real.
          </h2>
          <p className="text-2xl text-white mb-8 max-w-2xl opacity-90">
            But somewhere along the way, the pressure started leading you instead of the other way around. The most successful founders I know don't just manage their time — they manage their inner state. That's what I train.
          </p>
          <button className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100">
            Apply to Work With Me
          </button>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <p className="text-gray-400 text-sm font-semibold mb-4">PROGRAMS AVAILABLE</p>
          <h2 className="text-5xl font-black text-white mb-16">Programs that deliver results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Business Mastery", desc: "Scale your business exponentially", image: "/program-business-mastery.png" },
              { title: "Leadership Academy", desc: "Become an exceptional leader", image: "/program-leadership-academy.png" },
              { title: "Peak Performance", desc: "Unlock your full potential", image: "/program-peak-performance.png" },
              { title: "Coaching Elite", desc: "1-on-1 executive coaching", image: "/program-coaching-elite.png" },
            ].map((program, i) => (
              <div key={i} className="group relative overflow-hidden rounded-lg h-80 cursor-pointer">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover group-hover:scale-105 transition"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition flex flex-col justify-end p-6">
                  <h3 className="text-white text-2xl font-bold">{program.title}</h3>
                  <p className="text-gray-200 text-sm">{program.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section B - Social Proof & Credibility */}
      <section id="social-proof" className="py-20 px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-white text-sm font-semibold mb-4">SOCIAL PROOF & CREDIBILITY</h3>
          <div className="mb-12">
            <p className="text-white text-lg mb-4">
              <strong>Naeem Mahmood</strong> is a peak performance coach and keynote speaker who previously worked with Tony Robbins. He's delivered 1,000+ trainings across the U.S. — impacting over 50,000 leaders, executives, and entrepreneurs.
            </p>
          </div>

          {/* Logo Bar */}
          <div className="mb-16 pb-12 border-b border-gray-700">
            <p className="text-gray-400 text-sm font-semibold mb-6">TRUSTED BY</p>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 text-gray-500 text-sm">
              <div>Northwestern Medicine</div>
              <div>Alpha Bridge Ventures</div>
              <div>Tony Robbins</div>
              <div>Shima Capital</div>
              <div>Deloitte</div>
              <div>U.S. Army</div>
              <div>Randstad Technologies</div>
              <div>Salesforce</div>
              <div>SoFi</div>
              <div>Groupon</div>
              <div>TotalEnergies</div>
              <div>University of Alabama</div>
              <div>J.P. Morgan</div>
            </div>
          </div>

          {/* Testimonials */}
          <h2 className="text-5xl font-black text-white mb-12">What clients say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "I leave each session with a fire lit under my ass, ready to take on the world.", author: "Jack Purdy", title: "Director of Sales, Messari" },
              { quote: "After 6 months, I can confidently say working with Naeem has radically changed my life for the better. The accountability and guidance he offers are truly second to none.", author: "Joe Ross", title: "Venture Partner, DNA Fund" },
              { quote: "I've had several coaches in my life. Working with Naeem has been by far the best — hence why we're still working together.", author: "Kyle Armour", title: "Founder, Formulation Factory" },
            ].map((testimonial, i) => (
              <div key={i} className="bg-gray-900 p-8 rounded-lg border border-gray-800">
                <p className="text-white text-lg mb-4 italic">"{testimonial.quote}"</p>
                <p className="text-white font-bold">{testimonial.author}</p>
                <p className="text-gray-400 text-sm">{testimonial.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section C - The Villain/Problem */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black mb-8 text-black">The Real Problem</h2>
          <div className="bg-gray-50 p-12 rounded-lg border border-gray-200">
            <p className="text-lg text-black leading-relaxed mb-6">
              Most high-performing founders don't fail because of bad strategy. They fail because of what happens <strong>inside</strong> — the self-doubt that creeps in before a big decision, the emotional reactivity that damages key relationships, the mental fog that shows up right when clarity matters most.
            </p>
            <p className="text-lg text-black leading-relaxed">
              The real enemy isn't the market, the competition, or the economy. It's operating on autopilot in a game that demands full presence. That's what The Mood Method is built to defeat.
            </p>
          </div>
        </div>
      </section>

      {/* Section D - The 3-Step Plan */}
      <section id="process" className="py-20 px-8 bg-gradient-to-r from-cyan-500 to-blue-600">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-white mb-12">Here's how it works</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur p-8 rounded-lg">
              <div className="text-5xl font-black text-white mb-4">1</div>
              <h3 className="text-2xl font-bold text-white mb-4">Apply</h3>
              <p className="text-white opacity-90">Tell us where you are and where you want to go. Takes 5 minutes. No pressure, no pitch.</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur p-8 rounded-lg">
              <div className="text-5xl font-black text-white mb-4">2</div>
              <h3 className="text-2xl font-bold text-white mb-4">Strategy Call</h3>
              <p className="text-white opacity-90">We get on a call and figure out exactly what's in the way — and whether we're the right fit to work together.</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur p-8 rounded-lg">
              <div className="text-5xl font-black text-white mb-4">3</div>
              <h3 className="text-2xl font-bold text-white mb-4">Do the Work</h3>
              <p className="text-white opacity-90">We build your inner game from the ground up. You show up differently — in the boardroom, in negotiations, in your life.</p>
            </div>
          </div>

          <p className="text-white text-lg opacity-95 text-center">
            Most clients notice a shift within the first two sessions.
          </p>
        </div>
      </section>

      {/* Section E - The Stakes */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black mb-12 text-center">What's on the line</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-red-50 p-12 rounded-lg border border-red-200">
              <h3 className="text-2xl font-bold text-red-900 mb-6">If nothing changes</h3>
              <ul className="space-y-4 text-red-800">
                <li className="flex items-start">
                  <span className="mr-4">•</span>
                  <span>The pressure keeps compounding.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-4">•</span>
                  <span>You keep making decisions from a reactive state instead of a grounded one.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-4">•</span>
                  <span>The gap between where you are and what you're capable of stays exactly where it is — or gets wider.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-4">•</span>
                  <span>You stay busy but not breakthrough.</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 p-12 rounded-lg border border-green-200">
              <h3 className="text-2xl font-bold text-green-900 mb-6">If you do the work</h3>
              <ul className="space-y-4 text-green-800">
                <li className="flex items-start">
                  <span className="mr-4">•</span>
                  <span>You stop white-knuckling your way through high-stakes moments.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-4">•</span>
                  <span>You lead from clarity instead of anxiety.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-4">•</span>
                  <span>Your team feels it, your relationships feel it, your results reflect it.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-4">•</span>
                  <span>You become the kind of leader who doesn't just perform under pressure — you perform <strong>because</strong> of it.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section F - How We Work Together */}
      <section id="offers" className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-black text-center mb-16">How We Work Together</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 1:1 Coaching */}
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:shadow-lg transition">
              <h3 className="text-2xl font-black text-black mb-2">1-on-1 Coaching</h3>
              <p className="text-black mb-6">Personalized transformation with custom frameworks and weekly sessions</p>
              <a href="/coaching" className="block w-full bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full font-bold text-center transition">
                Learn More
              </a>
            </div>

            {/* Keynote Speaking */}
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:shadow-lg transition">
              <h3 className="text-2xl font-black text-black mb-2">Keynote Speaking</h3>
              <p className="text-black mb-6">Inspire your audience with talks on peak performance and leadership</p>
              <a href="/speaking" className="block w-full bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full font-bold text-center transition">
                Learn More
              </a>
            </div>

            {/* The Mood Method Mastermind */}
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:shadow-lg transition">
              <h3 className="text-2xl font-black text-black mb-2">The Mood Method Mastermind</h3>
              <p className="text-black mb-6">High-level group experience for entrepreneurs ready to operate at their peak</p>
              <a href="/mastermind" className="block w-full bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full font-bold text-center transition">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black mb-12 text-center text-black">See Naeem in Action</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Speaker Reel */}
            <div className="rounded-lg overflow-hidden shadow-lg">
              <div className="bg-black aspect-video flex items-center justify-center">
                <div className="text-center">
                  <p className="text-white text-lg mb-4">Speaker Reel</p>
                  <a href="https://www.youtube.com/watch?v=dAJSFejHGWY" target="_blank" rel="noopener noreferrer" className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold">
                    Watch on YouTube
                  </a>
                </div>
              </div>
            </div>

            {/* DNA House Bitcoin Las Vegas */}
            <div className="rounded-lg overflow-hidden shadow-lg">
              <div className="bg-black aspect-video flex items-center justify-center">
                <div className="text-center">
                  <p className="text-white text-lg mb-4">DNA House Bitcoin Las Vegas 2025</p>
                  <a href="https://www.youtube.com/watch?v=KQnETNMaRXA" target="_blank" rel="noopener noreferrer" className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold">
                    Watch on YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Podcast Section */}
      <section className="py-20 px-8 bg-gray-100">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-black mb-6 text-black">Peak Humans Podcast</h2>
          <p className="text-xl text-black mb-8">Listen to conversations on peak performance, leadership, and transformation.</p>
          <a href="https://podcasts.apple.com/us/podcast/peak-humans/id1523759669" target="_blank" rel="noopener noreferrer" className="inline-block bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition">
            Listen on Apple Podcasts
          </a>
        </div>
      </section>



      {/* Peak Performance Pillars Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-black text-sm font-semibold mb-4">PEAK PERFORMANCE PILLARS</p>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-black text-black mb-8">
                Mindset<br/>
                Wealth<br/>
                Health<br/>
                Relationships<br/>
                Business<br/>
                Leadership<br/>
                Happiness
              </h2>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/peak-performance-pillars.png"
                alt="Peak Performance Pillars"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 bg-black text-white text-center">
        <h2 className="text-4xl font-black mb-8">Ready to do the work?</h2>
        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          That's what's on the other side.
        </p>
        <button className="bg-cyan-500 hover:bg-cyan-600 text-black px-8 py-4 rounded-full font-bold text-lg">
          Apply to Work With Me
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 px-8 text-center text-white">
        <p>© 2026 Naeem Mahmood. All rights reserved.</p>
      </footer>
    </div>
  )
}
