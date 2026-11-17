'use client';

import { useState } from 'react';
import { sendInquiry } from '@/services/inquiry.service';
import type { Inquiry } from '@/services/inquiry.service';

export type InquiryStatus = 'idle' | 'sending' | 'error';

export function useInquiry() {
  const [status, setStatus] = useState<InquiryStatus>('idle');

  const submit = async (inquiry: Inquiry): Promise<boolean> => {
    setStatus('sending');
    const sent = await sendInquiry(inquiry);
    setStatus(sent ? 'idle' : 'error');
    return sent;
  };

  return { status, submit };
}
