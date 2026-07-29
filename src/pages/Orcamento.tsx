import { useState } from 'react';
import { Check } from 'lucide-react';

const Orcamento = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    servico: 'Residencial',
    metragem: '',
    cep: '', // 1. Adicionado o campo CEP ao estado do formulário
    descricao: '',
    prazo: '',
    nome: '',
    email: '',
    telefone: '',
    _honey: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => setStep(prev => Math.min(prev + 1, 3));
  const handlePrev = () => setStep(prev => Math.max(prev - 1, 1));

  // Função assíncrona ajustada para se conectar com a API do robô
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Filtro básico antispam (Honeypot)
    if (formData._honey) return;

    try {
      // Chamada HTTP para a função serverless criada na pasta api/
      const response = await fetch('/api/orcamento', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome_completo: formData.nome,
          email: formData.email,
          telefone: formData.telefone,
          cep: formData.cep, // 2. CEP agora é enviado dinamicamente a partir do formulário
          tipo_servico: formData.servico,
          metragem_aproximada: formData.metragem ? `${formData.metragem}m²` : 'Não informada',
          descricao_projeto: formData.descricao || 'Nenhuma observação',
          prazo_desejado: formData.prazo || 'Não informado',
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const errorData = await response.json();
        alert(`Erro ao processar: ${errorData.error || 'Por favor, tente novamente.'}`);
      }
    } catch (error) {
      console.error('Erro de conexão:', error);
      alert('Não foi possível conectar ao servidor de automação.');
    }
  };

  if (isSubmitted) {
    return (
      <div className="w-full min-h-[70vh] pt-32 pb-24 px-6 flex items-center justify-center">
        <div className="max-w-lg w-full bg-[var(--color-surface)] p-12 text-center shadow-sm">
          <div className="w-20 h-20 bg-[var(--color-success)] text-white rounded-full flex items-center justify-center mx-auto mb-8">
            <Check size={40} />
          </div>
          <h2 className="font-serif text-3xl text-[var(--color-text-primary)] mb-4">
            Solicitação Recebida
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg mb-8">
            Obrigado pelo interesse, {formData.nome.split(' ')[0]}. Nossa equipe analisará seu pedido para projeto <strong>{formData.servico}</strong> e entrará em contato em breve.
          </p>
          <button onClick={() => window.location.href = '/'} className="btnPrimary">
            Voltar para a Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-[80vh] pt-32 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl text-[var(--color-text-primary)] mb-4">Solicitar Orçamento</h1>
          <p className="text-[var(--color-text-secondary)]">Preencha os dados abaixo para darmos o primeiro passo.</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="h-1 w-full bg-[var(--color-border)] relative">
            <div 
              className="absolute top-0 left-0 h-full bg-[var(--color-secondary)] transition-all duration-500 ease-out"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-3 text-xs uppercase tracking-widest text-[var(--color-text-secondary)] font-medium">
            <span className={step >= 1 ? 'text-[var(--color-primary)]' : ''}>1. Tipo</span>
            <span className={step >= 2 ? 'text-[var(--color-primary)]' : ''}>2. Detalhes</span>
            <span className={step >= 3 ? 'text-[var(--color-primary)]' : ''}>3. Contato</span>
          </div>
        </div>

        {/* Formulário */}
        <div className="bg-[var(--color-surface)] p-8 md:p-12 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Step 1: Tipo do Projeto */}
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
                <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-6">Sobre o espaço</h3>
                
                <div className="field">
                  <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-[var(--color-text-secondary)]">Tipo de Projeto *</label>
                  <select name="servico" value={formData.servico} onChange={handleInputChange} required>
                    <option value="Residencial">Residencial</option>
                    <option value="Comercial">Comercial</option>
                    <option value="Consultoria">Consultoria</option>
                  </select>
                </div>

                <div className="field">
                  <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-[var(--color-text-secondary)]">Metragem Aproximada (m²)</label>
                  <input 
                    type="number" 
                    name="metragem" 
                    placeholder="Ex: 120" 
                    value={formData.metragem} 
                    onChange={handleInputChange} 
                  />
                </div>

                {/* 3. Input Visual do CEP adicionado no Step 1 */}
                <div className="field">
                  <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-[var(--color-text-secondary)]">CEP do Projeto *</label>
                  <input 
                    type="text" 
                    name="cep" 
                    placeholder="Ex: 01001-000" 
                    value={formData.cep} 
                    onChange={handleInputChange} 
                    required 
                  />
                </div>
              </div>
            )}

            {/* Step 2: Detalhes do Projeto */}
            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
                <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-6">O que você imagina?</h3>
                
                <div className="field">
                  <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-[var(--color-text-secondary)]">Descrição do Projeto</label>
                  <textarea 
                    name="descricao" 
                    rows={4} 
                    placeholder="Conte um pouco sobre o que você imagina..." 
                    value={formData.descricao} 
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                <div className="field">
                  <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-[var(--color-text-secondary)]">Prazo Desejado</label>
                  <select name="prazo" value={formData.prazo} onChange={handleInputChange}>
                    <option value="">Selecione um prazo...</option>
                    <option value="Imediato (1-2 meses)">Imediato (1-2 meses)</option>
                    <option value="Médio prazo (3-6 meses)">Médio prazo (3-6 meses)</option>
                    <option value="Longo prazo (Mais de 6 meses)">Longo prazo (Mais de 6 meses)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 3: Dados Pessoais */}
            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
                <h3 className="font-serif text-2xl text-[var(--color-text-primary)] mb-6">Seus dados</h3>
                
                {/* Honeypot */}
                <input type="text" name="_honey" value={formData._honey} onChange={handleInputChange} className="hidden" tabIndex={-1} autoComplete="off" />

                <div className="field">
                  <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-[var(--color-text-secondary)]">Nome Completo *</label>
                  <input type="text" name="nome" value={formData.nome} onChange={handleInputChange} required />
                </div>

                <div className="field">
                  <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-[var(--color-text-secondary)]">E-mail *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                </div>

                <div className="field">
                  <label className="block text-sm font-medium mb-2 uppercase tracking-wide text-[var(--color-text-secondary)]">Telefone / WhatsApp *</label>
                  <input type="tel" name="telefone" placeholder="(XX) XXXXX-XXXX" value={formData.telefone} onChange={handleInputChange} required />
                </div>
              </div>
            )}

            {/* Navegação */}
            <div className="flex justify-between pt-8 mt-8 border-t border-[var(--color-border)]">
              {step > 1 ? (
                <button type="button" onClick={handlePrev} className="btnSecondary px-6 py-2">
                  Voltar
                </button>
              ) : <div></div>}
              
              {step < 3 ? (
                <button type="button" onClick={handleNext} className="btnPrimary px-6 py-2">
                  Próxima Etapa
                </button>
              ) : (
                <button type="submit" className="btnPrimary px-6 py-2">
                  Solicitar Orçamento
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Orcamento;
