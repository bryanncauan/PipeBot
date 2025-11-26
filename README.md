# WhatsApp Pipeline Monitor Bot

Este projeto é um bot de WhatsApp construído com NestJS e whatsapp-web.js para atendimento e venda de um produto de monitoramento de pipelines. Inclui integração criativa com um microserviço Python para análise de sentimento ou automação inteligente.

## Estrutura
- **NestJS**: Backend principal, integra whatsapp-web.js, fluxo de atendimento/venda, comunicação com Python.
- **Python**: Microserviço para análise de sentimento ou respostas inteligentes.

## Como rodar o projeto

1. Instale as dependências do microserviço Python:
   ```bash
   cd python_service
   pip install -r requirements.txt
   python app.py
   ```
   O microserviço Flask ficará disponível em http://localhost:5001

2. Instale as dependências do backend (caso não tenha feito):
   ```bash
   cd backend
   npm install
   ```

3. Certifique-se de ter o Google Chrome instalado em:
   `C:\Program Files\Google\Chrome\Application\chrome.exe`
   (ou ajuste o caminho em `bot.service.ts` se necessário)

4. Rode o backend NestJS:
   ```bash
   npm run start
   ```

5. Escaneie o QR code no terminal para autenticar o WhatsApp.

---

## Customização
- Fluxo do bot: `backend/src/bot/bot.service.ts`
- Microserviço Python: `python_service/app.py`

Se precisar de ajuda, só pedir!

---

> Substitua este README conforme evoluir o projeto.