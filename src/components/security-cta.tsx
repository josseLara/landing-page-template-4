"use client"

import { Button } from "./ui/button"
import { ArrowRight, Shield, CheckCircle } from "lucide-react"

export function SecurityCTA() {
  const benefits = ["30-day free trial", "No setup fees", "24/7 expert support", "Cancel anytime"]

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 rounded-3xl border border-border p-8 lg:p-16 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(5,150,105,0.1),transparent_50%)]" />

          <div className="relative max-w-4xl mx-auto text-center">
            {/* Icon */}
            <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mx-auto mb-8">
              <Shield className="w-8 h-8 text-primary" />
            </div>

            {/* Headline */}
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
              Ready to Secure Your <span className="text-gradient">Digital Assets?</span>
            </h2>

            {/* Description */}
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Join thousands of companies that trust SecureShield to protect their most valuable data and systems.
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold group"
              >
                Start Your Free Trial
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-4 text-lg font-semibold bg-transparent">
                Schedule Demo
              </Button>
            </div>

            {/* Trust Badge */}
            <div className="mt-8 text-sm text-muted-foreground">
              No credit card required • Enterprise-grade security • GDPR compliant
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
