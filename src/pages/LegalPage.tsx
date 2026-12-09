import React from 'react';
import { Link } from 'react-router-dom';
import { PRIVACY, TERMS, type LegalBlock, type LegalDoc } from '../components/legal/legalDocs';

const slug = (heading: string) => heading.toLowerCase().replace(/^\d+\.\s*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const linkClass = 'font-semibold text-primary-700 underline decoration-primary-700/30 underline-offset-2 hover:decoration-primary-700';

/** Makes the e-mail address, the phone number and mentions of the other document clickable. */
function linkify(text: string, other: { label: string; to: string }): React.ReactNode[] {
  const pattern = new RegExp(`(contact@pawnsposes\\.com|\\+91 78951 08392|${other.label})`, 'g');
  return text.split(pattern).map((part, index) => {
    if (part === 'contact@pawnsposes.com') return <a key={index} href={`mailto:${part}`} className={linkClass}>{part}</a>;
    if (part === '+91 78951 08392') return <a key={index} href="https://wa.me/917895108392" target="_blank" rel="noopener noreferrer" className={linkClass}>{part}</a>;
    if (part === other.label) return <Link key={index} to={other.to} className={linkClass}>{part}</Link>;
    return part;
  });
}

const Block: React.FC<{ block: LegalBlock; other: { label: string; to: string } }> = ({ block, other }) => {
  if (block.type === 'list') {
    return (
      <ul className="list-disc space-y-2 pl-6 marker:text-primary-600">
        {block.items.map((item, index) => (
          <li key={index} className="pl-1">
            {item.lead && <strong className="font-semibold text-gray-950">{item.lead} </strong>}
            {linkify(item.text, other)}
          </li>
        ))}
      </ul>
    );
  }
  // The contact block arrives as one line; show it as three.
  const contact = block.text.match(/^(.+?) Email: (\S+) WhatsApp: (.+)$/);
  if (contact) {
    return (
      <p className="space-y-1">
        <span className="block font-semibold text-gray-950">{contact[1]}</span>
        <span className="block">Email: {linkify(contact[2], other)}</span>
        <span className="block">WhatsApp: {linkify(contact[3], other)}</span>
      </p>
    );
  }
  return (
    <p>
      {block.lead && <strong className="font-semibold text-gray-950">{block.lead} </strong>}
      {linkify(block.text, other)}
    </p>
  );
};

const Document: React.FC<{ doc: LegalDoc; other: { label: string; to: string } }> = ({ doc, other }) => (
  <article className="landing-font mx-auto max-w-3xl px-5 pb-24 pt-10 text-[1.0625rem] leading-8 text-gray-700 sm:px-8 sm:pt-14">
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">Legal</p>
    <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-5xl">{doc.title}</h1>
    <p className="mt-3 text-sm font-medium text-gray-500">Last updated: {doc.updated}</p>

    <div className="mt-8 space-y-4">
      {doc.intro.map((block, index) => (
        <Block key={index} block={block} other={other} />
      ))}
    </div>

    <nav aria-label="On this page" className="mt-10 rounded-2xl border border-black/[0.08] bg-[#fafaf7] p-5 sm:p-6">
      <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-gray-500">On this page</h2>
      <ol className="mt-3 grid gap-x-8 gap-y-1.5 text-base leading-7 sm:grid-cols-2">
        {doc.sections.map((section) => (
          <li key={section.heading}>
            <a href={`#${slug(section.heading)}`} className="text-gray-700 hover:text-primary-800 hover:underline">
              {section.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>

    {doc.sections.map((section) => (
      <section key={section.heading} id={slug(section.heading)} className="mt-12 scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-gray-950">{section.heading}</h2>
        <div className="mt-4 space-y-4">
          {section.blocks.map((block, index) => (
            <Block key={index} block={block} other={other} />
          ))}
        </div>
      </section>
    ))}

    <p className="mt-14 border-t border-black/[0.08] pt-6 text-sm text-gray-500">
      <Link to="/" className={linkClass}>Back to Pawnsposes</Link>
      {' · '}
      <Link to={other.to} className={linkClass}>{other.label}</Link>
    </p>
  </article>
);

export const TermsPage: React.FC = () => <Document doc={TERMS} other={{ label: 'Privacy Policy', to: '/privacy' }} />;
export const PrivacyPage: React.FC = () => <Document doc={PRIVACY} other={{ label: 'Terms of Service', to: '/terms' }} />;
