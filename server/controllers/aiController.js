import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

export const rewriteBulletPoint = async (req, res) => {
  console.log("🤖 AI Rewrite Request Received!");
  console.log("🔑 API Key Exists:", !!process.env.GEMINI_API_KEY);

  try {
    const { text, role } = req.body;
    if (!text) return res.status(400).json({ message: 'Text is required' });

    console.log(`📝 Original Text: "${text}" | Role Context: "${role}"`);

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY, apiVersion: 'v1' });

    const prompt = `You are an expert resume writer. Rewrite the following bullet point to be highly professional, action-oriented, and impactful for a ${role || 'professional'} role. Keep it to one single sentence. Do not include any introductory text, quotes, or markdown formatting. Just return the rewritten sentence. Here is the draft: "${text}"`;

    console.log("⏳ Waiting for Gemini response...");
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    const generatedText = response.text.trim ? response.text.trim() : response.text().trim();

    console.log("✅ Gemini Success! Generated:", generatedText);
    res.status(200).json({ result: generatedText });

  } catch (error) {
    console.error('❌ GEMINI API ERROR DETAILED:', error);
    res.status(500).json({ message: 'Failed to rewrite text', error: error.message, stack: error.stack });
  }
};

export const analyseResume = async (req, res) => {
  try {
    const { resumeData } = req.body;
    if (!resumeData) return res.status(400).json({ message: 'resumeData is required' });
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY, apiVersion: 'v1' });
    const prompt = `You are an expert ATS resume reviewer. Review this resume JSON data. Return exactly a JSON object with a single key "suggestions" containing an array of 3 short, actionable, and specific strings on how to improve this resume for ATS and recruiters. Do not use markdown. Resume Data: ${JSON.stringify(resumeData)}`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    const text = response.text || (response.text && response.text());
    let parsed = null;
    try { parsed = JSON.parse(typeof text === 'function' ? text() : text); } catch { parsed = null; }
    if (!parsed || !Array.isArray(parsed.suggestions)) {
      return res.status(500).json({ message: 'Invalid analysis response' });
    }
    res.status(200).json(parsed);
  } catch (error) {
    res.status(500).json({ message: 'Failed to analyse resume', error: error.message });
  }
};

export const removeBackground = async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ message: 'image is required' });
    const base64Data = image.includes(',') ? image.split(',')[1] : image;
    const form = new FormData();
    form.append('image_file_b64', base64Data);
    form.append('size', 'auto');
    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: { 'X-Api-Key': process.env.REMOVE_BG_API_KEY },
      body: form,
    });
    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ message: 'remove.bg error', error: errText });
    }
    const buf = Buffer.from(await response.arrayBuffer());
    const resultB64 = buf.toString('base64');
    return res.status(200).json({ image: 'data:image/png;base64,' + resultB64 });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to remove background', error: error.message });
  }
};
