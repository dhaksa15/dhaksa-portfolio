"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Phone, ExternalLink, Send, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "@/components/shared/social-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { AnimatedWrapper } from "@/components/shared/animated-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { socialLinks, profile } from "@/lib/constants";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.enum(["Internship Inquiry", "Research Collaboration", "General", "Other"]),
  message: z.string().min(20, "Message must be at least 20 characters").max(1000, "Message must be 1000 characters or less"),
  honeypot: z.string().max(0),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [submittedData, setSubmittedData] = useState<ContactForm | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { honeypot: "" },
  });

  async function onSubmit(data: ContactForm) {
    if (data.honeypot) return;
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const responseData = await res.json();

      if (!res.ok) {
        throw new Error(responseData.message || "Failed to send");
      }

      setSubmittedData(data);
      setStatus("success");
      reset();
    } catch (err) {
      const error = err as Error;
      setErrorMessage(error?.message || "Something went wrong. Please try again later.");
      setStatus("error");
    }
  }

  return (
    <div className="relative mx-auto max-w-6xl px-6 py-20 overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-10 -z-10 h-60 w-60 rounded-full bg-emerald-500/5 blur-3xl" />

      <AnimatedWrapper>
        <SectionHeading
          label="Contact"
          title="Get In Touch"
          description="Have a question, internship opportunity, or want to collaborate? I'd love to hear from you."
        />
      </AnimatedWrapper>

      <div className="grid md:grid-cols-3 gap-8 mt-10">
        {/* Info Column */}
        <AnimatedWrapper delay={0.1} className="space-y-6">
          {/* Contact Details Card */}
          <div className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-md p-6 shadow-sm hover:shadow-md transition-all hover:border-border/80 space-y-5">
            <h3 className="font-semibold text-lg tracking-tight border-b pb-2 text-foreground/90">Contact Info</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3 group">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Mail className="size-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Email</p>
                  <a href={`mailto:${profile.email}`} className="text-foreground hover:text-primary font-medium transition-colors break-all">
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Phone className="size-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Phone</p>
                  <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="text-foreground hover:text-primary font-medium transition-colors">
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <MapPin className="size-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Location</p>
                  <span className="text-foreground font-medium">{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Profiles Card */}
          <div className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-md p-6 shadow-sm hover:shadow-md transition-all hover:border-border/80 space-y-4">
            <h3 className="font-semibold text-lg tracking-tight border-b pb-2 text-foreground/90">Connect Elsewhere</h3>
            <div className="grid grid-cols-1 gap-2.5">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border/40 bg-card/20 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/40 hover:border-border transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <LinkedinIcon className="size-4 text-[#0A66C2]" /> LinkedIn
                </span>
                <ExternalLink className="size-3.5 opacity-60" />
              </a>

              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border/40 bg-card/20 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/40 hover:border-border transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <GithubIcon className="size-4" /> GitHub
                </span>
                <ExternalLink className="size-3.5 opacity-60" />
              </a>

              <a
                href={socialLinks.tryhackme}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border/40 bg-card/20 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/40 hover:border-border transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <ExternalLink className="size-4 text-rose-500" /> TryHackMe
                </span>
                <ExternalLink className="size-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </AnimatedWrapper>

        {/* Form Column */}
        <AnimatedWrapper delay={0.2} className="md:col-span-2">
          <div className="rounded-2xl border border-border/50 bg-card/30 backdrop-blur-md p-6 md:p-8 shadow-sm hover:shadow-md transition-all">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center text-center py-8"
                >
                  <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-5">
                    <CheckCircle2 className="size-10" />
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-foreground">Message Sent Successfully!</h3>
                  <p className="text-muted-foreground mt-3 max-w-md text-sm leading-relaxed">
                    Thanks for reaching out, <span className="font-semibold text-foreground">{submittedData?.name}</span>. 
                    I have received your inquiry regarding <span className="font-medium text-foreground">&quot;{submittedData?.subject}&quot;</span> and will get back to you at <span className="font-medium text-foreground">{submittedData?.email}</span> as soon as possible.
                  </p>

                  <div className="mt-8 border-t w-full max-w-sm pt-6">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setStatus("idle");
                        setSubmittedData(null);
                      }}
                      className="gap-2 text-sm"
                    >
                      <RefreshCw className="size-4" /> Send Another Message
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                  noValidate
                >
                  {/* Honeypot Spam Protection */}
                  <input
                    type="text"
                    {...register("honeypot")}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Error Notification Alert */}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="flex gap-3 items-start border border-destructive/20 bg-destructive/10 text-destructive text-sm p-4 rounded-xl"
                    >
                      <AlertCircle className="size-5 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Failed to send message</p>
                        <p className="opacity-90 mt-0.5">{errorMessage}</p>
                      </div>
                    </motion.div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Name Field */}
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                      <Input
                        id="name"
                        {...register("name")}
                        aria-invalid={errors.name ? "true" : "false"}
                        placeholder="Alice Smith"
                        className="transition-all py-5 focus-visible:ring-primary/20 dark:bg-card/20"
                      />
                      {errors.name && (
                        <p className="text-xs font-medium text-destructive flex items-center gap-1">
                          <AlertCircle className="size-3" /> {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        {...register("email")}
                        aria-invalid={errors.email ? "true" : "false"}
                        placeholder="alice@example.com"
                        className="transition-all py-5 focus-visible:ring-primary/20 dark:bg-card/20"
                      />
                      {errors.email && (
                        <p className="text-xs font-medium text-destructive flex items-center gap-1">
                          <AlertCircle className="size-3" /> {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-sm font-medium">Subject</Label>
                    <select
                      id="subject"
                      {...register("subject")}
                      aria-invalid={errors.subject ? "true" : "false"}
                      className="w-full rounded-lg border border-input bg-card/20 px-3 py-2.5 text-sm outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
                    >
                      <option value="Internship Inquiry">Internship Inquiry</option>
                      <option value="Research Collaboration">Research Collaboration</option>
                      <option value="General">General / Hello</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.subject && (
                      <p className="text-xs font-medium text-destructive flex items-center gap-1">
                        <AlertCircle className="size-3" /> {errors.subject.message}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium">Message</Label>
                    <Textarea
                      id="message"
                      {...register("message")}
                      aria-invalid={errors.message ? "true" : "false"}
                      placeholder="Hi Dhaksa, I'd like to connect regarding an internship opportunity..."
                      rows={5}
                      className="transition-all focus-visible:ring-primary/20 dark:bg-card/20"
                    />
                    {errors.message && (
                      <p className="text-xs font-medium text-destructive flex items-center gap-1">
                        <AlertCircle className="size-3" /> {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={status === "loading" || isSubmitting}
                    className="w-full py-6 text-sm font-semibold gap-2 relative overflow-hidden group hover:scale-[1.01] active:scale-[0.99] transition-all"
                  >
                    {status === "loading" ? (
                      <span className="flex items-center gap-2">
                        <RefreshCw className="size-4 animate-spin" />
                        Sending secure message...
                      </span>
                    ) : (
                      <>
                        <Send className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        Send Message
                      </>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </AnimatedWrapper>
      </div>
    </div>
  );
}
