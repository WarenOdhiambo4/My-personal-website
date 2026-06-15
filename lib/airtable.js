// lib/airtable.js
// All Airtable API calls. Reads from environment variables.
// Never import API keys directly — always use process.env

const BASE_ID = process.env.AIRTABLE_BASE_ID;
const API_KEY = process.env.AIRTABLE_API_KEY;
const BASE_URL = `https://api.airtable.com/v0/${BASE_ID}`;

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

// ─── GENERIC FETCH ─────────────────────────────────────────────
async function fetchTable(tableName, params = '') {
  const encodedTable = encodeURIComponent(tableName);
  const res = await fetch(`${BASE_URL}/${encodedTable}${params}`, { headers });
  if (!res.ok) throw new Error(`Airtable fetch failed: ${tableName} — ${res.status}`);
  return res.json();
}

// ─── SITE CONFIG ────────────────────────────────────────────────
// Returns a flat key-value object from the Site Config table
// e.g. { profile_image_url: '...', tagline: '...', availability: '...' }
export async function getSiteConfig() {
  const data = await fetchTable('Site Config');
  return data.records.reduce((acc, record) => {
    if (record.fields.config_key) {
      acc[record.fields.config_key] = record.fields.config_value || '';
    }
    return acc;
  }, {});
}

// ─── CASE STUDIES ───────────────────────────────────────────────
export async function getCaseStudies() {
  const data = await fetchTable(
    'Case Studies',
    '?sort[0][field]=published_date&sort[0][direction]=desc'
  );
  return data.records.map((r) => ({ id: r.id, ...r.fields }));
}

export async function getCaseStudyBySlug(slug) {
  const data = await fetchTable(
    'Case Studies',
    `?filterByFormula={slug}="${slug}"`
  );
  if (!data.records.length) return null;
  return { id: data.records[0].id, ...data.records[0].fields };
}

// ─── PROJECTS ───────────────────────────────────────────────────
export async function getProjects() {
  const data = await fetchTable(
    'Projects',
    '?sort[0][field]=start_date&sort[0][direction]=desc'
  );
  return data.records.map((r) => ({ id: r.id, ...r.fields }));
}

// ─── TESTIMONIALS ───────────────────────────────────────────────
export async function getTestimonials() {
  const data = await fetchTable(
    'Testimonials',
    '?filterByFormula={permission_granted}=1'
  );
  return data.records.map((r) => ({ id: r.id, ...r.fields }));
}

// ─── SUBMIT LEAD ────────────────────────────────────────────────
export async function createLead(fields) {
  const res = await fetch(`${BASE_URL}/${encodeURIComponent('Leads')}`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ fields }),
  });
  if (!res.ok) throw new Error('Lead submission failed');
  return res.json();
}
