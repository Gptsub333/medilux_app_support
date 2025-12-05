"use client"

import { Button } from "@/components/ui/button"
import { MessageSquare, Smartphone } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  const handleOpenApp = () => {
    // iOS deep link - will open app if installed, otherwise goes to App Store
    window.location.href = "medilux://app"
  }

  const handleContactSupport = () => {
    // Scroll to support form
    document.getElementById("support-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          {/* Logo/Brand */}
          <div className="mb-6 flex items-center justify-center gap-3">
            <Image
              src="/images/medilux-logo.png"
              alt="MediLux Logo"
              width={200}
              height={200}
              className="h-32 w-auto"
              priority
            />
          </div>

          {/* Headline */}
          <h2 className="mb-4 text-3xl font-bold text-balance md:text-5xl lg:text-6xl">
            Professional Home Care Support
          </h2>

          {/* Description */}
          <p className="mb-8 text-lg text-muted-foreground text-pretty md:text-xl">
            Get help with the MediLux iOS app. Our support team is here to ensure your home-care experience is seamless
            and stress-free.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" onClick={handleContactSupport} className="w-full sm:w-auto">
              <MessageSquare className="mr-2 h-5 w-5" />
              Contact Support
            </Button>
            <Button size="lg" variant="outline" onClick={handleOpenApp} className="w-full sm:w-auto bg-transparent">
              <Smartphone className="mr-2 h-5 w-5" />
              Open MediLux App
            </Button>
          </div>

          {/* Trust Badge */}
          <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <MessageSquare className="h-4 w-4 text-primary" />
            </div>
            <span>Trusted by thousands of families across the country</span>
          </div>
        </div>
      </div>

      {/* Decorative gradient orb */}
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
    </section>
  )
}
