import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class GeminiService {
  private readonly logger = new Logger(GeminiService.name);
  private readonly apiKey = "AIzaSyDlh8A-6MK8B9Munm-vXcjo-ctV7uxBqoY";
  private readonly apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

  async interpretarComando(mensagem: string, contexto: string): Promise<string> {
    try {
      const prompt = `${contexto}\n\nMensagem do usuário: ${mensagem}\n\nResponda de forma natural, amigável e focada em ajudar o usuário a entender, contratar ou tirar dúvidas sobre o produto de monitoramento de pipelines. Não forneça comandos, apenas converse e oriente.`;
      const response = await axios.post(
        `${this.apiUrl}?key=${this.apiKey}`,
        {
          contents: [{ parts: [{ text: prompt }] }]
        }
      );
      const resposta = response.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
      this.logger.log(`BOt respondeu: ${resposta}`);
      return resposta;
    } catch (error) {
      this.logger.error('Erro ao consultar ChicoBot:', error);
      return '';
    }
  }
}
