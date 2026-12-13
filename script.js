// ==========================================================
// TROCAR: todos os dados do site ficam aqui.
// Para personalizar sem editar o arquivo, use parâmetros no link:
//   ?tipo=barbearia&empresa=Barbearia%20do%20Zé&cidade=Imperatriz&whats=5599999999999
// Parâmetros: tipo, empresa, cidade, slogan, cor (hex sem #), whats, tel, email, insta, endereco
// Tipos: geral, barbearia, salao, restaurante, loja, clinica, oficina
// ==========================================================
const CONFIG = {
  tipo: 'geral',
  empresa: 'Sua Empresa',
  cidade: 'Sua Cidade',
  slogan: '',                          // vazio = usa o slogan do tipo
  cor: '',                             // vazio = usa a cor do tipo (hex sem #)
  telefone: '(00) 00000-0000',
  whatsapp: '5500000000000',           // 55 + DDD + número, só dígitos
  email: 'contato@suaempresa.com.br',
  instagram: 'suaempresa',             // sem o @
  endereco: 'Rua Exemplo, 123, Centro',
  horario: 'Segunda a sábado, das 8h às 18h',

  // Faixa de demonstração: dados de quem está vendendo o site (você)
  demo: true,
  vendedorNome: 'Thaylon Gabriel',
  vendedorWhatsapp: '5599981997260',
};

// ----------------------------------------------------------
// Conteúdo de cada tipo de negócio (fotos do Unsplash pelo código)
// ----------------------------------------------------------
const TIPOS = {
  geral: {
    cor: '2563eb',
    slogan: 'Qualidade e confiança que fazem a diferença',
    hero: '1556740738-b6a63e27c4df', sobre: '1497366216548-37526070297c',
    galeria: ['1497366216548-37526070297c', '1522071820081-009f0129c71c', '1556761175-5973dc0f32e7', '1521737604893-d14cc237f11d', '1600880292203-757bb62b4baf', '1556740738-b6a63e27c4df'],
    servicos: [
      { nome: 'Serviço 1', preco: 'R$ 99', foto: '1522071820081-009f0129c71c', descricao: 'Um dos principais serviços: o que é feito e qual o benefício para o cliente.' },
      { nome: 'Serviço 2', preco: 'R$ 149', foto: '1556761175-5973dc0f32e7', descricao: 'Outro serviço, destacando qualidade, segurança e bom acabamento.' },
      { nome: 'Serviço 3', preco: 'R$ 199', foto: '1600880292203-757bb62b4baf', descricao: 'Um serviço especial, indicado para quem busca praticidade e economia.' },
      { nome: 'Serviço 4', preco: 'R$ 249', foto: '1521737604893-d14cc237f11d', descricao: 'Pacote completo para quem quer resolver tudo de uma vez só.' },
    ],
    checklist: ['Orçamento gratuito e sem compromisso', 'Atendimento rápido e personalizado', 'Cumprimento dos prazos combinados', 'Satisfação garantida'],
    depoimentos: [
      { nome: 'Ana S.', servico: 'Cliente desde 2021', texto: 'Atendimento rápido e serviço muito bem feito. Recomendo de olhos fechados.' },
      { nome: 'Carlos M.', servico: 'Cliente desde 2019', texto: 'Cumpriram o prazo e o resultado ficou excelente. Preço justo e equipe educada.' },
      { nome: 'Juliana R.', servico: 'Cliente desde 2023', texto: 'Tiraram todas as minhas dúvidas antes de começar. Com certeza voltarei a contratar.' },
    ],
    textos: {},
  },

  barbearia: {
    cor: 'c9a14a',
    slogan: 'Estilo, navalha e atitude',
    hero: '1622286342621-4bd786c2447c', sobre: '1585747860715-2ba37e788b70',
    galeria: ['1503951914875-452162b0f3f1', '1621605815971-fbc98d665033', '1585747860715-2ba37e788b70', '1593702295094-aea22597af65', '1599351431202-1e0f0137899a', '1622286342621-4bd786c2447c'],
    servicos: [
      { nome: 'Corte', preco: 'R$ 35', foto: '1605497788044-5a32c7078486', descricao: 'Degradê, social ou na tesoura. Do jeito que você pedir, com acabamento caprichado.' },
      { nome: 'Barba', preco: 'R$ 25', foto: '1517832606299-7ae9b720a186', descricao: 'Toalha quente, navalha e hidratação. Barba alinhada e pele cuidada.' },
      { nome: 'Corte + Barba', preco: 'R$ 55', foto: '1599351431202-1e0f0137899a', descricao: 'O combo completo para sair renovado. Mais econômico que separado.' },
      { nome: 'Pigmentação', preco: 'R$ 30', foto: '1593702295094-aea22597af65', descricao: 'Preenche falhas no cabelo e na barba e deixa o visual mais marcante.' },
    ],
    checklist: ['Horário marcado, sem fila', 'Profissionais experientes', 'Ambiente climatizado', 'Produtos de qualidade'],
    depoimentos: [
      { nome: 'Rafael L.', servico: 'Corte + Barba', texto: 'Melhor degradê da cidade. Marco pelo WhatsApp e sou atendido na hora certa.' },
      { nome: 'Diego S.', servico: 'Barba', texto: 'Ambiente top, atendimento nota 10. A toalha quente na barba é outro nível.' },
      { nome: 'Lucas M.', servico: 'Corte', texto: 'Sempre saio satisfeito. Os caras entendem exatamente o que eu quero.' },
    ],
    textos: { cta: 'Agendar horário', verServicos: 'Ver serviços', selo1: 'Horário marcado', selo1sub: 'Agende pelo WhatsApp', passo2: 'Escolha o horário', passo2txt: 'Combinamos o melhor dia e horário para você.', passo3txt: 'É só chegar e sair com o visual renovado.', chamada: 'Agende agora pelo WhatsApp. Sem fila, sem espera.', faq1: 'Precisa agendar?', faq1r: 'Recomendamos agendar pelo WhatsApp para garantir seu horário, mas também atendemos por ordem de chegada quando há vaga.', formTitulo: 'Agende seu horário', msg: 'gostaria de agendar um horário', tituloGaleria: 'Nossos <em>cortes</em>' },
  },

  salao: {
    cor: 'd63c84',
    slogan: 'Sua beleza merece cuidado de verdade',
    hero: '1522337360788-8b13dee7a37e', sobre: '1633681926022-84c23e8cb2d6',
    galeria: ['1560066984-138dadb4c035', '1595476108010-b4d1f102b1b1', '1522337360788-8b13dee7a37e', '1519699047748-de8e457a634e', '1604654894610-df63bc536371', '1633681926022-84c23e8cb2d6'],
    servicos: [
      { nome: 'Corte e escova', preco: 'R$ 45', foto: '1562322140-8baeececf3df', descricao: 'Corte pensado para o seu rosto e escova com acabamento de salão.' },
      { nome: 'Coloração', preco: 'R$ 120', foto: '1519699047748-de8e457a634e', descricao: 'Mechas, luzes e coloração completa com produtos que protegem os fios.' },
      { nome: 'Manicure e pedicure', preco: 'R$ 35', foto: '1604654894610-df63bc536371', descricao: 'Unhas impecáveis, com esmaltação comum ou em gel.' },
      { nome: 'Maquiagem', preco: 'R$ 90', foto: '1487412947147-5cebf100ffc2', descricao: 'Para festas, casamentos e ensaios. Make que dura o dia inteiro.' },
    ],
    checklist: ['Profissionais especializadas', 'Produtos de marcas reconhecidas', 'Ambiente acolhedor', 'Horário marcado'],
    depoimentos: [
      { nome: 'Fernanda C.', servico: 'Coloração', texto: 'Fiz luzes e ficou exatamente como eu sonhava. Saí me sentindo outra pessoa!' },
      { nome: 'Patrícia A.', servico: 'Manicure', texto: 'Atendimento carinhoso e unhas perfeitas. Virei cliente fiel.' },
      { nome: 'Bruna T.', servico: 'Maquiagem', texto: 'A make do meu casamento durou a festa toda. Recomendo demais!' },
    ],
    textos: { cta: 'Agendar horário', selo1: 'Horário marcado', selo1sub: 'Agende pelo WhatsApp', passo2: 'Escolha o horário', passo2txt: 'Combinamos o melhor dia e horário para você.', passo3txt: 'Relaxe e saia linda, do jeito que você imaginou.', chamada: 'Agende agora pelo WhatsApp. Seu momento de cuidar de você.', faq1: 'Precisa agendar?', faq1r: 'Sim, trabalhamos com horário marcado para você não esperar. É só chamar no WhatsApp.', formTitulo: 'Agende seu horário', msg: 'gostaria de agendar um horário', tituloGaleria: 'Nosso <em>espaço</em> e trabalhos' },
  },

  restaurante: {
    cor: 'e4572e',
    slogan: 'Comida feita com carinho, do jeito que você gosta',
    hero: '1504674900247-0877df9cc836', sobre: '1555396273-367ea4eb4db5',
    galeria: ['1517248135467-4c7edcad34c4', '1559339352-11d035aa65de', '1504674900247-0877df9cc836', '1565299624946-b28f40a0ae38', '1568901346375-23c9450c58cd', '1414235077428-338989a2e8c0'],
    servicos: [
      { nome: 'Prato executivo', preco: 'R$ 22,90', foto: '1414235077428-338989a2e8c0', descricao: 'Almoço completo todos os dias, com arroz, feijão, salada e a mistura do dia.' },
      { nome: 'Pizzas', preco: 'R$ 49,90', foto: '1565299624946-b28f40a0ae38', descricao: 'Massa artesanal, borda recheada e sabores tradicionais e especiais.' },
      { nome: 'Hambúrgueres', preco: 'R$ 29,90', foto: '1568901346375-23c9450c58cd', descricao: 'Blend da casa, pão brioche e muito queijo. Acompanha batata frita.' },
      { nome: 'Saladas e bowls', preco: 'R$ 24,90', foto: '1546069901-ba9599a7e63c', descricao: 'Opções leves e frescas para quem quer comer bem sem pesar.' },
    ],
    checklist: ['Ingredientes frescos todos os dias', 'Delivery rápido', 'Ambiente climatizado e familiar', 'Pix, cartão e vale-refeição'],
    depoimentos: [
      { nome: 'Marcos V.', servico: 'Delivery', texto: 'Chegou quentinho e rápido. A pizza é a melhor que já pedi na cidade.' },
      { nome: 'Aline P.', servico: 'Almoço', texto: 'Almoço caseiro de verdade, tempero de mãe. Vou quase todo dia.' },
      { nome: 'Thiago R.', servico: 'Hambúrguer', texto: 'Hambúrguer suculento e atendimento simpático. Virou o point da família.' },
    ],
    textos: { menuServicos: 'Cardápio', cta: 'Fazer pedido', verServicos: 'Ver cardápio', rotuloServicos: 'Cardápio', tituloServicos: 'Destaques do <em>cardápio</em>', selo1: 'Delivery rápido', selo1sub: 'Peça pelo WhatsApp', passo2: 'Escolha seu prato', passo2txt: 'Confirmamos o pedido, o valor e o tempo de entrega.', passo3txt: 'Seu pedido chega quentinho ou fica pronto para retirar.', chamada: 'Bateu a fome? Peça agora pelo WhatsApp.', faq1: 'Vocês fazem entrega?', faq1r: 'Sim! Entregamos na cidade. Peça pelo WhatsApp e informamos a taxa e o tempo de entrega do seu bairro.', formTitulo: 'Faça seu pedido', formServico: 'O que vai querer? *', msg: 'gostaria de fazer um pedido', tituloGaleria: 'Um gostinho do que <em>servimos</em>' },
  },

  loja: {
    cor: '8b5cf6',
    slogan: 'Moda que combina com você',
    hero: '1483985988355-763728e1935b', sobre: '1441986300917-64674bd600d8',
    galeria: ['1445205170230-053b83016050', '1567401893414-76b7b1e5a7a5', '1441986300917-64674bd600d8', '1489987707025-afc232f7ea0f', '1490481651871-ab68de25d43d', '1483985988355-763728e1935b'],
    servicos: [
      { nome: 'Moda feminina', preco: 'R$ 59,90', foto: '1490481651871-ab68de25d43d', descricao: 'Vestidos, blusas e conjuntos com as tendências da estação.' },
      { nome: 'Moda masculina', preco: 'R$ 49,90', foto: '1523381210434-271e8be1f52b', descricao: 'Camisas, polos e bermudas para o dia a dia e ocasiões especiais.' },
      { nome: 'Básicos', preco: 'R$ 29,90', foto: '1489987707025-afc232f7ea0f', descricao: 'Camisetas e peças coringa em várias cores para montar mil looks.' },
      { nome: 'Acessórios', preco: 'R$ 19,90', foto: '1525507119028-ed4c629a60a3', descricao: 'Bolsas, bonés, meias e detalhes que completam o visual.' },
    ],
    checklist: ['Novidades toda semana', 'Parcelamos no cartão', 'Entrega na cidade', 'Troca fácil'],
    depoimentos: [
      { nome: 'Camila F.', servico: 'Cliente', texto: 'Peças lindas e de qualidade. Comprei pelo WhatsApp e chegou no mesmo dia.' },
      { nome: 'Renata O.', servico: 'Cliente', texto: 'Atendimento atencioso, me ajudaram a montar o look perfeito.' },
      { nome: 'Gustavo B.', servico: 'Cliente', texto: 'Preço justo e roupa que dura. Minha loja preferida na cidade.' },
    ],
    textos: { menuServicos: 'Produtos', cta: 'Comprar pelo WhatsApp', verServicos: 'Ver produtos', rotuloServicos: 'Produtos', tituloServicos: 'Encontre o seu <em>estilo</em>', selo1: 'Entrega na cidade', selo1sub: 'Compre pelo WhatsApp', passo2: 'Escolha as peças', passo2txt: 'Mandamos fotos, tamanhos e valores para você.', passo3txt: 'Pague no Pix ou cartão e receba em casa.', chamada: 'Viu algo que gostou? Chame no WhatsApp e garanta o seu.', faq1: 'Vocês entregam?', faq1r: 'Sim, entregamos na cidade. Também dá para retirar na loja.', formTitulo: 'Faça seu pedido', formServico: 'O que procura? *', msg: 'gostaria de ver os produtos', tituloGaleria: 'Nossa <em>loja</em>' },
  },

  clinica: {
    cor: '0ea5a4',
    slogan: 'Cuidado de verdade com a sua saúde',
    hero: '1631217868264-e5b90bb7e133', sobre: '1629909613654-28e377c37b09',
    galeria: ['1629909613654-28e377c37b09', '1519494026892-80bbd2d6fd0d', '1588776814546-1ffcf47267a5', '1631217868264-e5b90bb7e133', '1666214280557-f1b5022eb634', '1576091160550-2173dba999ef'],
    servicos: [
      { nome: 'Consultas', preco: 'R$ 150', foto: '1666214280557-f1b5022eb634', descricao: 'Atendimento atencioso, com tempo para ouvir e explicar cada detalhe.' },
      { nome: 'Exames', preco: 'R$ 60', foto: '1576091160550-2173dba999ef', descricao: 'Exames com resultado rápido e acompanhamento da equipe.' },
      { nome: 'Odontologia', preco: 'R$ 120', foto: '1588776814546-1ffcf47267a5', descricao: 'Limpeza, restauração, clareamento e tratamentos completos.' },
      { nome: 'Check-up', preco: 'R$ 250', foto: '1519494026892-80bbd2d6fd0d', descricao: 'Avaliação completa para cuidar da saúde antes que vire problema.' },
    ],
    checklist: ['Profissionais qualificados', 'Atendimento humanizado', 'Agendamento rápido', 'Ambiente moderno e seguro'],
    depoimentos: [
      { nome: 'Sônia M.', servico: 'Paciente', texto: 'Fui muito bem atendida, a equipe é atenciosa e explica tudo com calma.' },
      { nome: 'Roberto F.', servico: 'Paciente', texto: 'Consegui agendar pelo WhatsApp para o mesmo dia. Excelente atendimento.' },
      { nome: 'Larissa N.', servico: 'Paciente', texto: 'Clínica linda, limpa e organizada. Me senti segura do início ao fim.' },
    ],
    textos: { menuServicos: 'Especialidades', cta: 'Agendar consulta', verServicos: 'Ver especialidades', rotuloServicos: 'Especialidades', tituloServicos: 'Como podemos <em>cuidar de você</em>', selo1: 'Agendamento rápido', selo1sub: 'Marque pelo WhatsApp', passo2: 'Escolha o horário', passo2txt: 'Confirmamos dia, horário e o que levar.', passo3txt: 'Você é atendido com calma, atenção e cuidado.', chamada: 'Agende sua consulta agora pelo WhatsApp.', faq1: 'Como faço para agendar?', faq1r: 'É só chamar no WhatsApp ou preencher o formulário. Respondemos rapidinho com os horários disponíveis.', formTitulo: 'Agende sua consulta', formServico: 'Especialidade *', msg: 'gostaria de agendar uma consulta', tituloGaleria: 'Nossa <em>estrutura</em>' },
  },

  oficina: {
    cor: 'f59e0b',
    slogan: 'Seu carro em boas mãos',
    hero: '1504222490345-c075b6008014', sobre: '1530046339160-ce3e530c7d2f',
    galeria: ['1580273916550-e323be2ae537', '1530046339160-ce3e530c7d2f', '1619642751034-765dfdf7c58e', '1504222490345-c075b6008014', '1625047509248-ec889cbff17f', '1487754180451-c456f719a1fc'],
    servicos: [
      { nome: 'Revisão completa', preco: 'R$ 199', foto: '1487754180451-c456f719a1fc', descricao: 'Troca de óleo, filtros e checagem geral para rodar com segurança.' },
      { nome: 'Freios e suspensão', preco: 'R$ 149', foto: '1619642751034-765dfdf7c58e', descricao: 'Pastilhas, discos, amortecedores e alinhamento. Segurança em primeiro lugar.' },
      { nome: 'Motor', preco: 'R$ 299', foto: '1625047509248-ec889cbff17f', descricao: 'Diagnóstico e reparo de motor com peças de qualidade e garantia.' },
      { nome: 'Elétrica e scanner', preco: 'R$ 89', foto: '1486262715619-67b85e0b08d3', descricao: 'Luz acesa no painel? Fazemos o diagnóstico eletrônico e resolvemos.' },
    ],
    checklist: ['Orçamento antes de mexer', 'Peças com garantia', 'Mecânicos experientes', 'Prazo cumprido'],
    depoimentos: [
      { nome: 'José A.', servico: 'Revisão', texto: 'Honestos e caprichosos. Me mostraram as peças trocadas e cobraram o justo.' },
      { nome: 'Paulo H.', servico: 'Freios', texto: 'Resolveram no mesmo dia. Agora só levo meu carro lá.' },
      { nome: 'Márcia G.', servico: 'Elétrica', texto: 'Explicaram tudo sem enrolação. Atendimento de confiança.' },
    ],
    textos: { selo1: 'Orçamento grátis', selo1sub: 'Antes de qualquer serviço', passo2: 'Receba o orçamento', passo2txt: 'Avaliamos o carro e passamos o valor antes de mexer.', passo3txt: 'Seu carro fica pronto no prazo, com garantia.', chamada: 'Barulho estranho? Luz no painel? Chame a gente agora.', tituloGaleria: 'Nossa <em>oficina</em>' },
  },
};

// ----------------------------------------------------------
// Aplica parâmetros do link sobre o CONFIG
// ----------------------------------------------------------
const params = new URLSearchParams(location.search);
const mapaParams = { tipo: 'tipo', empresa: 'empresa', cidade: 'cidade', slogan: 'slogan', cor: 'cor', whats: 'whatsapp', tel: 'telefone', email: 'email', insta: 'instagram', endereco: 'endereco' };
Object.entries(mapaParams).forEach(([param, chave]) => {
  const valor = params.get(param);
  if (valor) CONFIG[chave] = valor.trim();
});

const semAcento = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const apelidos = { barbearia: 'barbearia', barber: 'barbearia', barbeiro: 'barbearia', salao: 'salao', beleza: 'salao', estetica: 'salao', restaurante: 'restaurante', lanchonete: 'restaurante', pizzaria: 'restaurante', hamburgueria: 'restaurante', comida: 'restaurante', loja: 'loja', moda: 'loja', roupas: 'loja', boutique: 'loja', clinica: 'clinica', consultorio: 'clinica', saude: 'clinica', odonto: 'clinica', oficina: 'oficina', mecanica: 'oficina', auto: 'oficina' };
const T = TIPOS[apelidos[semAcento(CONFIG.tipo)] || 'geral'];
if (!CONFIG.slogan) CONFIG.slogan = T.slogan;
if (!CONFIG.cor) CONFIG.cor = T.cor;
const TX = T.textos;

// ----------------------------------------------------------
// Preenche textos, links e cor
// ----------------------------------------------------------
function escapar(texto) {
  const div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}
const foto = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=70`;

document.querySelectorAll('[data-texto]').forEach((el) => { if (TX[el.dataset.texto]) el.textContent = TX[el.dataset.texto]; });
document.querySelectorAll('[data-html]').forEach((el) => { if (TX[el.dataset.html]) el.innerHTML = TX[el.dataset.html]; });

document.querySelectorAll('[data-campo]').forEach((el) => {
  const valor = CONFIG[el.dataset.campo];
  if (valor) el.textContent = valor;
});
document.querySelectorAll('[data-inicial]').forEach((el) => {
  el.textContent = CONFIG.empresa.trim().charAt(0).toUpperCase();
});
document.title = `${CONFIG.empresa} | ${CONFIG.cidade}`;

// Cor principal + cor do texto sobre ela (preto ou branco, conforme a claridade)
const cor = CONFIG.cor.replace('#', '');
if (/^[0-9a-f]{6}$/i.test(cor)) {
  const raiz = document.documentElement.style;
  raiz.setProperty('--cor', `#${cor}`);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(cor.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const luz = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  raiz.setProperty('--sobre-cor', luz > 0.35 ? '#0b0d12' : '#ffffff');
}

// Fotos
document.querySelector('[data-foto="hero"]').src = foto(T.hero, 760, 920);
document.querySelector('[data-foto="sobre"]').src = foto(T.sobre, 760, 900);

const acao = TX.msg || 'gostaria de um orçamento';
const msgWhats = encodeURIComponent(`Olá! Vim pelo site da ${CONFIG.empresa} e ${acao}.`);
const whatsLimpo = CONFIG.whatsapp.replace(/\D/g, '');
const links = {
  telefone: { href: `tel:+55${CONFIG.telefone.replace(/\D/g, '')}`, texto: CONFIG.telefone },
  email: { href: `mailto:${CONFIG.email}`, texto: CONFIG.email },
  whatsapp: { href: `https://wa.me/${whatsLimpo}?text=${msgWhats}`, externo: true },
  instagram: { href: `https://instagram.com/${CONFIG.instagram.replace('@', '')}`, externo: true },
  vendedor: { href: `https://wa.me/${CONFIG.vendedorWhatsapp}?text=${encodeURIComponent('Olá! Vi o site demonstrativo e quero um site com a identidade da minha empresa.')}`, externo: true },
};
document.querySelectorAll('[data-link]').forEach((el) => {
  const link = links[el.dataset.link];
  el.href = link.href;
  if (link.texto) el.textContent = link.texto;
  if (link.externo) { el.target = '_blank'; el.rel = 'noopener'; }
});

// Mapa do Google pelo endereço e cidade (não precisa de chave)
document.getElementById('mapa').src = `https://www.google.com/maps?q=${encodeURIComponent(`${CONFIG.endereco}, ${CONFIG.cidade}`)}&output=embed`;

// Sobre
document.querySelector('[data-texto="sobre"]').innerHTML = `A <strong>${escapar(CONFIG.empresa)}</strong> nasceu em ${escapar(CONFIG.cidade)} com um propósito simples: oferecer um atendimento honesto, caprichado e de confiança. Cada cliente é tratado como único, do primeiro contato ao resultado final.`;
document.getElementById('checklist').innerHTML = T.checklist.map((c) => `<li>${escapar(c)}</li>`).join('');

// Serviços
document.getElementById('lista-servicos').innerHTML = T.servicos.map((s, i) => {
  const pedido = encodeURIComponent(`Olá! Vim pelo site da ${CONFIG.empresa} e tenho interesse em: ${s.nome}.`);
  return `
  <article class="servico revelar" style="--i:${i}">
    <div class="servico__img"><img src="${foto(s.foto, 640, 440)}" width="640" height="440" loading="lazy" alt="${escapar(s.nome)}"><span class="servico__num">0${i + 1}</span></div>
    <div class="servico__corpo">
      <h3>${escapar(s.nome)}</h3>
      <p>${escapar(s.descricao)}</p>
      <div class="servico__rodape">
        ${s.preco ? `<span class="servico__preco">a partir de<strong>${escapar(s.preco)}</strong></span>` : '<span></span>'}
        <a class="servico__link" href="https://wa.me/${whatsLimpo}?text=${pedido}" target="_blank" rel="noopener" aria-label="Pedir ${escapar(s.nome)} pelo WhatsApp">→</a>
      </div>
    </div>
  </article>`;
}).join('');

// Faixa que corre com os serviços
const itensFaixa = [...T.servicos.map((s) => s.nome), CONFIG.cidade, ...T.checklist.slice(0, 2)];
const umaVolta = itensFaixa.map((t) => `<span>${escapar(t)}</span><i>✦</i>`).join('');
document.getElementById('faixaCorre').innerHTML = umaVolta + umaVolta;

// Galeria
document.getElementById('galeriaFotos').innerHTML = T.galeria.map((id, i) =>
  `<button type="button" class="galeria__item revelar" style="--i:${i}" data-grande="${foto(id, 1400)}" aria-label="Ampliar foto ${i + 1}"><img src="${foto(id, i === 0 ? 900 : 600, i === 0 ? 900 : 600)}" loading="lazy" alt="Foto de trabalho ${i + 1}"></button>`).join('');

// Depoimentos
const estrelas = '<div class="estrelas" aria-label="5 estrelas">' + '<svg><use href="#i-estrela"/></svg>'.repeat(5) + '</div>';
document.getElementById('lista-depoimentos').innerHTML = T.depoimentos.map((d) => `
  <figure class="depoimento">
    <span class="depoimento__aspas" aria-hidden="true">“</span>
    ${estrelas}
    <blockquote>${escapar(d.texto)}</blockquote>
    <figcaption>
      <span class="depoimento__avatar" aria-hidden="true">${escapar(d.nome.charAt(0))}</span>
      <div><strong>${escapar(d.nome)}</strong><span>${escapar(d.servico)}</span></div>
    </figcaption>
  </figure>`).join('');

const selectServico = document.getElementById('servico');
[...T.servicos.map((s) => s.nome), 'Outro'].forEach((nome) => selectServico.add(new Option(nome, nome)));

// ----------------------------------------------------------
// Faixa de demonstração
// ----------------------------------------------------------
const demoBar = document.getElementById('demo-bar');
if (CONFIG.demo) {
  document.body.classList.add('has-demo');
  new ResizeObserver(() => {
    document.body.style.setProperty('--demo-h', `${demoBar.offsetHeight}px`);
  }).observe(demoBar);
  demoBar.querySelector('.demo-bar__close').addEventListener('click', () => {
    demoBar.hidden = true;
    document.body.classList.remove('has-demo');
  });
} else {
  demoBar.remove();
}

// ----------------------------------------------------------
// Menu e cabeçalho
// ----------------------------------------------------------
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('menu');
function setMenu(open) {
  nav.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-aberto', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMenu(false); fecharLightbox(); } });

const header = document.querySelector('.header');
const barraProgresso = document.getElementById('progresso');
const linhaPassos = document.getElementById('linhaPassos');
const passos = document.getElementById('passos');
function aoRolar() {
  const y = window.scrollY;
  header.classList.toggle('is-rolado', y > 10);
  const total = document.documentElement.scrollHeight - innerHeight;
  barraProgresso.style.transform = `scaleX(${total > 0 ? y / total : 0})`;
  // Linha do "Como funciona" se preenche conforme rola
  const r = passos.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height));
  linhaPassos.style.setProperty('--p', p);
  passos.querySelectorAll('.passo').forEach((el, i) => el.classList.toggle('is-ativo', p > (i + 0.3) / 3));
}
window.addEventListener('scroll', aoRolar, { passive: true });
aoRolar();

// ----------------------------------------------------------
// Animações
// ----------------------------------------------------------
const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Nome da empresa aparecendo letra por letra
const heroNome = document.getElementById('heroNome');
heroNome.setAttribute('aria-label', CONFIG.empresa);
heroNome.innerHTML = CONFIG.empresa.split(' ').map((palavra) =>
  `<span class="palavra" aria-hidden="true">${[...palavra].map((l) => `<span class="letra">${escapar(l)}</span>`).join('')}</span>`).join(' ');
heroNome.querySelectorAll('.letra').forEach((l, i) => l.style.setProperty('--d', `${i * 45}ms`));
const tamanhoNome = CONFIG.empresa.length;
heroNome.style.setProperty('--tam', tamanhoNome > 22 ? 0.62 : tamanhoNome > 14 ? 0.8 : 1);

// Abertura: some rápido e dispara o hero
function comecar() {
  document.body.classList.remove('carregando');
  document.body.classList.add('pronto');
}
if (semAnimacao) { document.getElementById('abertura').remove(); comecar(); }
else {
  setTimeout(() => {
    document.getElementById('abertura').classList.add('sai');
    comecar();
    setTimeout(() => document.getElementById('abertura').remove(), 900);
  }, 1000);
}

// Números contando
function contar(el) {
  const alvo = Number(el.dataset.contar);
  const pct = el.dataset.sufixo === '%';
  const inicio = performance.now();
  const passo = (agora) => {
    const t = Math.min((agora - inicio) / 1600, 1);
    const valor = Math.round(alvo * (1 - Math.pow(1 - t, 3)));
    el.textContent = pct ? `${valor}%` : `+${valor}`;
    if (t < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

const alvos = document.querySelectorAll('.revelar, .revelar-lado, [data-contar]');
if (semAnimacao || !('IntersectionObserver' in window)) {
  alvos.forEach((el) => {
    el.classList.add('is-visivel');
    if (el.dataset.contar) el.textContent = el.dataset.sufixo === '%' ? `${el.dataset.contar}%` : `+${el.dataset.contar}`;
  });
} else {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add('is-visivel');
      if (entrada.target.dataset.contar) contar(entrada.target);
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  alvos.forEach((el) => observador.observe(el));
}

// Partículas brilhando no topo
(function particulas() {
  const canvas = document.getElementById('particulas');
  if (semAnimacao || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const corP = getComputedStyle(document.documentElement).getPropertyValue('--cor').trim() || '#2563eb';
  let w, h, pontos;
  function medir() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.offsetWidth; h = canvas.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const qtd = Math.round(Math.min(70, (w * h) / 16000));
    pontos = Array.from({ length: qtd }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + 0.4, v: Math.random() * 0.35 + 0.1, f: Math.random() * Math.PI * 2 }));
  }
  medir();
  addEventListener('resize', medir);
  let visivel = true;
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(canvas);
  (function quadro(t) {
    if (visivel) {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = corP;
      pontos.forEach((p) => {
        p.y -= p.v; p.x += Math.sin(t / 1500 + p.f) * 0.2;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        ctx.globalAlpha = 0.35 + Math.sin(t / 600 + p.f) * 0.3;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
    }
    requestAnimationFrame(quadro);
  })(0);
})();

// Efeitos de mouse (só no computador)
if (temMouse && !semAnimacao) {
  const brilho = document.getElementById('brilhoMouse');
  addEventListener('pointermove', (e) => {
    brilho.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    brilho.style.opacity = 1;
  }, { passive: true });

  // Cartões que inclinam
  document.querySelectorAll('.servico, .depoimento').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-6px)`;
      card.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
      card.style.setProperty('--my', `${(y + 0.5) * 100}%`);
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  // Botões "magnéticos"
  document.querySelectorAll('.ima').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });

  // Foto do "Sobre" com leve paralaxe
  const paralaxe = document.querySelector('.paralaxe');
  addEventListener('scroll', () => {
    const r = paralaxe.parentElement.getBoundingClientRect();
    paralaxe.style.transform = `scale(1.15) translateY(${(r.top + r.height / 2 - innerHeight / 2) * -0.06}px)`;
  }, { passive: true });
}

// Pontinhos do carrossel de depoimentos (celular)
const listaDepo = document.getElementById('lista-depoimentos');
const pontosDepo = document.getElementById('depoPontos');
pontosDepo.innerHTML = T.depoimentos.map((_, i) => `<button type="button" aria-label="Depoimento ${i + 1}"${i === 0 ? ' class="ativo"' : ''}></button>`).join('');
pontosDepo.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => {
  listaDepo.scrollTo({ left: listaDepo.children[i].offsetLeft - listaDepo.offsetLeft, behavior: 'smooth' });
}));
listaDepo.addEventListener('scroll', () => {
  const i = Math.round(listaDepo.scrollLeft / (listaDepo.children[0].offsetWidth + 16));
  pontosDepo.querySelectorAll('button').forEach((b, j) => b.classList.toggle('ativo', i === j));
}, { passive: true });

// Galeria: foto ampliada
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.hidden = true;
lightbox.innerHTML = '<button type="button" class="lightbox__fechar" aria-label="Fechar">&times;</button><img alt="Foto ampliada">';
document.body.append(lightbox);
function fecharLightbox() { lightbox.classList.remove('aberto'); setTimeout(() => { lightbox.hidden = true; }, 250); }
lightbox.addEventListener('click', fecharLightbox);
document.querySelectorAll('.galeria__item').forEach((item) => item.addEventListener('click', () => {
  lightbox.querySelector('img').src = item.dataset.grande;
  lightbox.hidden = false;
  requestAnimationFrame(() => lightbox.classList.add('aberto'));
}));

// ----------------------------------------------------------
// Máscara de telefone: (00) 00000-0000 ou (00) 0000-0000
// ----------------------------------------------------------
const telefone = document.getElementById('telefone');
telefone.addEventListener('input', () => {
  const d = telefone.value.replace(/\D/g, '').slice(0, 11);
  let v = d;
  if (d.length > 2) v = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length > 6) {
    const meio = d.length === 11 ? 7 : 6;
    v = `(${d.slice(0, 2)}) ${d.slice(2, meio)}-${d.slice(meio)}`;
  }
  telefone.value = v;
});

// ----------------------------------------------------------
// Formulário: abre o WhatsApp da empresa com o pedido já escrito
// ----------------------------------------------------------
const form = document.getElementById('form-orcamento');
const success = form.querySelector('.form__success');
const mensagens = {
  nome: 'Informe seu nome.',
  telefone: 'Informe um telefone válido, ex.: (00) 00000-0000.',
  servico: 'Selecione uma opção.',
  mensagem: 'Escreva uma mensagem com pelo menos 10 caracteres.',
};
function validarCampo(campo) {
  const field = campo.closest('.field');
  const erro = field.querySelector('.field__error');
  const valido = campo.checkValidity();
  field.classList.toggle('has-error', !valido);
  campo.setAttribute('aria-invalid', String(!valido));
  erro.textContent = valido ? '' : mensagens[campo.name];
  return valido;
}
const campos = form.querySelectorAll('input, select, textarea');
campos.forEach((campo) => {
  campo.addEventListener('blur', () => validarCampo(campo));
  campo.addEventListener('input', () => {
    if (campo.closest('.field').classList.contains('has-error')) validarCampo(campo);
  });
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  success.hidden = true;
  let primeiroInvalido = null;
  campos.forEach((campo) => {
    if (!validarCampo(campo) && !primeiroInvalido) primeiroInvalido = campo;
  });
  if (primeiroInvalido) { primeiroInvalido.focus(); return; }
  const dados = new FormData(form);
  const texto = [
    `Olá! Vim pelo site da ${CONFIG.empresa} e ${acao}.`,
    '',
    `*Nome:* ${dados.get('nome')}`,
    `*Telefone:* ${dados.get('telefone')}`,
    `*Interesse:* ${dados.get('servico')}`,
    `*Mensagem:* ${dados.get('mensagem')}`,
  ].join('\n');
  window.open(`https://wa.me/${whatsLimpo}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  form.reset();
  success.hidden = false;
});

document.getElementById('ano').textContent = new Date().getFullYear();
