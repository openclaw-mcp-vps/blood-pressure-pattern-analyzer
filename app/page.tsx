export default function Home() {
  const faqs = [
    {
      q: "How does the pattern analysis work?",
      a: "Our statistical algorithms analyze your BP readings over time to detect trends, identify potential triggers like stress or diet, and flag concerning patterns before they become serious."
    },
    {
      q: "Who is this for?",
      a: "Anyone managing hypertension, caregivers tracking a loved one's BP, or health-conscious individuals who want data-driven insights into their cardiovascular health."
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel anytime from your account dashboard. No contracts, no hidden fees — just $7/month for peace of mind."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 border border-[#58a6ff]/30 text-[#58a6ff] text-sm font-medium px-4 py-1 rounded-full mb-6">
          Health Tracking · $7/mo
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Track Blood Pressure Patterns &amp;<br />Predict Health Risks Early
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Analyze your BP readings over time, uncover hidden triggers, and receive early warning alerts before concerning trends become dangerous.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors duration-200"
        >
          Start Monitoring — $7/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: "📈", title: "Pattern Detection", desc: "Statistical analysis of your readings over days, weeks, and months." },
          { icon: "🔔", title: "Early Alerts", desc: "Get notified when trends suggest elevated risk before a crisis occurs." },
          { icon: "🎯", title: "Trigger Insights", desc: "Correlate BP spikes with lifestyle factors like sleep, stress, and diet." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wider mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$7</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited BP readings",
              "Automated pattern analysis",
              "Early warning alerts",
              "Trigger correlation insights",
              "Data export (CSV)",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-[#c9d1d9] text-sm">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Blood Pressure Pattern Analyzer. All rights reserved.
      </footer>
    </main>
  );
}
