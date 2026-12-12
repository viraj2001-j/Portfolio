'use client';
import { useRef, useState } from 'react';
import { Check, Copy, ArrowDownToLine } from 'lucide-react';
import SplitHeading from '@/motion/SplitHeading';
import Reveal from '@/motion/Reveal';
import MaskImage from '@/motion/MaskImage';
import { person } from '@/data/content';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      /* Clipboard blocked: the address is still a visible link. */
    }
  };

  return (
    <section id="get-in-touch" className="contact tone-violet" tabIndex={-1}>
      <div className="wrap">
        <div className="contact-intro">
          <div className="contact-copy">
            <SplitHeading className="display" by="words">Let&apos;s create something together</SplitHeading>
            <Reveal as="p" className="lead">
              I&apos;m open to new projects, creative ideas and chances to be part of your vision. I usually reply within 24 hours.
            </Reveal>
          </div>
          <MaskImage
            className="contact-photo"
            src="/media/portrait/viraj-alt.webp"
            small="/media/portrait/viraj-alt-640.webp"
            alt="Viraj in a dark suit and tie, full-length studio portrait"
            ratio="2 / 3"
            sizes="(max-width: 900px) 70vw, 340px"
          />
        </div>
        <Reveal className="contact-mail">
          <a href={`mailto:${person.email}`} className="contact-email" data-cursor="Write">{person.email}</a>
          <button type="button" className="copy" onClick={copy}>
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            <span>{copied ? 'Copied' : 'Copy address'}</span>
          </button>
          <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
        </Reveal>
        <Reveal as="ul" items=":scope > li" className="contact-links">
          <li><span>WhatsApp</span><a href={person.whatsapp} target="_blank" rel="noopener noreferrer">{person.phone}</a></li>
          <li><span>Phone</span><a href={person.phoneHref}>{person.phone}</a></li>
          <li><span>GitHub</span><a href={person.github} target="_blank" rel="noopener noreferrer">viraj2001-j</a></li>
          <li><span>Based in</span><p>{person.location}, Sri Lanka</p></li>
        </Reveal>
        <Reveal>
          <a className="btn btn--ink" href={person.resume} download><ArrowDownToLine size={18} aria-hidden="true" /><span className="btn-label">Download my CV</span></a>
        </Reveal>
      </div>
    </section>
  );
}
