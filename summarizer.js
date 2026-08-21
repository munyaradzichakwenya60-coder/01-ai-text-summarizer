/**
 * Project 1: AI Text Summarizer
 * Emganwini Nedbank Hub | Master Project Portfolio
 * Created by Tonde
 */

const fs = require('fs');
const path = require('path');

try { require('dotenv').config(); } catch {}
try {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const t = line.trim();
      if (t && !t.startsWith('#') && t.includes('=')) {
        const i = t.indexOf('=');
        const k = t.slice(0, i).trim();
        const v = t.slice(i + 1).trim();
        if (!process.env[k]) process.env[k] = v;
      }
    }
  }
} catch {}

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.OPENAI_API_KEY;
const isGeminiKey = apiKey && apiKey.startsWith('AIzaSy');

async function summarizeText(text, temperature = 0.7) {
  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    throw new Error('Invalid input: Text to summarize cannot be empty.');
  }

  if (isGeminiKey) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: 'Summarize in exactly 3 sentences' }] },
        contents: [{ parts: [{ text }] }]
      })
    });
    const data = await response.json();
    if (data.error) throw new Error(data.error.message || 'Gemini API Error');
    return data.candidates[0].content.parts[0].text.trim();
  }

  const OpenAI = require('openai');
  const openai = new OpenAI({ apiKey: apiKey || 'dummy-key' });
  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: 'Summarize in exactly 3 sentences' },
      { role: 'user', content: text }
    ],
    temperature: temperature,
  });
  return response.choices[0]?.message?.content?.trim();
}

const sampleText = `Artificial intelligence (AI) has revolutionized how humans interact with technology, automating routine tasks and enabling complex data analyses at unprecedented speeds. Across healthcare, finance, transportation, and education, machine learning algorithms and large language models parse vast quantities of unstructured information to identify trends and make actionable predictions. However, the rapid proliferation of artificial intelligence also introduces critical challenges, including algorithmic bias, data privacy concerns, displacement of conventional labor forces, and ethical dilemmas surrounding autonomous decision-making.`;

async function main() {
  console.log('=== AI Text Summarizer (Project 1) ===\n');
  const textToProcess = process.argv.slice(2).join(' ') || sampleText;
  console.log('Generating 3-sentence summary...\n');
  try {
    const summary = await summarizeText(textToProcess);
    console.log('--- 3-Sentence Summary ---');
    console.log(summary);
  } catch (err) {
    console.error('Failed:', err.message);
  }
}

if (require.main === module) {
  main();
}

module.exports = { summarizeText };
