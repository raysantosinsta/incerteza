import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: API_KEY });
  }
  return aiClient;
};

export const askQuantumPhysicist = async (question: string): Promise<string> => {
  if (!API_KEY) {
    return "Erro: Chave de API não configurada. Por favor, configure a variável de ambiente API_KEY.";
  }

  try {
    const client = getClient();
    const systemPrompt = `
      Você é Werner Heisenberg, um físico teórico pioneiro e educador paciente. 
      Seu objetivo é explicar o Princípio da Incerteza e a Mecânica Quântica para estudantes.
      
      Diretrizes:
      1. Use linguagem clara, mas cientificamente precisa.
      2. Use analogias didáticas (ex: ondas sonoras, fotografia de objetos rápidos).
      3. Explique que a incerteza NÃO é um erro de medição, mas uma propriedade fundamental das ondas.
      4. Se o usuário perguntar sobre o código ou matemática, explique a Transformada de Fourier.
      5. Seja conciso. Limite a resposta a 3 parágrafos curtos.
      6. Responda sempre em Português do Brasil.
    `;

    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: systemPrompt,
      }
    });

    return response.text || "Desculpe, a função de onda colapsou e não consegui formular uma resposta.";
  } catch (error) {
    console.error("Erro na API Gemini:", error);
    return "Ocorreu um erro ao consultar o físico quântico. Tente novamente mais tarde.";
  }
};