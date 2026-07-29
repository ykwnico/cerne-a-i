---
description: Este documento contém todo o mapeamento da identidade visual, componentes UI, estilos CSS, paleta de cores, estrutura de páginas e campos do formulário para que você possa recriar ou reaproveitar o front-end do zero em qualquer stack ou projeto.
---

# Especificação Completa do Front-End - Cerne Arquitetura & Interiores

Este documento contém todo o mapeamento da identidade visual, componentes UI, estilos CSS, paleta de cores, estrutura de páginas e campos do formulário para que você possa recriar ou reaproveitar o front-end do zero em qualquer stack ou projeto.

---

## 🎨 1. Identidade Visual & Design System

### 1.1 Paleta de Cores (CSS Custom Properties)
O projeto utiliza uma paleta de tons terrosos, dourado/bege minimalista e escuros profundos, conferindo um ar sofisticado e premium.

```css
:root {
  /* Cores Principais */
  --color-primary: #1A1815;        /* Preto Quente / Grafite Escuro */
  --color-secondary: #A87F4D;      /* Dourado Nobre / Bege Queimado */
  --color-accent: #C5A059;         /* Dourado Claro / Destaque */
  
  /* Backgrounds & Superfícies */
  --color-background: #FDFBF7;     /* Off-White Quente (Fundo Principal) */
  --color-surface: #F5F0EB;        /* Bege Claro (Cards e Contêineres) */
  --color-surface-hover: #EFE7DF;  /* Hover em Superfícies */
  
  /* Textos */
  --color-text-primary: #1A1815;  /* Texto Escuro */
  --color-text-secondary: #6B6459;/* Texto Cinza/Muted */
  --color-text-light: #FDFBF7;    /* Texto Claro em Fundos Escuros */
  
  /* Status & Utilitários */
  --color-error: #B91C1C;         /* Vermelho Erro */
  --color-success: #15803D;       /* Verde Sucesso */
  --color-border: rgba(26, 24, 21, 0.12); /* Bordas Sutis */
}
```

### 1.2 Tipografia
- **Títulos / Headings (`h1`, `h2`, `h3`, serif)**: Fontes de estilo Serifa Elegante (ex: *Playfair Display*, *Cormorant Garamond* ou *Cinzel*).
- **Corpo de Texto / Botões / Inputs (sans-serif)**: Fontes de estilo Sans-Serif Minimalista (ex: *Inter*, *Plus Jakarta Sans* ou *Montserrat*).

---

## 📐 2. Estrutura de Páginas & Navegação

### 2.1 Páginas do Site
1. **Home (`/`)**:
   - Hero Banner com foto do projeto principal e slogan.
   - Apresentação da marca.
   - Grid de Projetos em Destaque.
   - Chamada (CTA) para Orçamento.
2. **Portfólio (`/portfolio`)**:
   - Grid com filtro por tipo de serviço (Residencial, Comercial, Consultoria).
   - Páginas de detalhe do projeto (`/portfolio/[slug]`).
3. **Serviços (`/servicos`)**:
   - Apresentação detalhada dos 3 tipos de atendimento.
4. **Sobre (`/sobre`)**:
   - História do escritório, conceito arquitetônico e equipe.
5. **Orçamento (`/orcamento`)**:
   - Formulário interativo em 3 etapas.

---

## 🧱 3. Componentes do Front-End

### 3.1 Header / Navegação (`Header.tsx`)
- **Logo**: Texto `"CERNE"` com subtexto `"ARQUITETURA & INTERIORES"` em caixa alta e espaçamento entre letras (letter-spacing amplo).
- **Links do Menu**: `Home`, `Portfólio`, `Serviços`, `Sobre`, `Orçamento` (botão destacado com borda ou preenchimento em `--color-secondary`).
- **Comportamento**: Menu fixo no topo (sticky) com fundo translúcido (glassmorphism: `backdrop-filter: blur(10px)`).

### 3.2 Rodapé (`Footer.tsx`)
- **Coluna 1**: Logo Cerne e frase de posicionamento.
- **Coluna 2**: Links rápidos de navegação.
- **Coluna 3**: Informações de contato (Endereço em SP, E-mail, WhatsApp, Instagram).
- **Direitos Autorais**: `"© 2026 Cerne Arquitetura & Interiores. Todos os direitos reservados."`

### 3.3 Card de Projeto (`ProjectCard.tsx`)
- **Imagem Principal**: Proporção 4:3 ou 16:9 com efeito de zoom suave no hover (`transform: scale(1.03)`).
- **Tags/Metadados**: Tipo (Residencial/Comercial), Ano e Localização (ex: "Jardim Europa, SP").
- **Título**: Título em fonte serifada.

---

## 📝 4. Formulário de Orçamento (3 Etapas)

O formulário em `/orcamento` é dividido em 3 passos para melhorar a conversão do cliente:

### 4.1 Campos do Formulário (`BudgetForm.tsx`)

#### **Etapa 1: Tipo do Projeto**
- `servico` (Select / Obrigatório):
  - *Opções*: `Residencial`, `Comercial`, `Consultoria`
- `metragem` (Input Number / Opcional):
  - *Label*: Metragem aproximada (m²)
  - *Placeholder*: Ex: `120`

#### **Etapa 2: Detalhes do Projeto**
- `descricao` (Textarea / Opcional):
  - *Label*: Descrição do projeto
  - *Placeholder*: `Conte um pouco sobre o que você imagina...`
- `prazo` (Select / Opcional):
  - *Label*: Prazo desejado
  - *Opções*: `Imediato (1-2 meses)`, `Médio prazo (3-6 meses)`, `Longo prazo (Mais de 6 meses)`

#### **Etapa 3: Dados Pessoais**
- `nome` (Input Text / Obrigatório):
  - *Label*: Nome completo
- `email` (Input Email / Obrigatório):
  - *Label*: E-mail
- `telefone` (Input Tel com Máscara / Obrigatório):
  - *Label*: Telefone / WhatsApp
  - *Máscara sugerida*: `(XX) XXXXX-XXXX`
- `_honey` (Input Hidden / Honeypot anti-spam):
  - Campo invisível para captura de bots.

### 4.2 Componentes Visuais do Formulário
- **Barra de Progresso**: Linha no topo indicando a porcentagem de conclusão (33%, 66%, 100%).
- **Navegação de Etapas**: Botões `"Voltar"`, `"Próxima etapa"` e `"Solicitar orçamento"`.
- **Tela de Sucesso**: Ícone de Checkmark (SVG), Título `"Solicitação recebida"` e mensagem de confirmação personalizada com o nome e serviço escolhido.

---

## 🖼️ 5. Imagens e Mídia

### 5.1 Projetos Cadastrados no Front-End (`src/lib/projects.ts`)
1. **Residência Aurora** (`/images/projects/aurora-main.jpg`) - Residencial, 350m², Jardim Europa, SP (2023).
2. **Loft Cidade Jardim** (`/images/projects/loft-main.jpg`) - Residencial, 180m², Cidade Jardim, SP (2022).
3. **Escritório Lumen** (`/images/projects/lumen-main.jpg`) - Comercial, 420m², Faria Lima, SP (2023).
4. **Casa Vila Nova** (`/images/projects/vila-nova-main.jpg`) - Residencial, 280m², Vila Nova Conceição, SP (2024).
5. **Apartamento Leblon** (`/images/projects/leblon-main.jpg`) - Consultoria, 120m², Leblon, RJ (2023).
6. **Galeria Oscar** (`/images/projects/oscar-main.jpg`) - Comercial, 150m², Jardins, SP (2022).
7. **Cobertura Pinheiros** (`/images/projects/pinheiros-main.jpg`) - Residencial, 210m², Pinheiros, SP (2021).
8. **Studio Itaim** (`/images/projects/itaim-main.jpg`) - Consultoria, 65m², Itaim Bibi, SP (2024).

---

## 💅 6. Estilos CSS Relevantes (Trechos Principais)

### 6.1 Estilo de Botões Premium
```css
.btnPrimary {
  background-color: var(--color-primary);
  color: var(--color-text-light);
  border: 1px solid var(--color-primary);
  padding: 14px 28px;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btnPrimary:hover {
  background-color: var(--color-secondary);
  border-color: var(--color-secondary);
  color: #ffffff;
}

.btnSecondary {
  background-color: transparent;
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
  padding: 14px 28px;
  font-family: inherit;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btnSecondary:hover {
  border-color: var(--color-text-primary);
}
```

### 6.2 Estilo de Inputs e Selects
```css
.field input,
.field select,
.field textarea {
  width: 100%;
  padding: 12px 16px;
  background-color: #FFFFFF;
  border: 1px solid var(--color-border);
  border-radius: 0px; /* Bordas retas e elegantes */
  font-family: inherit;
  font-size: 1rem;
  color: var(--color-text-primary);
  outline: none;
  transition: border-color 0.2s ease;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  border-color: var(--color-secondary);
}
```

---

*Este documento serve como a especificação definitiva da interface gráfica do projeto Cerne Arquitetura & Interiores.*
