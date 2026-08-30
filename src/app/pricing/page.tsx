export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "0",
      features: ["10 prompts/day", "Basic features", "Community gallery"],
      cta: "Get Started",
    },
    {
      name: "Pro",
      price: "9",
      features: ["Unlimited prompts", "Advanced styles", "Priority support", "API access"],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      features: ["Team management", "Dedicated support", "Custom features", "SLA"],
      cta: "Contact Sales",
    },
  ];

  return (
    <div className="min-h-screen bg-transparent px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-4">Simple, Transparent Pricing</h1>
          <p className="text-slate-400">Choose the plan that fits your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl border transition ${
                plan.popular
                  ? "border-violet-500 bg-gradient-to-br from-violet-950/40 to-fuchsia-950/30 ring-2 ring-violet-500/20"
                  : "border-violet-500/20 bg-white/[0.03] backdrop-blur-sm hover:border-violet-500/40"
              } p-8`}
            >
              {plan.popular && (
                <div className="mb-4 inline-block px-3 py-1 rounded-full bg-violet-600/30 border border-violet-500/40 text-violet-300 text-xs font-medium">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-violet-300">${plan.price}</span>
                {plan.price !== "Custom" && <span className="text-slate-400">/month</span>}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="text-slate-300 text-sm flex items-center gap-2">
                    <span className="text-violet-400">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-2 rounded-lg font-medium transition ${
                  plan.popular
                    ? "btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white hover:from-violet-500 hover:to-fuchsia-400"
                    : "bg-violet-600/30 text-violet-300 hover:bg-violet-600/50"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
