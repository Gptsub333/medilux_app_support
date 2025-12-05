"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How do I schedule a caregiver visit?",
    answer:
      'Open the MediLux app, tap "Schedule Visit" on the home screen, select your preferred date and time, and choose from our available professional caregivers. You\'ll receive a confirmation once your booking is complete.',
  },
  {
    question: "What if I need to cancel or reschedule?",
    answer:
      'You can cancel or reschedule up to 24 hours before your appointment without any fees. Go to "My Appointments" in the app, select the visit, and choose "Reschedule" or "Cancel". For urgent changes, please contact our support team.',
  },
  {
    question: "How are caregivers verified?",
    answer:
      "All MediLux caregivers undergo rigorous background checks, certification verification, and skills assessments. We ensure every caregiver meets state licensing requirements and maintains current CPR and First Aid certifications.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, MasterCard, American Express), debit cards, and HSA/FSA cards. Payment is securely processed through the app after each visit.",
  },
  {
    question: "Is my personal information secure?",
    answer:
      "Absolutely. MediLux uses bank-level encryption to protect your data. We comply with HIPAA regulations and never share your information without your explicit consent. Your privacy and security are our top priorities.",
  },
  {
    question: "What services do MediLux caregivers provide?",
    answer:
      "Our caregivers provide companionship, medication reminders, meal preparation, light housekeeping, personal care assistance, mobility support, and transportation to appointments. Specific services can be customized in your care plan.",
  },
  {
    question: "How do I update my care preferences?",
    answer:
      'Navigate to "Settings" > "Care Preferences" in the app. You can update your needs, dietary restrictions, mobility requirements, and other important details. Your assigned caregivers will be automatically notified of any changes.',
  },
  {
    question: "What if I have an emergency during a visit?",
    answer:
      "In case of a medical emergency, always call 911 first. All MediLux caregivers are trained in emergency response and will assist until help arrives. The app also has a 24/7 emergency support line accessible from any screen.",
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-balance md:text-4xl">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground text-pretty">Find answers to common questions about MediLux</p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
