import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import { ContactInfo } from '../types/portfolio';

interface ContactSectionProps {
  contact: ContactInfo;
  onOpenEditor: () => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ contact, onOpenEditor }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please add a clear subject (at least 3 characters).';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const socialChannels = [
    {
      key: 'email',
      label: 'Email',
      displayValue: contact.email,
      href: `mailto:${contact.email}`,
      isExternal: false,
      icon: Mail,
      copyValue: contact.email,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      displayValue: contact.linkedinLabel,
      href: contact.linkedinUrl,
      isExternal: true,
      icon: Linkedin,
      copyValue: contact.linkedinUrl || contact.linkedinLabel,
    },
    {
      key: 'github',
      label: 'GitHub',
      displayValue: contact.githubLabel,
      href: contact.githubUrl,
      isExternal: true,
      icon: Github,
      copyValue: contact.githubUrl || contact.githubLabel,
    },
    {
      key: 'instagram',
      label: 'Instagram (Optional)',
      displayValue: contact.instagramLabel,
      href: contact.instagramUrl,
      isExternal: true,
      icon: Instagram,
      copyValue: contact.instagramUrl || contact.instagramLabel,
    },
  ];

  return (
    <section id="contact" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-cyan-300">
            Get in Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            {contact.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 pt-1">{contact.subheading}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Editable Social & Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            {socialChannels.map((channel) => {
              const Icon = channel.icon;
              const isConfigured = !channel.isExternal || /^https?:\/\//i.test(channel.href);
              const isCopied = copiedKey === channel.key;

              return (
                <div
                  key={channel.key}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0B1120] p-4 transition-colors hover:border-[#1677FF]/45"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1677FF]/30 bg-[#1677FF]/10 text-cyan-300 shrink-0">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">{channel.label}</p>
                      <p className="text-sm font-medium text-white truncate">
                        {channel.displayValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(channel.key, channel.copyValue)}
                      title={`Copy ${channel.label}`}
                      aria-label={`Copy ${channel.label}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-white hover:border-white/25 transition-colors"
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4 text-cyan-300" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>

                    {isConfigured ? (
                      <a
                        href={channel.href}
                        target={channel.isExternal ? '_blank' : undefined}
                        rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                        title={`Open ${channel.label}`}
                        aria-label={`Open ${channel.label}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-[#1677FF]/50 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenEditor}
                        title={`Configure ${channel.label}`}
                        aria-label={`Configure ${channel.label}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-[#1677FF]/50 transition-colors"
                      >
                        <SlidersHorizontal className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit email &amp; social profile placeholders</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#0B1120] p-6 sm:p-8"
          >
            {submittedData ? (
              <div className="space-y-5 py-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/10 text-cyan-300">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Message Validated &amp; Ready
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Thank you, <span className="font-medium text-white">{submittedData.name}</span>. Your message about{' '}
                    <span className="font-medium text-cyan-300">{submittedData.subject}</span> has been validated. You can open your mail client to send it directly to{' '}
                    <span className="text-white">{contact.email}</span>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(
                      submittedData.subject,
                    )}&body=${encodeURIComponent(
                      `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`,
                    )}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1677FF] px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white hover:bg-[#2b84ff] transition-colors"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="rounded-lg border border-white/15 px-4 py-2.5 min-h-[42px] text-sm font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Your full name"
                      className={`w-full rounded-lg border bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#1677FF]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@example.com"
                      className={`w-full rounded-lg border bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#1677FF]'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, subject: e.target.value }));
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    placeholder="Hackathon collaboration, project inquiry, or hello"
                    className={`w-full rounded-lg border bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.subject
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#1677FF]'
                    }`}
                  />
                  {errors.subject && (
                    <p role="alert" className="text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share your idea, question, or message..."
                    className={`w-full rounded-lg border bg-[#05070D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#1677FF]'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-400">
                    All fields are validated before dispatch.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1677FF] px-6 py-3 min-h-[44px] text-sm font-semibold text-white hover:bg-[#2b84ff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
