'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  EMAIL_ERROR,
  NAME_ERROR,
  PHONE_ERROR,
  isValidEmail,
  isValidName,
  isValidPhone,
  normalizePhone,
} from '@/helpers/contact';
import { buildMailto } from '@/helpers/mailto';
import { useInquiry } from '@/hooks/useInquiry';
import { MESSAGE_MAX_LENGTH } from '@/services/inquiry.service';
import { PillButton } from '@/components/ui/pill-button/pill-button';
import { TextField } from '@/components/ui/text-field/text-field';
import './contact-form.less';

export const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const { status, submit } = useInquiry();
  const ready =
    isValidName(name) && isValidEmail(email) && isValidPhone(phone) && Boolean(message.trim());
  const sending = status === 'sending';
  const mailto = buildMailto(`Správa z webu od ${name}`, [
    message,
    '',
    `Meno: ${name}`,
    `E-mail: ${email}`,
    phone && `Telefón: ${phone}`,
  ]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    if (!ready) {
      setAttempted(true);
      return;
    }
    const ok = await submit({
      email,
      name,
      phone: normalizePhone(phone),
      sprava: message,
      zdroj: 'kontakt',
    });
    if (ok) setSent(true);
  };

  if (sent) {
    return (
      <div className="contact-form contact-form--sent" data-reveal="100" role="status">
        <div className="contact-form__thanks">Ďakujeme!</div>
        <p className="contact-form__thanks-text">Správu sme dostali. Ozveme sa ti do 24 hodín.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" data-reveal="100" onSubmit={handleSubmit} noValidate>
      <h2 className="contact-form__title">Napíš nám</h2>
      <TextField
        label="Meno"
        value={name}
        onChange={setName}
        placeholder="Ako ťa máme osloviť?"
        autoComplete="name"
        surface="paper"
        required
        error={isValidName(name) ? undefined : NAME_ERROR}
        showError={attempted}
      />
      <TextField
        label="E-mail"
        type="email"
        value={email}
        onChange={setEmail}
        placeholder="kam ti odpíšeme"
        autoComplete="email"
        surface="paper"
        required
        error={isValidEmail(email) ? undefined : EMAIL_ERROR}
        showError={attempted}
      />
      <TextField
        label="Telefón"
        type="tel"
        value={phone}
        onChange={setPhone}
        placeholder="0911 123 456"
        autoComplete="tel"
        surface="paper"
        required
        error={isValidPhone(phone) ? undefined : PHONE_ERROR}
        showError={attempted}
      />
      <TextField
        label="Správa"
        rows={5}
        maxLength={MESSAGE_MAX_LENGTH}
        value={message}
        onChange={setMessage}
        placeholder="Pýtaj sa na čokoľvek: výstroj, miesto, deti, firemné akcie…"
        surface="paper"
        required
        error={message.trim() ? undefined : 'Napíš nám správu.'}
        showError={attempted}
      />
      {status === 'error' && (
        <p className="contact-form__error" role="alert">
          Odoslanie sa nepodarilo. Skús to znova alebo nám <a href={mailto}>napíš e-mail</a>.
        </p>
      )}
      <PillButton
        type="submit"
        variant="ink"
        size="lg"
        aria-disabled={!ready || sending}
        className="contact-form__submit"
      >
        {sending ? 'Odosielam…' : 'Odoslať správu →'}
      </PillButton>
      <p className="contact-form__note">
        Údaje použijeme len na odpoveď. Viac v{' '}
        <a href="/ochrana-osobnych-udajov" target="_blank" rel="noopener">
          zásadách ochrany osobných údajov
        </a>
        .
      </p>
    </form>
  );
};
