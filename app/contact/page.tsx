"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("https://formsubmit.co/ajax/rblbankltd09@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: "New Contact Message from GuideGo!",
          _template: "table",
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setError("Failed to send message. Please try again later.");
      }
    } catch (err) {
      setError("An error occurred. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactCards = [
    {
      icon: Mail,
      title: "Email Us",
      detail: "rblbankltd09@gmail.com",
      description: "We respond within 24 hours",
      link: "mailto:rblbankltd09@gmail.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      detail: "+91 7304 613437",
      description: "Mon-Sat, 9 AM - 6 PM IST",
      link: "tel:+917304613437",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      detail: "Location",
      description: "Click to see map",
      link: "https://maps.google.com/?q=https://share.google/doURMfgkByoYQ1JtB",
    },
    {
      icon: Clock,
      title: "Working Hours",
      detail: "Mon - Sat",
      description: "9:00 AM - 6:00 PM IST",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="w-full bg-gradient-to-b from-teal-600 via-teal-500 to-teal-400 pt-32 pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center text-center">
            <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl md:text-6xl">
              Get in Touch
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/90 sm:text-xl">
              Have questions about traveling in Maharashtra? We're here to help!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards Section */}
      <section className="w-full py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card, index) => {
              const IconComponent = card.icon;
              const content = (
                <>
                  {/* Icon */}
                  <div className="mb-4 inline-flex rounded-lg bg-teal-100 p-3">
                    <IconComponent size={28} className="text-teal-600" />
                  </div>

                  {/* Title */}
                  <h3 className="mb-2 text-lg font-bold text-gray-900">{card.title}</h3>

                  {/* Detail */}
                  <p className="mb-2 text-sm font-semibold text-gray-900">{card.detail}</p>

                  {/* Description */}
                  <p className="text-sm text-gray-600">{card.description}</p>
                </>
              );

              if (card.link) {
                return (
                  <a
                    key={index}
                    href={card.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-white p-6 shadow-lg transition-transform duration-300 hover:shadow-xl hover:scale-105 cursor-pointer block"
                  >
                    {content}
                  </a>
                );
              }
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-white p-6 shadow-lg transition-transform duration-300 hover:shadow-xl"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="w-full bg-white py-16">
        <div className="mx-auto max-w-2xl px-6">
          <div className="mb-12">
            <h2 className="mb-3 text-3xl font-bold text-gray-900">Send us a Message</h2>
            <p className="text-gray-600">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* FormSubmit Configuration */}
            <input type="hidden" name="_subject" value="New Contact Message from GuideGo!" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            
            {/* Name */}
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-900">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-900">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
              />
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="mb-2 block text-sm font-medium text-gray-900">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="How can we help?"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-900">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us more about your inquiry..."
                rows={5}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>

            {/* Success Message */}
            {submitted && (
              <div className="rounded-lg bg-green-50 p-4 text-center text-green-700">
                Thank you for your message! We'll get back to you soon.
              </div>
            )}
            
            {/* Error Message */}
            {error && (
              <div className="rounded-lg bg-red-50 p-4 text-center text-red-700">
                {error}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full bg-gray-100 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-gray-900">Find Us on Map</h2>
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.5673095029537!2d72.87765!3d19.076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9d5d5d5d5d5%3A0x5d5d5d5d5d5d5d5d!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
