import { FormEvent, useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  Facebook,
  Instagram,
  Send,
  Phone,
  ExternalLink,
} from 'lucide-react';
import { profileConfig } from '../../data/profile';

export function ContactApp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [mailtoLaunched, setMailtoLaunched] = useState(false);
  const [copied, setCopied] = useState(false);

  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    facebook: Facebook,
    instagram: Instagram,
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const openMailtoFallback = (
    trimmedName: string,
    trimmedEmail: string,
    trimmedMessage: string
  ) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );
    window.location.href = `mailto:${profileConfig.email}?subject=${subject}&body=${body}`;
    setMailtoLaunched(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSentSuccess(false);
    setMailtoLaunched(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSending(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profileConfig.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            _subject: `Portfolio Inquiry from ${trimmedName}`,
            _template: 'table',
          }),
        }
      );

      const data = (await response.json()) as {
        success?: string | boolean;
        message?: string;
      };
      if (!response.ok || (data.success !== true && data.success !== 'true')) {
        throw new Error(data.message || 'Could not send message via form service.');
      }

      setSentSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      openMailtoFallback(trimmedName, trimmedEmail, trimmedMessage);
      setError(
        'Direct form service was unavailable, so your default email client was opened as a fallback.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
          Comm-Link // Direct Channel
        </p>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          {profileConfig.contact.headline}
        </h2>
        <p className="mt-1 text-xs text-slate-300">
          {profileConfig.contact.supportingText}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        {/* Direct Channels & Socials */}
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-white/10 bg-slate-900/55 p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Email Address
            </p>
            <a
              href={`mailto:${profileConfig.email}`}
              className="mt-1 block break-all text-xs font-medium text-cyan-300 hover:underline"
            >
              {profileConfig.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-950/70 px-3 py-1.5 font-mono text-[11px] text-slate-200 transition hover:border-cyan-400/40"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/55 p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Phone
            </p>
            <a
              href={`tel:${profileConfig.phone.replace(/\s+/g, '')}`}
              className="mt-1 inline-flex items-center gap-2 text-xs font-medium text-slate-100 hover:text-cyan-300"
            >
              <Phone className="h-3.5 w-3.5 text-cyan-400" />
              <span>{profileConfig.phone}</span>
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/55 p-4">
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Social Profiles
            </p>
            <div className="grid grid-cols-2 gap-2">
              {profileConfig.socials.map((social) => {
                const Icon = socialIcons[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-200 transition hover:border-cyan-400/45 hover:text-white"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Icon className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span className="truncate">{social.label}</span>
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-slate-500" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/55 p-5 lg:col-span-3"
        >
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project or opportunity..."
              className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200"
            >
              {error}
            </p>
          )}

          {sentSuccess && (
            <p
              role="status"
              className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200"
            >
              Message delivered successfully to {profileConfig.email}. Thank you for reaching out!
            </p>
          )}

          {mailtoLaunched && !error && (
            <p className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-200">
              Email client opened to send your message to {profileConfig.email}.
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-500/20 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-cyan-500/30 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5 text-cyan-300" />
              <span>{sending ? 'Transmitting...' : 'Send Message'}</span>
            </button>

            <a
              href={`mailto:${profileConfig.email}`}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-300"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Open Mail App</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
