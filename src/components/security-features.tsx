"use client"

import { Shield, Lock, Eye, Zap, Users, Globe } from "lucide-react"

export function SecurityFeatures() {
  const features = [
    {
      icon: Shield,
      title: "Advanced Threat Detection",
      description:
        "AI-powered threat detection that identifies and neutralizes security risks before they impact your business.",
    },
    {
      icon: Lock,
      title: "End-to-End Encryption",
      description: "Military-grade encryption protects your data in transit and at rest with 256-bit AES encryption.",
    },
    {
      icon: Eye,
      title: "Real-Time Monitoring",
      description: "24/7 continuous monitoring of your infrastructure with instant alerts and automated responses.",
    },
    {
      icon: Zap,
      title: "Instant Response",
      description: "Automated incident response system that takes immediate action to contain and mitigate threats.",
    },
    {
      icon: Users,
      title: "Identity Management",
      description:
        "Comprehensive identity and access management with multi-factor authentication and role-based controls.",
    },
    {
      icon: Globe,
      title: "Global Compliance",
      description: "Meet regulatory requirements with SOC 2, GDPR, HIPAA, and other compliance frameworks.",
    },
  ]

  return (
    <section id="features" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Enterprise-Grade Security Features</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive cybersecurity solutions designed to protect your business from evolving threats with
            cutting-edge technology and proven methodologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg h-full">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Security Badges */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-8 p-8 bg-muted/30 rounded-2xl border border-border">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Shield className="w-4 h-4 text-primary" />
              SOC 2 Type II
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Lock className="w-4 h-4 text-primary" />
              ISO 27001
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Eye className="w-4 h-4 text-primary" />
              GDPR Compliant
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Zap className="w-4 h-4 text-primary" />
              HIPAA Ready
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
