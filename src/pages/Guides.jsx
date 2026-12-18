import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { guides, getGuide } from '../data/guides.js';
import { company } from '../data/company.js';
import FaqList from '../components/FaqList.jsx';
import LeadForm from '../components/LeadForm.jsx';
import './Marketing.css';

function GuideList() {
  return (
    <section className="container">
      <div className="page-head">
        <span className="eyebrow">// Guides</span>
        <h1>Software buying <span className="gradient-text">guides</span></h1>
        <p className="page-head__lead">Straight answers on cost, options and trade-offs — including when you should not buy custom software.</p>
      </div>
      <div className="mk-grid" style={{ paddingBottom: '4rem' }}>
        {guides.map((g) => (
          <Link key={g.slug} to={`/guides/${g.slug}`} className="mk-card glass">
            <h2 className="mk-h2" style={{ fontSize: '1.15rem', marginBottom: 0 }}>{g.title}</h2>
            <p>{g.metaDescription}</p>
            <span className="mk-card__link">Read guide <ArrowRight size={14} /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Section({ s }) {
  return (
    <section>
      <h2>{s.h}</h2>
      {s.p?.map((t) => <p key={t}>{t}</p>)}
      {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
      {s.table && (
        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead><tr>{s.table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
            <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function GuideArticle({ g }) {
  const others = guides.filter((o) => o.slug !== g.slug);
  return (
    <article className="container">
      <div className="guide">
        <nav className="mk-crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/guides">Guides</Link></nav>
        <h1>{g.title}</h1>
        <p className="guide__meta">Updated <time dateTime={g.updated}>{new Date(g.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time> · {company.legalName}</p>
        <div className="mk-answer glass">
          <strong>Short answer</strong>
          <p>{g.summary}</p>
        </div>
        {g.sections.map((s) => <Section key={s.h} s={s} />)}
        <div style={{ marginTop: '2.5rem' }}><FaqList faqs={g.faqs} /></div>
        <div style={{ marginTop: '2.5rem' }}><LeadForm source={`guide-${g.slug}`} heading="Want a quote for your own project?" /></div>
        <h2>More guides</h2>
        <ul>{others.map((o) => <li key={o.slug}><Link to={`/guides/${o.slug}`}>{o.title}</Link></li>)}</ul>
      </div>
    </article>
  );
}

export default function Guides() {
  const { slug } = useParams();
  if (!slug) return <GuideList />;
  const g = getGuide(slug);
  if (!g) return <Navigate to="/guides" replace />;
  return <GuideArticle g={g} />;
}
