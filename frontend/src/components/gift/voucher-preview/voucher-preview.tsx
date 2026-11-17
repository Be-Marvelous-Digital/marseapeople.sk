import Image from 'next/image';
import type { VoucherFile } from '@/content/gifts';
import { publicFileSize } from './voucher-preview.helpers';
import './voucher-preview.less';

interface VoucherPreviewProps {
  voucher: VoucherFile;
}

interface DownloadLinkProps {
  href: string;
  type: string;
  label: string;
}

const DownloadLink = ({ href, type, label }: DownloadLinkProps) => (
  <a href={href} download className="voucher-preview__download">
    <span className="voucher-preview__file" aria-hidden="true">
      {type}
    </span>
    <span className="voucher-preview__text">
      <span className="voucher-preview__label">{label}</span>
      <span className="voucher-preview__meta">
        {type} · {publicFileSize(href)}
      </span>
    </span>
    <svg className="voucher-preview__arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        className="voucher-preview__arrow-head"
        d="M12 3v11m0 0-4.5-4.5M12 14l4.5-4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  </a>
);

export const VoucherPreview = ({ voucher }: VoucherPreviewProps) => (
  <figure className="voucher-preview">
    <div className="voucher-preview__stage">
      <a
        href={voucher.pdf}
        download
        className="voucher-preview__image-link"
        aria-label={`${voucher.alt}, stiahnuť PDF`}
      >
        <Image
          src={voucher.image}
          alt={voucher.alt}
          width={voucher.width}
          height={voucher.height}
          sizes="(max-width: 899px) 90vw, 40vw"
          className="voucher-preview__image"
        />
      </a>
    </div>
    <figcaption className="voucher-preview__actions">
      <DownloadLink href={voucher.pdf} type="PDF" label="Stiahnuť na tlač" />
      <DownloadLink href={voucher.png} type="PNG" label="Stiahnuť obrázok" />
    </figcaption>
  </figure>
);
