import Hero from "@/components/hero"
import Troubleshooting from "@/components/troubleshooting"
import FAQ from "@/components/faq"
import SupportForm from "@/components/support-form"
import Footer from "@/components/footer"

export default function SupportPage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Troubleshooting />
      <FAQ />
      <SupportForm />
      <Footer />
    </main>
  )
}
