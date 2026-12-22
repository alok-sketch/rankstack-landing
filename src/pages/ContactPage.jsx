import { useState } from 'react';
import { Mail, MessageSquare, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';

export function ContactPage() {
  usePageMeta({
    title: 'Contact — RankStack SEO & GEO Engine',
    description:
      'Reach out to the RankStack team at Screaming Pancakes for Pro early access, feedback, or support.',
    path: '/contact',
  });

  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Pro early access',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Enter your name';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Write at least 10 characters';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">
              Contact
            </p>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-4xl">
              Talk with the RankStack team.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#52525B]">
              Questions about how audits work, Pro early access, or partnerships? Send a note and we will reply within one business day.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-[#EAE6E1] bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                      Email
                    </p>
                    <p className="text-sm font-bold text-[#18181B]">hello@screamingpancakes.com</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#EAE6E1] bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                      Product team
                    </p>
                    <p className="text-sm font-bold text-[#18181B]">Screaming Pancakes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-2xl border border-[#EAE6E1] bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFDF5] text-[#047857]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-[#18181B]">Message received</h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#52525B]">
                    Thanks, {form.name}. We recorded your note regarding <span className="font-semibold text-[#18181B]">{form.topic}</span> and will reply to {form.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', topic: 'Pro early access', message: '' });
                    }}
                    className="mt-6 inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] px-4 text-sm font-semibold text-[#18181B] hover:border-[#EE8137]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between pb-1">
                      <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                        Name
                      </label>
                      {errors.name && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
                          <AlertCircle className="h-3 w-3" />
                          {errors.name}
                        </span>
                      )}
                    </div>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, name: e.target.value }));
                        if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                      }}
                      placeholder="Your name"
                      className="h-11 w-full rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] px-3.5 text-sm text-[#18181B] focus:border-[#EE8137] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between pb-1">
                      <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                        Email
                      </label>
                      {errors.email && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
                          <AlertCircle className="h-3 w-3" />
                          {errors.email}
                        </span>
                      )}
                    </div>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, email: e.target.value }));
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder="you@company.com"
                      className="h-11 w-full rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] px-3.5 text-sm text-[#18181B] focus:border-[#EE8137] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block pb-1 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                      className="h-11 w-full rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] px-3.5 text-sm text-[#18181B] focus:border-[#EE8137] focus:bg-white focus:outline-none"
                    >
                      <option>Pro early access</option>
                      <option>General question</option>
                      <option>Bug report or feedback</option>
                      <option>Partnership</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between pb-1">
                      <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                        Message
                      </label>
                      {errors.message && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
                          <AlertCircle className="h-3 w-3" />
                          {errors.message}
                        </span>
                      )}
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, message: e.target.value }));
                        if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                      }}
                      placeholder="Tell us about your website or what you want to compare..."
                      className="w-full rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3.5 text-sm text-[#18181B] focus:border-[#EE8137] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#D96B22]"
                  >
                    Send message
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

