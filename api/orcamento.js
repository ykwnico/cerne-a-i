// api/orcamento.js
const { google } = require('googleapis');
const { sendOrcamentoEmail } = require('./lib/email_sender');

module.exports = async function handler(req, res) {
  // 1. Permite apenas requisições do tipo POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido. Use POST.' });
  }

  try {
    const dados = req.body;

    // Validação básica dos dados recebidos
    if (!dados.nome_completo || !dados.email) {
      return res.status(400).json({ error: 'Nome completo e e-mail são obrigatórios.' });
    }

    // 2. Autentica na API do Google Sheets usando as Variáveis de Ambiente da Vercel
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;

    // 3. Adiciona a linha com as informações na Planilha do Google Sheets (Nova estrutura com 10 colunas)
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'A:J',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          new Date().toLocaleDateString('pt-BR'), // A: Data
          dados.nome_completo,                    // B: Nome Completo
          dados.email,                            // C: E-mail
          dados.telefone || '',                   // D: Telefone
          dados.cep || '',                        // E: CEP (Novo campo integrado!)
          dados.tipo_servico || '',               // F: Tipo de Serviço
          dados.metragem_aproximada || '',        // G: Metragem Aproximada
          dados.descricao_projeto || '',          // H: Descrição do Projeto
          dados.prazo_desejado || '',             // I: Prazo Desejado
          'Enviado',                              // J: Status de Envio
        ]],
      },
    });

    // 4. Dispara o e-mail de confirmação para o cliente
    await sendOrcamentoEmail(dados);

    // 5. Retorna sucesso para o Frontend
    return res.status(200).json({ message: 'Orçamento registrado e e-mail enviado com sucesso!' });

  } catch (error) {
    console.error('Erro ao processar orçamento:', error);
    return res.status(500).json({ error: 'Erro interno ao salvar dados ou enviar e-mail.' });
  }
};
