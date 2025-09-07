"use client"

export function SecurityStats() {
  const stats = [
    {
      number: "99.99%",
      label: "Uptime Guarantee",
      description: "Enterprise-grade reliability",
    },
    {
      number: "10M+",
      label: "Threats Blocked",
      description: "Advanced AI protection",
    },
    {
      number: "500+",
      label: "Enterprise Clients",
      description: "Trusted worldwide",
    },
    {
      number: "<1min",
      label: "Response Time",
      description: "Lightning-fast detection",
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Trusted by Industry Leaders</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our cybersecurity platform delivers measurable results that matter to your business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-background rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-foreground mb-2">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
