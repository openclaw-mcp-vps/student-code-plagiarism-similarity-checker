export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-lg tracking-tight">CodeSimilar</span>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="bg-[#58a6ff] text-[#0d1117] text-sm font-semibold px-4 py-2 rounded-md hover:bg-[#79b8ff] transition-colors"
        >
          Get Started
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          AST-Powered Similarity Detection
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
          Detect Code Plagiarism{" "}
          <span className="text-[#58a6ff]">Beyond Copy-Paste</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-2xl mx-auto mb-10">
          CodeSimilar uses Abstract Syntax Tree analysis to catch structurally similar code even when variable names, formatting, and comments have been changed. Built for CS instructors and bootcamp teachers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-md hover:bg-[#79b8ff] transition-colors text-base"
          >
            Start for $7/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-3 rounded-md hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors text-base"
          >
            Learn More
          </a>
        </div>

        {/* Feature pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {["AST Structural Analysis", "Multi-language Support", "Batch Upload", "Similarity Reports", "Student Dashboard", "Instant Results"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#21262d] text-[#8b949e] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#161b22] border-y border-[#21262d] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Upload Assignments", desc: "Drag and drop student code files. Supports Python, JavaScript, Java, C++, and more." },
              { step: "02", title: "AST Analysis", desc: "Our engine parses each file into an Abstract Syntax Tree and compares structural patterns across all submissions." },
              { step: "03", title: "Review Reports", desc: "Get a ranked similarity matrix with highlighted code sections and confidence scores for each pair." }
            ].map((item) => (
              <div key={item.step} className="bg-[#0d1117] border border-[#21262d] rounded-lg p-6">
                <div className="text-[#58a6ff] text-3xl font-black mb-3">{item.step}</div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-[#8b949e] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. No surprises.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8">
          <div className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Instructor Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$7<span className="text-2xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited submissions",
              "AST-based similarity detection",
              "Multi-language support",
              "Downloadable PDF reports",
              "Student submission dashboard",
              "Email support"
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>{feat}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-md hover:bg-[#79b8ff] transition-colors text-center"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#161b22] border-t border-[#21262d] py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: "How is AST analysis different from text-based plagiarism detection?",
                a: "Text-based tools catch direct copy-paste. AST analysis parses code into its structural tree, so renaming variables, changing formatting, or reordering statements won't fool it. We compare the logical structure, not the surface text."
              },
              {
                q: "Which programming languages are supported?",
                a: "CodeSimilar currently supports Python, JavaScript, TypeScript, Java, C, and C++. More languages are added regularly based on instructor demand."
              },
              {
                q: "Is my students' code kept private?",
                a: "Yes. All uploaded files are encrypted at rest and in transit. Code is never shared, sold, or used for training. You can delete all submissions at any time from your dashboard."
              }
            ].map((item) => (
              <div key={item.q} className="border border-[#21262d] rounded-lg p-6">
                <h3 className="text-white font-semibold mb-3">{item.q}</h3>
                <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} CodeSimilar. Built for educators who care about academic integrity.</p>
      </footer>
    </main>
  );
}
