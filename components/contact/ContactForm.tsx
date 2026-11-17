'use client';

import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, CheckCircle2, ChevronDown, Paperclip, X } from 'lucide-react';
import Link from 'next/link';
import { Magnetic } from '@/components/motion/Magnetic';
import { RISE, SPRING, revealTransition } from '@/lib/motion';

const ACCEPTED_FILE_TYPES = '.pdf,.ppt,.pptx,.doc,.docx';
const MAX_FILE_SIZE_MB = 10;

type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  engagementType: string;
  company: string;
  message: string;
  submittedAt: string;
  fileName?: string;
  fileMimeType?: string;
  fileBase64?: string;
};

type ContactSubmissionResult = {
  ok?: boolean;
  message?: string;
  uploadError?: string | null;
};

const engagementOptions = [
  { label: 'Founder', value: 'Founder' },
  { label: 'Investor', value: 'Investor' },
  { label: 'CXO / Operator', value: 'CXO / Operator' },
  { label: 'Job Seeker', value: 'Job Seeker' },
  { label: 'Other', value: 'Other' },
];

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// `changeHref` is where "Change" next to a prefilled interest leads; null hides it, for a page that has no picker.
export function ContactForm({
  endpoint,
  compact = false,
  interest,
  changeHref = compact ? '#entry-points' : '/#entry-points',
}: {
  endpoint: string;
  compact?: boolean;
  interest?: string;
  changeHref?: string | null;
}) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const labelClass = 'text-navy/72';
  const optionalClass = 'text-navy/65';
  const inputClass =
    `contact-control ${compact ? 'h-11' : 'h-10'} w-full rounded-xl border border-navy/25 bg-transparent px-3.5 text-base text-navy outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-current placeholder:opacity-65 hover:border-navy/45 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm`;

  const clearError = () => {
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (file && file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setAttachedFile(null);
      setErrorMessage(`File is too large. Please choose a file under ${MAX_FILE_SIZE_MB}MB.`);
      setStatus('error');
      event.target.value = '';
      return;
    }
    setAttachedFile(file);
    clearError();
  };

  const removeFile = () => {
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const formData = new FormData(form);
      const payload: ContactPayload = {
        name: String(formData.get('name') ?? ''),
        email: String(formData.get('email') ?? ''),
        phone: String(formData.get('phone') ?? ''),
        engagementType: String(formData.get('engagementType') ?? ''),
        company: String(formData.get('company') ?? ''),
        message: `${interest ? `Interested in: ${interest}\n\n` : ''}${String(formData.get('message') ?? '')}`,
        submittedAt: new Date().toISOString(),
      };

      if (attachedFile) {
        payload.fileBase64 = await fileToBase64(attachedFile);
        payload.fileName = attachedFile.name;
        payload.fileMimeType = attachedFile.type || 'application/octet-stream';
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const responseText = await response.text();
      let result: ContactSubmissionResult;

      try {
        result = JSON.parse(responseText) as ContactSubmissionResult;
      } catch {
        throw new Error('The contact service is temporarily unavailable. Please try again shortly.');
      }

      if (!response.ok || !result.ok) {
        throw new Error(result.message ?? 'Submission failed. Please try again.');
      }
      if (result.uploadError) console.warn('Drive upload error:', result.uploadError);

      setStatus('success');
      setAttachedFile(null);
      form.reset();
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Submission failed. Please try again.');
    }
  };

  const surfaceClass = compact ? '' : 'border-y border-navy/10 bg-white/45 py-6 sm:px-6 lg:px-7 lg:py-5 xl:px-9 xl:py-7';

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: RISE }}
        animate={{ opacity: 1, y: 0 }}
        transition={revealTransition}
        className={`${surfaceClass} flex min-h-[340px] items-center justify-center text-center`}
        role="status"
      >
        <div>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={SPRING} className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-brand/10 text-brand">
            <CheckCircle2 className="size-7" />
          </motion.div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand">Message received</p>
          <h2 className="mt-2 font-display text-3xl font-medium text-navy">We&apos;ll be in touch.</h2>
          <p className="mt-3 text-sm text-navy/55">Your note is now with the Maxinor team.</p>
          <button type="button" onClick={() => setStatus('idle')} className="mt-7 min-h-11 text-sm font-semibold text-brand hover:underline">
            Send another message
          </button>
        </div>
      </motion.div>
    );
  }

  const fieldLabel = 'mb-1.5 block text-[11px] font-medium uppercase tracking-[0.22em]';

  const fields = {
    message: (
      <div key="message" className="group sm:col-span-2">
            <label htmlFor="contact-message" className={`${fieldLabel} ${labelClass}`}>I am looking for</label>
            <textarea id="contact-message" name="message" rows={compact ? 3 : 2} placeholder="A sentence or two about the outcome you need." className={`${inputClass} ${compact ? 'min-h-24 resize-y' : 'h-[62px] resize-none'} py-2.5 leading-relaxed`} required aria-required="true" disabled={status === 'submitting'} />
          </div>
    ),
    company: (
      <div key="company" className={`group ${compact ? 'sm:col-span-2' : ''}`}>
            <label htmlFor="contact-company" className={`${fieldLabel} ${labelClass}`}>Company / venture <span className={`normal-case tracking-normal ${optionalClass}`}>(Optional)</span></label>
            <input id="contact-company" name="company" type="text" autoComplete="organization" placeholder="Company or venture name" className={inputClass} disabled={status === 'submitting'} />
          </div>
    ),
    engagement: (
      <div key="engagement" className="group">
            <label htmlFor="contact-engagement" className={`${fieldLabel} ${labelClass}`}>I am</label>
            <div className="relative">
              <select id="contact-engagement" name="engagementType" defaultValue="" className={`${inputClass} appearance-none pr-10`} required aria-required="true" disabled={status === 'submitting'}>
                <option value="" disabled>Select one</option>
                {engagementOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/45" aria-hidden="true" />
            </div>
          </div>
    ),
    name: (
      <div key="name" className="group">
            <label htmlFor="contact-name" className={`${fieldLabel} ${labelClass}`}>Name <span className={`normal-case tracking-normal ${optionalClass}`}>(Optional)</span></label>
            <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your name" className={inputClass} disabled={status === 'submitting'} />
          </div>
    ),
    email: (
      <div key="email" className="group">
            <label htmlFor="contact-email" className={`${fieldLabel} ${labelClass}`}>Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" className={inputClass} required aria-required="true" disabled={status === 'submitting'} />
          </div>
    ),
    attachment: (
      <div key="attachment" className="group sm:order-1">
            <span id="attachment-label" className={`${fieldLabel} ${labelClass}`}>Attachment <span className={`normal-case tracking-normal ${optionalClass}`}>(Optional)</span></span>
            <span id="attachment-help" className="sr-only">Accepted formats: PDF, PPT, PPTX, DOC, or DOCX. Maximum size 10MB.</span>
            <input ref={fileInputRef} id="contact-attachment" name="attachment" type="file" accept={ACCEPTED_FILE_TYPES} className="sr-only" onChange={handleFileChange} disabled={status === 'submitting'} aria-labelledby="attachment-label attachment-help" />
            {attachedFile ? (
              <div className={`${inputClass} flex items-center gap-2`}>
                <Check className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate">{attachedFile.name}</span>
                <button type="button" onClick={removeFile} className="rounded-full p-1 opacity-50 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-brand" aria-label={`Remove ${attachedFile.name}`}>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <label htmlFor="contact-attachment" className={`${inputClass} flex cursor-pointer items-center gap-2 hover:border-brand`}>
                <Paperclip className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Attach file</span>
                <span className="ml-auto text-xs text-navy/65">PDF, PPT or DOC · 10MB</span>
              </label>
            )}
          </div>
    ),
    phone: (
      <div key="phone" className="group">
            <label htmlFor="contact-phone" className={`${fieldLabel} ${labelClass}`}>Phone number</label>
            <input id="contact-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" className={inputClass} required aria-required="true" disabled={status === 'submitting'} />
          </div>
    ),
  };

  return (
    <motion.div
      initial={false}
      className={surfaceClass}
    >
      <form onSubmit={handleSubmit} onChange={clearError} aria-label="Contact Maxinor" noValidate>
        {compact ? <h3 className="mb-5 font-display text-2xl font-medium tracking-tight text-navy md:text-3xl">Start a conversation</h3> : <div className="mb-4 border-b border-current/10 pb-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Start a conversation</p>
            <p className="whitespace-nowrap text-xs leading-none text-navy/65">
              Required unless marked optional
            </p>
          </div>
          <h2 className="mt-2 font-display text-xl font-medium tracking-tight text-navy sm:text-2xl">
            Tell us where you&apos;re headed.
          </h2>
        </div>}

        {interest && <motion.div key={interest} initial={{ opacity: 0, y: RISE }} animate={{ opacity: 1, y: 0 }} transition={revealTransition} className="mb-5 flex items-center justify-between gap-4 rounded-xl bg-navy/[0.04] px-3 py-3 text-sm"><p>Interested in <strong className="font-semibold">{interest}</strong></p>{changeHref && <Link href={changeHref} className="shrink-0 underline decoration-navy/30 underline-offset-4 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand">Change</Link>}</motion.div>}

        {status === 'error' && (
          <div className="mb-3 border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700" role="alert" aria-live="assertive">
            {errorMessage}
          </div>
        )}

        <div className={`grid gap-x-4 sm:grid-cols-2 ${compact ? 'gap-y-4' : 'gap-y-3'}`}>
          {(compact
            ? ['message', 'name', 'email', 'engagement', 'phone', 'company'] as const
            : ['message', 'company', 'engagement', 'name', 'email', 'attachment', 'phone'] as const
          ).map((field) => fields[field])}
        </div>

        <div className={compact ? 'mt-6 flex flex-wrap items-center justify-between gap-4' : ''}>
        {compact && <p className="max-w-xs text-xs leading-relaxed text-grey">Read our <Link href="/privacy" className="underline underline-offset-2 hover:text-navy">Privacy Policy</Link> for how we handle your enquiry.</p>}
        <Magnetic>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`press group/button flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 hover:bg-brand/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-60 ${compact ? 'bg-brand text-white' : 'mx-auto mt-4 bg-navy text-warm-white hover:bg-brand'}`}
        >
          <span>{status === 'submitting' ? 'Sending message...' : 'Send message'}</span>
          <ArrowRight className="size-4 transition-transform duration-300 group-hover/button:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
        </button>
        </Magnetic>
        </div>
      </form>
    </motion.div>
  );
}
