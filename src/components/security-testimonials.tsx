import { Star, Quote } from "lucide-react"

export function SecurityTestimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CISO",
      company: "TechCorp Industries",
      content:
        "SecureShield has transformed our security posture. The AI-powered threat detection caught several sophisticated attacks that our previous solution missed entirely.",
      rating: 5,
      avatar: "/professional-woman-avatar.png",
    },
    {
      name: "Michael Rodriguez",
      role: "IT Director",
      company: "Global Finance Ltd",
      content:
        "The real-time monitoring and instant response capabilities have given us peace of mind. We've reduced security incidents by 95% since implementation.",
      rating: 5,
      avatar: "/professional-man-avatar.png",
    },
    {
      name: "Emily Watson",
      role: "Security Manager",
      company: "Healthcare Systems",
      content:
        "Compliance was a major concern for us. SecureShield made HIPAA and SOC 2 compliance straightforward with their comprehensive reporting and controls.",
      rating: 5,
      avatar: "/professional-woman-avatar-2.png",
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Trusted by Security Leaders</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what industry experts are saying about our cybersecurity platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="group">
              <div className="bg-background rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg h-full relative">
                <Quote className="w-8 h-8 text-primary/20 mb-4" />

                <p className="text-muted-foreground leading-relaxed mb-6">"{testimonial.content}"</p>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-current" />
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-border"
                  />
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-8">Trusted by over 500 companies worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-muted-foreground">TechCorp</div>
            <div className="text-2xl font-bold text-muted-foreground">GlobalFinance</div>
            <div className="text-2xl font-bold text-muted-foreground">HealthSys</div>
            <div className="text-2xl font-bold text-muted-foreground">SecureBank</div>
            <div className="text-2xl font-bold text-muted-foreground">DataFlow</div>
          </div>
        </div>
      </div>
    </section>
  )
}
