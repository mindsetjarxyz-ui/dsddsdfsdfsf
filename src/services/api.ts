import Bytez from 'bytez.js';

// ⚠️ ADD YOUR API KEYS FROM https://bytez.io
const API_KEYS = {
  main: import.meta.env.VITE_API_KEY_MAIN || 'YOUR_API_KEY_HERE',
  grammar: import.meta.env.VITE_API_KEY_GRAMMAR || 'YOUR_API_KEY_HERE',
  math: import.meta.env.VITE_API_KEY_MATH || 'YOUR_API_KEY_HERE',
  image: import.meta.env.VITE_API_KEY_IMAGE || 'YOUR_API_KEY_HERE',
};

const bytezSdk = new Bytez(API_KEYS.main);
const grammarSdk = new Bytez(API_KEYS.grammar);
const mathSdk = new Bytez(API_KEYS.math);
const imageSdk = new Bytez(API_KEYS.image);

export interface GenerateResponse {
  success: boolean;
  output: string;
  error?: string;
}

function cleanText(text: string): string {
  return text.replace(/#/g, '').replace(/\*/g, '').replace(/'/g, '').replace(/`/g, '').trim();
}

function extractOutput(response: any): string {
  if (typeof response === 'string') return response;
  if (response.output) {
    const output = response.output;
    if (typeof output === 'string') return output;
    if (typeof output === 'object' && output.text) return output.text;
    if (Array.isArray(output) && output.length > 0) return String(output[0]);
    if (output.content) return output.content;
    if (output.message?.content) return output.message.content;
    return JSON.stringify(output);
  }
  return JSON.stringify(response);
}

export async function generateText(prompt: string, systemPrompt?: string): Promise<GenerateResponse> {
  try {
    const model = bytezSdk.model('openai/gpt-4o');
    const defaultSystem = 'You are a professional AI writing assistant. Write clean text only.';
    const messages = [
      { role: 'system' as const, content: systemPrompt || defaultSystem },
      { role: 'user' as const, content: prompt },
    ];
    const result = await model.run(messages);
    if (result.error) return { success: false, output: '', error: String(result.error) };
    const output = extractOutput(result);
    return output ? { success: true, output: cleanText(output) } : { success: false, output: '', error: 'No output' };
  } catch (err: unknown) {
    return { success: false, output: '', error: (err as any)?.message || 'Error' };
  }
}

export async function checkGrammar(text: string, context?: string): Promise<GenerateResponse> {
  try {
    const model = grammarSdk.model('openai/gpt-4o');
    const prompt = `Fix grammar in: "${text}"${context ? ` Context: ${context}` : ''}`;
    const response = await model.run([{ role: 'user', content: prompt }]);
    if (response.error) return { success: false, output: '', error: String(response.error) };
    const output = extractOutput(response);
    return output ? { success: true, output } : { success: false, output: '', error: 'No response' };
  } catch (err: unknown) {
    return { success: false, output: '', error: (err as any)?.message || 'Error' };
  }
}

export async function solveMath(problem: string): Promise<GenerateResponse> {
  try {
    const model = mathSdk.model('openai/gpt-4o');
    const prompt = `Solve this problem: ${problem}. Provide step-by-step solution.`;
    const response = await model.run([{ role: 'user', content: prompt }]);
    if (response.error) return { success: false, output: '', error: String(response.error) };
    const output = extractOutput(response);
    return output ? { success: true, output } : { success: false, output: '', error: 'No response' };
  } catch (err: unknown) {
    return { success: false, output: '', error: (err as any)?.message || 'Error' };
  }
}

export async function generateImage(prompt: string): Promise<GenerateResponse> {
  try {
    const model = imageSdk.model('stabilityai/stable-diffusion-xl-base-1.0');
    const response = await model.run(`${prompt}, high quality, detailed, professional`);
    if (response.error) return { success: false, output: '', error: String(response.error) };
    const output = extractOutput(response);
    return output ? { success: true, output } : { success: false, output: '', error: 'No image' };
  } catch (err: unknown) {
    return { success: false, output: '', error: (err as any)?.message || 'Error' };
  }
}

export async function humanizeText(text: string, tone: string): Promise<GenerateResponse> {
  try {
    const model = bytezSdk.model('openai/gpt-4o');
    const prompt = `Rewrite in ${tone} tone: "${text}"`;
    const response = await model.run([{ role: 'user', content: prompt }]);
    if (response.error) return { success: false, output: '', error: String(response.error) };
    const output = extractOutput(response);
    return output ? { success: true, output: cleanText(output) } : { success: false, output: '', error: 'No response' };
  } catch (err: unknown) {
    return { success: false, output: '', error: (err as any)?.message || 'Error' };
  }
}

export function formatOutputText(text: string): string {
  if (!text) return '';
  const paragraphs = text.split(/\n\n+/);
  return paragraphs.map(p => `<p className="mb-3">${p.replace(/\n/g, '<br />')}</p>`).join('');
}
