import { useState } from 'react';
import { Send, Check } from 'lucide-react';
import { api } from '../lib/api.js';
import { getAttribution, track } from '../lib/tracking.js';
import { serviceCategories } from '../data/services.js';

const BUDGETS = ['Not sure yet', 'Under ₹50,000', '₹50,000 – ₹1.5 lakh', '₹1.5 – 6 lakh', 'Above ₹6 lakh'];

/**
 * "Get a Free Software Estimate" form. Posts to the existing /api/leads
 * endpoint (which stores extra fields as-is), tagged with city, service and
 * campaign attribution so every enquiry can be traced to its source.
 */
export default function LeadForm({ city = '', defaultService = '', heading = 'Get a free software estimate', source = 'estimate-form' }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', service: defaultService, budget: BUDGETS[0], message: '' });
  const [state, setState] = useState('idle');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState('busy');
    try {
      await api.post('/api/leads', {
        ...form,
        message: form.message || `Estimate request: ${form.service || 'not specified'}`,
        type: 'estimate',
        city,
        source,
        attribution: getAttribution(),
      });
      track('generate_lead', { form: source, city: city || 'none', service: form.service || 'none' });
      setState('done');
    } catch {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <div className="lead-form glass lead-form--done" role="status">
        <span className="lead-form__tick"><Check size={28} /></span>
        <h3>Thank you, {form.name.split(' ')[0] || 'there'}!</h3>
        <p>We have your requirement and will call or WhatsApp you within one business day with next steps.</p>
      </div>
    );
  }

  return (
    <form className="lead-form glass" onSubmit={submit} aria-label={heading}>
      <h3>{heading}</h3>
      <p className="lead-form__sub">Free requirement discussion · fixed written quote · no obligation</p>
      <div className="lead-form__row">
        <div><label htmlFor={`${source}-name`}>Name *</label><input id={`${source}-name`} required value={form.name} onChange={set('name')} autoComplete="name" /></div>
        <div><label htmlFor={`${source}-phone`}>Phone / WhatsApp *</label><input id={`${source}-phone`} required type="tel" pattern="[0-9+\s\-]{10,15}" value={form.phone} onChange={set('phone')} autoComplete="tel" /></div>
      </div>
      <div className="lead-form__row">
        <div><label htmlFor={`${source}-email`}>Email</label><input id={`${source}-email`} type="email" value={form.email} onChange={set('email')} autoComplete="email" /></div>
        <div><label htmlFor={`${source}-company`}>Business name</label><input id={`${source}-company`} value={form.company} onChange={set('company')} autoComplete="organization" /></div>
      </div>
      <div className="lead-form__row">
        <div>
          <label htmlFor={`${source}-service`}>What do you need?</label>
          <select id={`${source}-service`} value={form.service} onChange={set('service')}>
            <option value="">Select a service</option>
            {serviceCategories.map((c) => (
              <optgroup key={c.slug} label={c.name}>
                {c.items.map((i) => <option key={i} value={i}>{i}</option>)}
              </optgroup>
            ))}
            <option value="Other">Something else</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${source}-budget`}>Approximate budget</label>
          <select id={`${source}-budget`} value={form.budget} onChange={set('budget')}>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor={`${source}-message`}>Tell us briefly about your business and requirement</label>
        <textarea id={`${source}-message`} rows={3} value={form.message} onChange={set('message')} />
      </div>
      {state === 'error' && <p className="lead-form__error" role="alert">Something went wrong. Please try again or contact us on WhatsApp.</p>}
      <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={state === 'busy'}>
        <Send size={16} /> {state === 'busy' ? 'Sending…' : 'Get my free estimate'}
      </button>
    </form>
  );
}
