import OpenAI from 'openai';

const ZAI_BASE_URL = 'https://api.z.ai/api/paas/v4/';

export async function sendMessageToAI(message: string): Promise<string> {
  const apiKey = import.meta.env.VITE_ZAI_API_KEY;

  if (!apiKey || apiKey === 'your_zai_api_key_here') {
    throw new Error('Please set your Z.AI API key in the .env file (VITE_ZAI_API_KEY)');
  }

  const client = new OpenAI({
    apiKey,
    baseURL: ZAI_BASE_URL,
    dangerouslyAllowBrowser: true,
  });

  try {
    const completion = await client.chat.completions.create({
      model: 'glm-4.7-flash',
      messages: [
        { role: 'system', content: 'You are a helpful AI assistant called Gemini.' },
        { role: 'user', content: message },
      ],
    });

    const text = completion.choices[0]?.message?.content;

    if (!text) {
      throw new Error('No response received from AI');
    }

    return text;
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(err.message);
    }
    throw new Error('An unexpected error occurred');
  }
}
