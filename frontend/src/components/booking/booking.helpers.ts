import { formatEur } from '@unite/contracts';
import type { Sport, SportProgram } from '@/content/sports';
import { isValidEmail, isValidName, isValidPhone, normalizePhone } from '@/helpers/contact';
import { buildMailto } from '@/helpers/mailto';
import { formatPeople, getSport } from '@/helpers/sports';
import type { Inquiry, InquirySource } from '@/services/inquiry.service';
import type { BookingState } from '@/store/slices/booking.slice';

export interface BookingSelection {
  sport: Sport;
  program: SportProgram;
}

export function bookingSelection(state: BookingState): BookingSelection {
  const sport = getSport(state.sportId);
  const program = sport.programs[Math.min(state.programIndex, sport.programs.length - 1)]!;
  return { sport, program };
}

export interface BookingSubject {
  title: string;
  parts: string[];
  priceCents: number | null;
  perPerson: boolean;
}

export function bookingSubject(state: BookingState): BookingSubject {
  if (state.topic) {
    const { name, priceCents, perPerson } = state.topic;
    return { title: name, parts: [name], priceCents, perPerson };
  }
  const { sport, program } = bookingSelection(state);
  return {
    title: sport.name,
    parts: [sport.name, program.name],
    priceCents: program.priceCents,
    perPerson: true,
  };
}

export function bookingSummary(state: BookingState): string {
  const { parts, perPerson } = bookingSubject(state);
  return [...parts, ...(perPerson ? [formatPeople(state.people)] : [])].join(' · ');
}

export function bookingTotal(state: BookingState): string {
  const { priceCents, perPerson } = bookingSubject(state);
  if (priceCents === null) return perPerson ? 'cena na dopyt' : 'suma podľa dohody';
  return perPerson ? `orientačne ${formatEur(priceCents * state.people)}` : formatEur(priceCents);
}

export function canContinue(state: BookingState): boolean {
  if (state.step === 0) return true;
  return isValidName(state.name) && isValidEmail(state.email) && isValidPhone(state.phone);
}

function bookingSource(state: BookingState): InquirySource {
  if (!state.topic) return 'dopyt';
  return state.topic.perPerson ? 'vylet' : 'darcek';
}

export function bookingInquiry(state: BookingState): Inquiry {
  const { title, perPerson } = bookingSubject(state);
  return {
    email: state.email,
    name: state.name,
    phone: normalizePhone(state.phone),
    kurz: title,
    program: state.topic ? undefined : bookingSelection(state).program.name,
    pocet_osob: perPerson ? state.people : undefined,
    cena: bookingTotal(state),
    sprava: state.note,
    zdroj: bookingSource(state),
  };
}

export function bookingMailto(state: BookingState): string {
  return buildMailto(`Dopyt: ${bookingSubject(state).title}`, [
    bookingSummary(state),
    bookingTotal(state),
    '',
    `Meno: ${state.name}`,
    `E-mail: ${state.email}`,
    state.phone && `Telefón: ${state.phone}`,
    state.note && `Poznámka: ${state.note}`,
  ]);
}
