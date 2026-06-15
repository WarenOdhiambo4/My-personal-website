// pages/api/lead.js
// Receives form submission, writes to Airtable Leads table

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, business, problem } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  try {
    const response = await fetch(
      `https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/${encodeURIComponent('Leads')}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.AIRTABLE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fields: {
            name,
            email,
            business,
            problem_description: problem,
            source: 'Portfolio Website',
            status: 'New',
            submitted_at: new Date().toISOString(),
          },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text();
      console.error('Airtable error:', err);
      throw new Error('Airtable write failed');
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Lead submission error:', error);
    return res.status(500).json({ error: 'Submission failed' });
  }
}
