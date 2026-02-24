"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";

// Web3Forms — free tier: 250 submissions/month, no account required for the key below.
// To use your own key: sign up at https://web3forms.com, enter connect@kalpatatva.com,
// and replace the value below with the access key you receive by email.
const WEB3FORMS_ACCESS_KEY = "faa924b1-8be4-4c6a-816e-393109eba8a3";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: "Kalpatatva Website",
          // Spread formData first, then override subject with a richer email subject line
          ...formData,
          subject: `New enquiry from ${formData.name}: ${formData.subject}`,
        }),
      });

      const json = await res.json();

      if (res.ok && json.success) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="organic" className="mb-4">Get in Touch</Badge>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            We&apos;d Love to{" "}
            <span className="text-brand-600">Hear from You</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Whether you&apos;re looking for bulk orders, retail partnerships, or just
            want to know more about our products — we&apos;re here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-brand-100 shadow-sm">
              <h3 className="font-display text-xl font-bold text-gray-900 mb-6">
                Contact Information
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-0.5">Address</p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      KALPATATVA CONSUMER PRODUCTS PRIVATE LIMITED
                      <br />
                      Kondapur, Hyderabad – 500084
                      <br />
                      Telangana, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-0.5">Email</p>
                    <a
                      href="mailto:connect@kalpatatva.com"
                      className="text-brand-600 text-sm hover:text-brand-700 transition-colors font-medium"
                    >
                      connect@kalpatatva.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-0.5">Phone</p>
                    <a
                      href="tel:+918500734056"
                      className="text-brand-600 text-sm hover:text-brand-700 transition-colors font-medium"
                    >
                      +91 85007 34056
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="mt-8 pt-6 border-t border-brand-100">
                <p className="text-sm text-gray-600 mb-3 font-medium">
                  Prefer to chat? Reach us instantly on WhatsApp:
                </p>
                <Button variant="whatsapp" className="w-full" asChild>
                  <a
                    href="https://wa.me/918500734056?text=Hi%20Kalpatatva!%20I%20am%20interested%20in%20your%20organic%20products."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            {/* Map embed placeholder */}
            {/* <div className="bg-white rounded-2xl border border-brand-100 shadow-sm overflow-hidden h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.9824839024!2d78.35178!3d17.46186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93b0b0b0b0b0%3A0x0!2sKondapur%2C%20Hyderabad%2C%20Telangana%20500084!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kalpatatva location"
              />
            </div> */}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl p-6 border border-brand-100 shadow-sm">
              <h3 className="font-display text-xl font-bold text-gray-900 mb-6">
                Send us a Message
              </h3>

              {status === "success" ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-brand-600" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-gray-900 mb-2">
                    Message Sent!
                  </h4>
                  <p className="text-gray-600 mb-6">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <Button onClick={() => setStatus("idle")} variant="outline">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Full Name *
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Subject *
                      </label>
                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. Bulk order enquiry"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Message *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirements, questions, or how we can help..."
                      rows={5}
                      required
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                      Something went wrong. Please try again or email us directly at{" "}
                      <a href="mailto:connect@kalpatatva.com" className="underline">
                        connect@kalpatatva.com
                      </a>
                    </p>
                  )}

                  <Button
                    type="submit"
                    className="w-full p-2"
                    size="lg"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </Button>

                  {/* <p className="text-xs text-gray-400 text-center">
                    We typically respond within 24 hours on business days.
                  </p> */}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
