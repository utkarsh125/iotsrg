"use client";

import { Card, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { SocialLinks } from "@/components/social-links";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, fullName, subject, description }),
      });
      if (!res.ok) throw new Error("Network response was not ok");
      setSuccess("Message sent successfully!");
      setEmail("")
      setFullName("");
      setSubject("");
      setDescription("");
    } catch (err) {
      console.error(err);
      setError("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-16 md:py-24">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center space-y-6 mb-12"
      >
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl heading-1 white-silver-gradient font-roboto">
          Get in Touch
        </h1>
        <p className="text-xl body-text text-muted-foreground">
          Have questions about IoT security or interested in collaborating with us? We'd love to hear from you.
        </p>
      </motion.div>

      {/* Contact Form Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-2xl mx-auto"
      >
        <Card className="glass-card-featured">
          <CardContent className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
              <div className="rounded-full bg-primary/20 p-5 mx-auto">
                <Mail className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold heading-2 gradient-heading-2 font-roboto text-center">
                Send Us a Message
              </h2>
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-gray-300 rounded p-3"
              />
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full border border-gray-300 rounded p-3"
              />
              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className="w-full border border-gray-300 rounded p-3"
              />
              <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="w-full border border-gray-300 rounded p-3 h-32 resize-none"
              />
              {error && <p className="text-red-500 text-center">{error}</p>}
              {success && <p className="text-green-500 text-center">{success}</p>}
              <Button type="submit" size="lg" className="mx-auto px-8 py-4 text-lg h-auto" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="max-w-3xl mx-auto mt-16 text-center space-y-8"
      >
        <h2 className="text-2xl font-bold heading-2 gradient-heading-2 font-roboto">Connect With Us</h2>
        <p className="text-muted-foreground">
          Follow us on social media to stay updated with our latest research, events, and community activities.
        </p>
        <div className="mt-8">
          <SocialLinks />
        </div>
      </motion.div>
    </div>
  );
}
