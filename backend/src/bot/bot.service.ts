import { Injectable, Logger, OnModuleInit, Inject, forwardRef } from '@nestjs/common';
import { Client, LocalAuth, Message } from 'whatsapp-web.js';
import * as qrcode from 'qrcode-terminal';
import axios from 'axios';
import { GeminiService } from '../gemini/gemini.service';


@Injectable()
export class BotService implements OnModuleInit {
  private client: Client;
  private readonly logger = new Logger(BotService.name);
  private qrGenerated = false;

  constructor(
    private readonly geminiService: GeminiService,
  ) {}

  onModuleInit() {
    this.client = new Client({
      authStrategy: new LocalAuth(),
      puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
      },
    });


    this.client.on('qr', (qr) => {
      if (!this.qrGenerated) {
        qrcode.generate(qr, { small: true });
        this.logger.log('QR code gerado para autenticação.');
        this.qrGenerated = true;
      } else {
        this.logger.log('Aguardando autenticação do QR code já gerado...');
      }
    });

    this.client.on('ready', () => {
      this.logger.log('Bot WhatsApp pronto!');
      this.qrGenerated = false;
    });

    this.client.on('message', async (msg: Message) => {
      await this.handleMessage(msg);
    });

    this.client.initialize();
  }

  async handleMessage(msg: Message) {
    // Ignora mensagens de grupos
    if (msg.from && msg.from.endsWith('@g.us')) {
      this.logger.log('Mensagem de grupo ignorada.');
      return;
    }

    const text = msg.body;
    const contexto = 'Você é o PipeBot, assistente do sistema de monitoramento de pipelines. Responda de forma útil, objetiva e sempre focada em ajudar o usuário a monitorar, configurar ou entender o funcionamento do sistema.';

    // Tenta resposta com IA Gemini
    try {
      const respostaIa = await this.geminiService.interpretarComando(text, contexto);
      if (respostaIa && respostaIa.length > 0) {
        await msg.reply(respostaIa);
        return;
      }
    } catch (e) {
      this.logger.error('Erro ao consultar GeminiService', e);
    }

    // Fallback: análise de sentimento Python
    try {
      const res = await axios.post('http://localhost:5001/sentiment', { text });
      const mood = res.data.mood;
      if (mood === 'negativo') {
        await msg.reply('Percebi que você está insatisfeito. Posso ajudar em algo específico sobre pipelines?');
      } else if (mood === 'positivo') {
        await msg.reply('Adoro seu entusiasmo! Vamos turbinar seu monitoramento de pipelines!');
      } else {
        await msg.reply('Estou aqui para ajudar com monitoramento de pipelines. Como posso te ajudar?');
      }
    } catch (e) {
      this.logger.error('Erro ao consultar microserviço Python', e);
      await msg.reply('Estou com dificuldades técnicas, tente novamente em instantes.');
    }
  }
}
