import { ContactDetails } from '@/components/contact/contact-details/contact-details';
import { ContactForm } from '@/components/contact/contact-form/contact-form';
import './page-view.less';
import './kontakt-view.less';

export const KontaktView = () => (
  <main className="page-view">
    <div className="page-view__inner kontakt-view__grid">
      <ContactDetails />
      <ContactForm />
    </div>
  </main>
);
