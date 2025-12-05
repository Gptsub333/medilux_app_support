"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, CheckCircle } from "lucide-react"

export default function SupportForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    issue: "",
  })
  const [screenshot, setScreenshot] = useState(null)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setErrors((prev) => ({ ...prev, screenshot: "Please upload an image file" }))
        return
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, screenshot: "File size must be less than 5MB" }))
        return
      }
      setScreenshot(file)
      setErrors((prev) => ({ ...prev, screenshot: "" }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters"
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    // Issue description validation
    if (!formData.issue.trim()) {
      newErrors.issue = "Please describe the issue"
    } else if (formData.issue.trim().length < 10) {
      newErrors.issue = "Please provide more details (at least 10 characters)"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    // In a real app, you would send this data to your backend
    console.log("Form submitted:", { ...formData, screenshot })

    // Show success message
    setSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: "", email: "", issue: "" })
      setScreenshot(null)
      setSubmitted(false)
      setErrors({})
    }, 3000)
  }

  if (submitted) {
    return (
      <section id="support-form" className="bg-muted/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-2xl border-primary/20 bg-primary/5">
            <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Thank You!</h3>
              <p className="text-muted-foreground">
                Your support request has been submitted successfully. Our team will get back to you within 24 hours.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="support-form" className="bg-muted/50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-balance md:text-4xl">Submit an Issue</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Can't find what you're looking for? Send us a message and we'll help you out.
          </p>
        </div>

        <Card className="mx-auto max-w-2xl">
          <CardHeader>
            <CardTitle>Contact Support</CardTitle>
            <CardDescription>
              Fill out the form below and our support team will respond within 24 hours.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <Label htmlFor="name">
                  Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? "border-destructive" : ""}
                />
                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
              </div>

              {/* Issue Description */}
              <div className="space-y-2">
                <Label htmlFor="issue">
                  Describe the Issue <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="issue"
                  name="issue"
                  placeholder="Please describe the issue you're experiencing in detail..."
                  rows={6}
                  value={formData.issue}
                  onChange={handleInputChange}
                  className={errors.issue ? "border-destructive" : ""}
                />
                {errors.issue && <p className="text-sm text-destructive">{errors.issue}</p>}
              </div>

              {/* Screenshot Upload */}
              <div className="space-y-2">
                <Label htmlFor="screenshot">Upload Screenshot (Optional)</Label>
                <div className="flex items-center gap-4">
                  <Input id="screenshot" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById("screenshot")?.click()}
                    className="w-full"
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    {screenshot ? screenshot.name : "Choose File"}
                  </Button>
                </div>
                {errors.screenshot && <p className="text-sm text-destructive">{errors.screenshot}</p>}
                {screenshot && !errors.screenshot && (
                  <p className="text-sm text-muted-foreground">File selected: {screenshot.name}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button type="submit" size="lg" className="w-full">
                Submit Issue
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
