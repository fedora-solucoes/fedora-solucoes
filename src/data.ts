export const services = [
  [
    "Sites e Landing Pages",
    "Apresente seu trabalho e conduza o visitante até uma ação clara, como pedir um orçamento ou agendar uma visita.",
    3,
  ],
  [
    "Cardápios Digitais",
    "Atualize itens, preços e disponibilidade em um só lugar. O cliente abre o menu no navegador, sem instalar um aplicativo.",
    1,
  ],
  [
    "Placas NFC e Avaliações Google",
    "Leve o cliente direto à página de avaliação com um toque do celular ou a leitura de um QR Code.",
    0,
  ],
  [
    "Presença Digital",
    "Organizamos o Perfil da Empresa no Google, o site e as redes sociais para que horários, localização e contatos sejam fáceis de encontrar.",
    4,
  ],
  [
    "Sistemas Personalizados",
    "Reunimos cadastros, pedidos e tarefas em uma aplicação web que acompanha o fluxo da sua equipe.",
    5,
  ],
  [
    "Automações e Integrações",
    "Conectamos ferramentas por APIs para que um pedido recebido no site chegue ao sistema de gestão sem redigitação.",
    5,
  ],
  [
    "Inteligência Artificial",
    "Automatize a triagem de mensagens e prepare respostas com base no material da empresa, com revisão da sua equipe.",
    4,
  ],
  [
    "E-commerce e Dashboards",
    "Organize o catálogo da loja virtual e acompanhe vendas, estoque e pedidos em um painel de gestão.",
    5,
  ],
] as const;
export const projects = [
  [
    "Brasa",
    "Cardápios",
    "Hamburgueria artesanal",
    "Escolha o ponto da carne, compare os acompanhamentos e confira a composição do lanche antes de fazer o pedido.",
    "O menu separa os clássicos das opções da casa e mantém os adicionais junto ao item escolhido.",
  ],
  [
    "Nami",
    "Cardápios",
    "Restaurante japonês",
    "Explore o cardápio por tipo de preparo e veja quais peças fazem parte de cada combinado.",
    "A leitura começa pelo QR Code da mesa. Detalhes de ingredientes ajudam o cliente a escolher entre pratos crus e quentes.",
  ],
  [
    "Pulso",
    "Landing Pages",
    "Academia",
    "Conheça as modalidades, encontre um horário e solicite uma aula experimental.",
    "A página aproxima a grade de aulas do pedido de visita para facilitar a escolha do turno.",
  ],
  [
    "Vão",
    "Sites",
    "Imobiliária",
    "Encontre imóveis por bairro e tipo de planta e separe os favoritos para uma visita.",
    "A ficha reúne características do imóvel e uma ação de contato que identifica a unidade escolhida.",
  ],
  [
    "Lume",
    "Automações",
    "Clínica odontológica",
    "Da solicitação de consulta à confirmação de horário, a recepção acompanha cada etapa.",
    "O fluxo propõe enviar lembretes e devolver à equipe as solicitações que precisam de reagendamento.",
  ],
  [
    "Eixo",
    "Sistemas",
    "Dashboard empresarial",
    "Consulte pedidos, estoque e tarefas pendentes sem alternar entre planilhas.",
    "Filtros por período e unidade conectam a visão geral à lista de itens que precisam de atenção. O gráfico é ilustrativo.",
  ],
  [
    "Studio Fátima Pereira",
    "Sistemas",
    "Estúdio de manicure e beleza",
    "Sistema web de gestão que reúne agenda, clientes, profissionais parceiros e serviços, para usar no computador e no celular.",
    "A agenda por dia, semana e mês impede horários em conflito para o mesmo profissional. O painel mostra atendimentos e faturamento por período, e os dados de cada cliente podem ser exportados ou excluídos, como prevê a LGPD.",
  ],
  [
    "Painel de impressão 3D",
    "Sistemas",
    "Produção em impressoras 3D",
    "Painel web que acompanha as impressoras em tempo real, com estado, progresso, tempo restante e temperaturas de cada máquina.",
    "A lista Agora fazer mostra à equipe quais máquinas pedem atenção, e as peças prontas entram no estoque sem digitação. O sistema roda na rede local da empresa, junto das impressoras, e está em implantação.",
  ],
] as const;
// Projetos reais, por índice, com a nota sobre a tela exibida. Os demais são estudos conceituais.
export const realProjects: Record<number, string> = {
  6: "A tela acima é uma ilustração, sem dados de clientes.",
  7: "A tela acima é do protótipo, com dados simulados.",
};
export const galleryOrder = [6, 7, 0, 1, 2, 3, 4, 5] as const;
export const processSteps = [
  [
    "Entendemos seu negócio",
    "Conversamos sobre seus clientes, a rotina da equipe e o problema que você quer resolver.",
  ],
  [
    "Planejamos a solução",
    "Definimos as prioridades, o escopo e as etapas de entrega com você.",
  ],
  [
    "Desenvolvemos seu projeto",
    "Transformamos o plano em telas e funcionalidades que você pode testar durante o desenvolvimento.",
  ],
  [
    "Publicamos e acompanhamos",
    "Validamos a entrega, orientamos sua equipe e combinamos como acompanhar o uso.",
  ],
];
export const faq = [
  [
    "Quanto tempo leva para desenvolver um projeto?",
    "O prazo depende do número de telas, das integrações e do conteúdo disponível. Definimos um cronograma depois de entender o escopo.",
  ],
  [
    "Como peço um orçamento?",
    "Conte o que sua empresa faz, qual problema precisa resolver e se existe uma data importante. Esses pontos orientam a proposta.",
  ],
  [
    "Onde o site fica hospedado?",
    "A hospedagem depende dos recursos e do tráfego previstos. Avaliamos as opções e os custos com você antes da contratação.",
  ],
  [
    "Preciso ter um domínio?",
    "Você pode usar um endereço existente ou registrar um novo. Orientamos a escolha para que o domínio fique em nome da sua empresa.",
  ],
  [
    "Como funciona a manutenção?",
    "Definimos com você quais atualizações, correções e necessidades de suporte fazem parte do acompanhamento.",
  ],
  [
    "Como o cliente acessa o cardápio digital?",
    "Basta apontar a câmera para o QR Code da mesa ou abrir o link do restaurante. As alterações aparecem no mesmo endereço.",
  ],
  [
    "Como funcionam as placas NFC?",
    "Ao aproximar um celular compatível com NFC ativo, o cliente recebe um link para avaliar a empresa no Google. O QR Code oferece outro caminho.",
  ],
  [
    "Vocês atendem outras cidades?",
    "Sim. Atendemos toda a região de São Paulo, além de projetos a distância em todo o Brasil.",
  ],
];
