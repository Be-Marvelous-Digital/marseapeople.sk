import { typo } from '@unite/contracts';
import type { LegalDocument as LegalDocumentData, LegalTable } from '@/content/legal';
import { ConsentSettingsButton } from '@/components/consent/consent-settings-button/consent-settings-button';
import { pillClassName } from '@/components/ui/pill-button/pill-button.helpers';
import './legal-document.less';

interface LegalDocumentProps {
  document: LegalDocumentData;
}

interface LegalTableViewProps {
  table: LegalTable;
}

const LegalTableView = ({ table }: LegalTableViewProps) => (
  <div className="legal-document__table-wrap">
    <table className="legal-document__table">
      <thead>
        <tr>
          {table.columns.map((column) => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, index) => (
              <td key={table.columns[index]} data-label={table.columns[index]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const LegalDocument = ({ document }: LegalDocumentProps) => (
  <div className="legal-document">
    <p className="legal-document__updated">Účinné od {document.updated}</p>
    <p className="legal-document__intro">{typo(document.intro)}</p>
    {document.sections.map((section) => (
      <section key={section.heading} className="legal-document__section">
        <h2 className="legal-document__heading">{section.heading}</h2>
        {section.items && (
          <ul className="legal-document__list">
            {section.items.map((item) => (
              <li key={item}>{typo(item)}</li>
            ))}
          </ul>
        )}
        {section.paragraphs?.map((paragraph) => (
          <p key={paragraph} className="legal-document__text">
            {typo(paragraph)}
          </p>
        ))}
        {section.table && <LegalTableView table={section.table} />}
        {section.consentButton && (
          <ConsentSettingsButton className={pillClassName({ variant: 'ink', size: 'md' })}>
            Zmeniť nastavenia cookies
          </ConsentSettingsButton>
        )}
      </section>
    ))}
  </div>
);
