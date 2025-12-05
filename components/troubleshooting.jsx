import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { WifiOff, RefreshCw, Bell, Lock, MapPin, CreditCard } from "lucide-react"

const troubleshootingSteps = [
  {
    icon: WifiOff,
    title: "Connection Issues",
    description: "Unable to connect to the app",
    steps: [
      "Check your internet connection",
      "Toggle airplane mode on/off",
      "Restart the MediLux app",
      "Update to the latest version",
    ],
  },
  {
    icon: RefreshCw,
    title: "App Not Loading",
    description: "App crashes or freezes",
    steps: [
      "Force quit and restart the app",
      "Clear app cache in Settings",
      "Ensure iOS is up to date",
      "Reinstall the app if needed",
    ],
  },
  {
    icon: Bell,
    title: "Notification Problems",
    description: "Not receiving alerts",
    steps: [
      "Check notification settings in iOS",
      "Enable notifications for MediLux",
      "Check Do Not Disturb settings",
      "Verify notification preferences in-app",
    ],
  },
  {
    icon: Lock,
    title: "Login Issues",
    description: "Cannot access your account",
    steps: [
      "Verify your email and password",
      'Use "Forgot Password" to reset',
      "Check for any typos or extra spaces",
      "Contact support if issue persists",
    ],
  },
  {
    icon: MapPin,
    title: "Location Services",
    description: "GPS or location not working",
    steps: [
      "Enable Location Services in iOS",
      "Grant MediLux location permission",
      "Ensure location accuracy is high",
      "Restart your device",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment Problems",
    description: "Issues with billing or payments",
    steps: [
      "Verify payment method is valid",
      "Check card expiration date",
      "Update billing information",
      "Contact your bank if declined",
    ],
  },
]

export default function Troubleshooting() {
  return (
    <section id="troubleshooting" className="bg-muted/50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-balance md:text-4xl">Quick Troubleshooting</h2>
          <p className="text-lg text-muted-foreground text-pretty">Common issues and how to resolve them quickly</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {troubleshootingSteps.map((item, index) => {
            const Icon = item.icon
            return (
              <Card key={index} className="transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-2 text-sm">
                    {item.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="flex gap-2">
                        <span className="font-semibold text-primary">{stepIndex + 1}.</span>
                        <span className="text-muted-foreground">{step}</span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
