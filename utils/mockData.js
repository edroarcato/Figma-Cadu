// Dados de exemplo / mock
export const projects = [
  { id: '1', title: 'Site institucional React', tech: ['React','Node'], budget: '2.000 - 5.000', deadline: '30 dias', description: 'Criação de site institucional responsivo' },
  { id: '2', title: 'App mobile entrega', tech: ['React Native','Firebase'], budget: '5.000 - 10.000', deadline: '60 dias', description: 'App para entregas com rastreamento' },
  { id: '3', title: 'API para e-commerce', tech: ['Node','Express','MongoDB'], budget: '3.000 - 7.000', deadline: '45 dias', description: 'API REST para loja virtual' },
];

export const freelancers = [
  {
    id: 'f1',
    name: 'Ana Souza',
    skills: ['React','Node.js'],
    portfolio: [
      { id:'p1', title: 'Landing Page React', link: '#' },
      { id:'p2', title: 'API Node Express', link: '#' }
    ],
    reviews: [
      { from: 'Empresa X', rating: 5, comment: 'Excelente trabalho!' }
    ],
    areas: ['Desenvolvimento Web','Front-end']
  },
  {
    id: 'f2',
    name: 'Pedro Martins',
    skills: ['React Native','Firebase'],
    portfolio: [
      { id:'p3', title: 'App de entregas', link: '#' }
    ],
    reviews: [
      { from: 'Pessoa Física: Carlos', rating: 5, comment: 'Muito pontual.' }
    ],
    areas: ['Mobile','Fullstack']
  }
];

export const empresas = [
  {
    id: 'e1',
    name: 'Tech Solutions',
    area: 'Desenvolvimento Web',
    jobs: ['Site institucional', 'E-commerce'],
    reviews: [
      { from: 'Ana Souza', rating: 4, comment: 'Boa comunicação.' }
    ]
  }
];

export const pessoas = [
  {
    id: 'p1',
    name: 'Carlos Oliveira',
    serviceNeed: 'Aplicativo de entregas',
    reviews: [
      { from: 'Ana Souza', rating: 5, comment: 'Cliente atencioso.' }
    ]
  }
];