// Ferramenta para formatar e disparar e-mails de orçamento com design premium inspirado na referência
import nodemailer from 'nodemailer'; // Uso de import (ES Modules) compatível com o ambiente Vite

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

function generateEmailHTML(data) {
  const nomeCliente = data.nome_completo || 'Cliente';
  
  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirmação de Orçamento - Cerne</title>
  <!-- Importação de fontes elegantes do Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap" rel="stylesheet">
</head>
<body style="margin: 0; padding: 0; background-color: #FDFBF7; font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1A1815; -webkit-font-smoothing: antialiased;">
  
  <!-- Tabela Wrapper Principal com o fundo off-white quente da marca -->
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #FDFBF7; padding: 40px 10px;">
    <tr>
      <td align="center">
        <!-- Container Principal com bordas elegantes e sombra sutil -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; background-color: #ffffff; border: 1px solid rgba(26, 24, 21, 0.08); overflow: hidden; box-shadow: 0 4px 20px rgba(26, 24, 21, 0.03);">
          
          <!-- Cabeçalho / Logotipo Minimalista Cerne -->
          <tr>
            <td style="padding: 40px 40px 30px 40px; text-align: center;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="center">
                    <!-- Logotipo com fonte serifada e subtexto espaçado conforme a identidade visual -->
                    <div style="font-family: 'Playfair Display', Georgia, serif; font-size: 28px; font-weight: 600; color: #1A1815; letter-spacing: 0.18em; text-transform: uppercase; line-height: 1;">
                      CERNE
                    </div>
                    <div style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 9px; font-weight: 500; color: #6B6459; letter-spacing: 0.38em; text-transform: uppercase; margin-top: 8px; line-height: 1;">
                      ARQUITETURA & INTERIORES
                    </div>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-top: 15px; font-size: 11px; color: #6B6459; font-weight: 500; letter-spacing: 0.05em;">
                    ORÇAMENTO #${Math.floor(1000 + Math.random() * 9000)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
 
          <!-- Linha Divisória Elegante -->
          <tr>
            <td style="padding: 0 40px;">
              <div style="height: 1px; background-color: rgba(26, 24, 21, 0.08); width: 100%;"></div>
            </td>
          </tr>
 
          <!-- Conteúdo Principal -->
          <tr>
            <td style="padding: 40px 40px 30px 40px;">
              <!-- Título Serifado Elegante -->
              <h1 style="margin: 0 0 20px 0; font-family: 'Playfair Display', Georgia, serif; font-size: 26px; font-weight: 500; color: #1A1815; line-height: 1.3;">
                Recebemos sua solicitação de orçamento
              </h1>
              
              <p style="margin: 0 0 16px 0; font-size: 15px; line-height: 1.6; color: #1A1815;">
                Olá, <strong>${nomeCliente}</strong>,
              </p>
 
              <p style="margin: 0 0 32px 0; font-size: 15px; line-height: 1.6; color: #6B6459;">
                Agradecemos pelo seu contato e preferência pela Cerne. Nossa equipe já iniciou a análise dos detalhes fornecidos para elaborar uma proposta conceitual e financeira personalizada para o seu espaço.
              </p>
 
              <!-- Resumo do Projeto (Container em Bege Claro) -->
              <div style="background-color: #F5F0EB; border: 1px solid rgba(26, 24, 21, 0.06); padding: 28px; margin-bottom: 32px;">
                <h3 style="margin: 0 0 20px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #1A1815; font-family: 'Plus Jakarta Sans', sans-serif;">
                  Especificações do Projeto
                </h3>
                
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size: 14px; color: #1A1815; font-family: 'Plus Jakarta Sans', sans-serif;">
                  <tr>
                    <td style="padding: 8px 0; color: #6B6459; width: 40%; border-bottom: 1px solid rgba(26, 24, 21, 0.06);">Serviço:</td>
                    <td style="padding: 8px 0; font-weight: 600; color: #1A1815; border-bottom: 1px solid rgba(26, 24, 21, 0.06);">${data.tipo_servico || 'Não informado'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #6B6459; border-bottom: 1px solid rgba(26, 24, 21, 0.06);">Metragem:</td>
                    <td style="padding: 8px 0; font-weight: 600; color: #1A1815; border-bottom: 1px solid rgba(26, 24, 21, 0.06);">${data.metragem_aproximada || 'Não informada'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #6B6459; border-bottom: 1px solid rgba(26, 24, 21, 0.06);">Prazo Desejado:</td>
                    <td style="padding: 8px 0; font-weight: 600; color: #1A1815; border-bottom: 1px solid rgba(26, 24, 21, 0.06);">${data.prazo_desejado || 'Não informado'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #6B6459; border-bottom: 1px solid rgba(26, 24, 21, 0.06);">CEP do Projeto:</td>
                    <td style="padding: 8px 0; font-weight: 600; color: #1A1815; border-bottom: 1px solid rgba(26, 24, 21, 0.06);">${data.cep || 'Não informado'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0 0 0; color: #6B6459; vertical-align: top;">Descrição:</td>
                    <td style="padding: 10px 0 0 0; font-weight: 500; color: #1A1815; line-height: 1.6;">${data.descricao_projeto || 'Nenhuma observação adicional'}</td>
                  </tr>
                </table>
              </div>
 
              <!-- Próximos Passos -->
              <h3 style="margin: 0 0 16px 0; font-family: 'Playfair Display', Georgia, serif; font-size: 18px; font-weight: 500; color: #1A1815;">
                Próximas Etapas
              </h3>
              
              <ul style="margin: 0 0 32px 0; padding-left: 20px; font-size: 14px; line-height: 1.8; color: #6B6459;">
                <li style="margin-bottom: 8px;">Estudo preliminar de viabilidade e escopo do projeto.</li>
                <li style="margin-bottom: 8px;">Definição de estimativas e cronograma personalizado.</li>
                <li style="margin-bottom: 0;">Entrada em contato via WhatsApp/Telefone (<strong>${data.telefone || 'cadastrado'}</strong>) ou e-mail para alinhamento inicial.</li>
              </ul>
 
              <!-- Botão de Ação CTA (Design Reto e Elegante da Cerne) -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 32px; width: 100%;">
                <tr>
                  <td align="center">
                    <a href="https://wa.me/55${(data.telefone || '').replace(/\D/g, '')}" target="_blank" style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; font-weight: 600; color: #FDFBF7; background-color: #1A1815; text-decoration: none; padding: 16px 32px; border: 1px solid #1A1815; display: inline-block; letter-spacing: 0.1em; text-transform: uppercase; transition: all 0.3s ease;">
                      Falar com Arquiteto no WhatsApp &rarr;
                    </a>
                  </td>
                </tr>
              </table>
 
              <p style="margin: 0; font-size: 14px; color: #6B6459; line-height: 1.6;">
                Atenciosamente,<br>
                <strong style="color: #1A1815;">Cerne Arquitetura & Interiores</strong>
              </p>
            </td>
          </tr>
 
          <!-- Rodapé Escuro Premium -->
          <tr>
            <td style="background-color: #1A1815; padding: 40px; color: #FDFBF7; font-size: 12px; text-align: center; line-height: 1.8; font-family: 'Plus Jakarta Sans', sans-serif;">
              <p style="margin: 0 0 12px 0; font-size: 14px; color: #FFFFFF; font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase;">
                Cerne Arquitetura & Interiores
              </p>
              <p style="margin: 0 0 20px 0; color: #6B6459;">
                Caso tenha alguma dúvida, fale conosco através do e-mail <a href="mailto:${process.env.EMAIL_USER}" style="color: #A87F4D; text-decoration: none; font-weight: 600;">${process.env.EMAIL_USER}</a>.
              </p>
              <p style="margin: 0; color: rgba(253, 251, 247, 0.4); font-size: 11px; letter-spacing: 0.05em;">
                © ${new Date().getFullYear()} Cerne. Todos os direitos reservados.
              </p>
            </td>
          </tr>
 
        </table>
      </td>
    </tr>
  </table>
 
</body>
</html>
  `;
}

async function sendOrcamentoEmail(orcamentoData, recipientEmail) {
  const targetEmail = recipientEmail || orcamentoData.email || process.env.EMAIL_USER;

  const mailOptions = {
    from: `"Cerne Projetos" <${process.env.EMAIL_USER}>`,
    to: targetEmail,
    subject: `Recebimento de Orçamento - ${orcamentoData.tipo_servico || 'Projeto'} (${orcamentoData.nome_completo})`,
    html: generateEmailHTML(orcamentoData),
  };

  return await transporter.sendMail(mailOptions);
}

export { sendOrcamentoEmail }; // Exportação via ES Modules