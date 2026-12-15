/**
 * CONFIGURAÇÃO CENTRAL DO SITE KRONOS — @kronosx
 *
 * Tudo que você precisar ajustar depois (preços das skills avulsas, links de
 * checkout da Cakto, lista de espera da Comunidade e contato de Parcerias)
 * fica reunido neste arquivo.
 */

window.KRONOS_SITE = {
  brand: {
    nome: "KRONOS",
    handle: "@kronosx",
    instagramUrl: "https://instagram.com/kronosx",
    instagramDirectUrl: "https://ig.me/m/kronosx",
    emailComercial: "kronos.mvp01@gmail.com"
  },

  // Checkouts oficiais do curso Código das Views (Cakto)
  codigoDasViews: {
    basico: {
      nome: "Código das Views Básico",
      preco: "R$ 27",
      precoDecimal: "27,00",
      checkoutUrl: "https://pay.cakto.com.br/pp6bohm"
    },
    completo: {
      nome: "Código das Views Completo",
      preco: "R$ 37",
      precoDecimal: "37,00",
      checkoutUrl: "https://pay.cakto.com.br/a4bbm6m_1333065"
    }
  },

  /**
   * SKILLS AVULSAS
   *
   * Como ativar a venda de uma skill quando ela estiver pronta:
   * 1. Preencha "preco" (ex.: "R$ 19,90" ou "R$ 27")
   * 2. Cole o link de checkout em "checkoutUrl" (ex.: "https://pay.cakto.com.br/...")
   * 3. Opcional: mude "status" para "disponivel"
   *
   * Enquanto "preco" e "checkoutUrl" estiverem vazios, a vitrine e a página
   * interna mostram automaticamente o selo "Em breve" (sem inventar preço) e
   * oferecem o botão de aviso por e-mail.
   */
  skills: {
    "prompt-mestre-viral": {
      nome: "Prompt Mestre Viral",
      status: "em_breve",
      preco: "",
      checkoutUrl: "",
      textoBotaoCompra: "Comprar Prompt Mestre Viral ↗",
      textoBotaoEmBreve: "Quero ser avisado no lançamento ↗"
    },
    "skill-de-roteiro-viral": {
      nome: "Skill de Roteiro Viral",
      status: "em_breve",
      preco: "",
      checkoutUrl: "",
      textoBotaoCompra: "Comprar Skill de Roteiro Viral ↗",
      textoBotaoEmBreve: "Quero ser avisado no lançamento ↗"
    },
    "skill-de-edicao": {
      nome: "Skill de Edição",
      status: "em_breve",
      preco: "",
      checkoutUrl: "",
      textoBotaoCompra: "Comprar Skill de Edição ↗",
      textoBotaoEmBreve: "Quero ser avisado no lançamento ↗"
    },
    "biblioteca-de-prompts": {
      nome: "Biblioteca de Prompts",
      status: "em_breve",
      preco: "",
      checkoutUrl: "",
      textoBotaoCompra: "Comprar Biblioteca de Prompts ↗",
      textoBotaoEmBreve: "Quero ser avisado no lançamento ↗"
    }
  },

  // Comunidade (espaço reservado para lançamento futuro)
  comunidade: {
    status: "em_breve",
    // Se quiser redirecionar para um formulário externo (ex.: Google Forms ou Typeform), cole aqui.
    // Se deixar vazio, o formulário interno monta e envia para kronos.mvp01@gmail.com.
    waitlistUrl: ""
  }
};

/**
 * CONFIGURAÇÃO DE CONTATO — PARCERIAS (@kronosx)
 * Mantida exatamente compatível com a página interna de Parcerias.
 */
window.KRONOSX_CONTACT = {
  // Canal principal: "email" | "whatsapp" | "instagram"
  canal: "email",

  // E-mail comercial (ativo por padrão)
  emailComercial: "kronos.mvp01@gmail.com",
  emailAssunto: "Proposta de parceria — @kronosx",
  emailTextoBotao: "Enviar proposta por e-mail ↗",

  // Segunda opção (Direct do Instagram @kronosx)
  instagramDirectUrl: "https://ig.me/m/kronosx",
  instagramTextoBotao: "Abrir direct @kronosx ↗",

  // Opcional: WhatsApp comercial (preencha e mude canal para "whatsapp" se quiser trocar depois)
  whatsappNumero: "",
  whatsappTextoBotao: "Enviar no WhatsApp ↗"
};
