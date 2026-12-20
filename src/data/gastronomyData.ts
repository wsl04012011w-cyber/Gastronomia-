export type EssayCategory = 'Todos' | 'Fogo & Brasa' | 'Fermentação' | 'Mar & Costa' | 'Confeitaria';

export interface EssayMarginNote {
  label: string;
  value: string;
  detail: string;
}

export interface GastronomyEssay {
  id: string;
  category: Exclude<EssayCategory, 'Todos'>;
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  figureNumber: string;
  figureCaption: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
  pullQuote: string;
  paragraphs: string[];
  marginNotes: EssayMarginNote[];
}

export interface TechniqueRatioItem {
  name: string;
  ratioPerBase: number;
  unit: 'g' | 'ml' | 'un';
  note: string;
}

export interface CulinaryTechnique {
  id: string;
  index: string;
  title: string;
  discipline: string;
  tempRange: string;
  restingTime: string;
  summary: string;
  baseLabel: string;
  baseUnit: 'g' | 'ml';
  defaultBaseAmount: number;
  minBase: number;
  maxBase: number;
  stepBase: number;
  ratios: TechniqueRatioItem[];
  checkpoints: string[];
  pitfall: string;
}

export type SeasonName = 'Todas' | 'Primavera' | 'Verão' | 'Outono' | 'Inverno';

export interface SensoryMetric {
  label: string;
  score: number;
}

export interface SeasonalIngredient {
  id: string;
  code: string;
  name: string;
  scientificName: string;
  origin: string;
  season: Exclude<SeasonName, 'Todas'>;
  harvestWindow: string;
  description: string;
  culinaryUse: string;
  pairings: string[];
  sensory: SensoryMetric[];
  svgVariant: 'tucupi' | 'azeite' | 'sal' | 'cogumelo' | 'cacau' | 'queijo';
}

export const HERO_FEATURE = {
  issue: 'Edição 14 · Outono / Inverno · Caderno de Técnica',
  title: 'A Arquitetura do Sabor: Fogo, Fermentação e Tempo',
  deck: 'Um estudo sobre a transformação lenta da matéria-prima — da brasa de madeira de lei às culturas lácticas em pedra calcária, onde precisão térmica encontra memória de território.',
  imageUrl: '/src/assets/images/hero_gastronomy_table_1797726464031.jpg',
  imageAlt:
    'Mesa de madeira escura com pão de fermentação natural assado, raízes tostadas, alecrim fresco, flor de sal e fio de azeite extravirgem sob luz lateral.',
  figureCaption:
    'Fig. 1 — Mise en place de estação: raízes caramelizadas em forno a lenha, pão rústico de levain e azeite prensado a frio.',
};

export const EDITORIAL_METRICS = [
  { value: '18', label: 'Técnicas Documentadas', subtext: 'Proporções aferidas em bancada' },
  { value: '42°C – 260°C', label: 'Janelas Térmicas', subtext: 'Do koji à reação de Maillard' },
  { value: '24', label: 'Ingredientes de Origem', subtext: 'Microprodutores sazonais' },
  { value: '120 dias', label: 'Ciclo de Maturação', subtext: 'Curas e fermentações longas' },
];

export const ESSAYS: GastronomyEssay[] = [
  {
    id: 'fogo-e-brasa',
    category: 'Fogo & Brasa',
    title: 'A Física da Brasa: Calor Radiante e Reação de Maillard',
    subtitle:
      'Por que cozinhar sobre madeira carbonizada exige leitura de altura, umidade superficial e descanso prolongado da proteína.',
    author: 'Clara Vasconcelos',
    authorRole: 'Pesquisadora de Cozinha Térmica',
    publishedAt: 'Outubro 2026',
    readTime: '8 min de leitura',
    figureNumber: 'Fig. 2',
    figureCaption: 'Cogumelos silvestres salteados em ferro fundido sobre brasa viva de carvalho branco.',
    imageUrl: '/src/assets/images/essay_open_fire_1797726464985.jpg',
    imageAlt:
      'Brasas incandescentes em lareira de pedra com frigideira de ferro fundido selando cogumelos silvestres e alho.',
    featured: true,
    pullQuote:
      'A chama direta queima o açúcar antes de aquecer o centro; a brasa madura transfere energia por radiação infravermelha limpa.',
    paragraphs: [
      'Quando a lenha perde sua umidade inicial e os gases voláteis se dissipam, o fogão aberto deixa de ser um instrumento imprevisível e passa a operar como um emissor preciso de calor radiante. Na cozinha de fogo vivo, o verdadeiro controle não está na altura da chama, mas na espessura do leito de cinzas brancas que regula o oxigênio.',
      'Ao aproximar cogumelos silvestres ou cortes de longa maturação em ferro fundido pré-aquecido a 240°C, a água superficial evapora nos primeiros quinze segundos. Somente após essa secagem rápida os aminoácidos e açúcares redutores iniciam a cascata aromática da reação de Maillard, produzindo notas de avelã tostada, manteiga noisette e madeira seca.',
      'O erro mais frequente na grelha é o movimento ansioso. Virar o alimento antes que a crosta proteica se desprenda naturalmente da superfície metálica rompe fibras e libera sucos que resfriam o fundo da frigideira. A paciência entre a primeira selagem e o repouso final sobre grade morna é o que distingue um prato carbonizado de um assado profundo.',
    ],
    marginNotes: [
      {
        label: 'Temperatura de Selagem',
        value: '235°C – 260°C',
        detail: 'Ferro fundido seco antes da adição de gordura de alto ponto de fumaça.',
      },
      {
        label: 'Madeira Recomendada',
        value: 'Carvalho / Jabuticabeira',
        detail: 'Densidade alta garante brasa estável por até 90 minutos sem fuligem ácida.',
      },
      {
        label: 'Descanso Pós-Fogo',
        value: '1/3 do tempo total',
        detail: 'Permite redistribuição de umidade interna sem perda no corte.',
      },
    ],
  },
  {
    id: 'fermentacao-viva',
    category: 'Fermentação',
    title: 'Culturas Silenciosas: Salmoura, Koji e Acidez Equilibrada',
    subtitle:
      'Como bactérias ácido-lácticas e fungos nobres constroem profundidade umami sem recorrer a caldos concentrados.',
    author: 'Henrique Sato',
    authorRole: 'Mestre Fermentador e Padeiro',
    publishedAt: 'Setembro 2026',
    readTime: '7 min de leitura',
    figureNumber: 'Fig. 3',
    figureCaption: 'Potes herméticos com missô de grão-de-bico, pimentas em salmoura a 2,5% e levain ativo.',
    imageUrl: '/src/assets/images/essay_fermentation_1797726465790.jpg',
    imageAlt:
      'Três potes de vidro sobre bancada de calcário contendo missô dourado, pimentas fermentadas e fermento natural ativo.',
    pullQuote:
      'O sal não serve apenas para conservar; ele atua como porteiro seletivo, silenciando microrganismos oportunistas para que os lactobacilos dominem.',
    paragraphs: [
      'A fermentação culinária moderna abandonou a intuição vaga em favor de duas métricas absolutas: percentual exato de sal sobre o peso total e controle térmico ambiente. Uma salmoura a 2,5% calculada sobre a soma de água e vegetais cria um ambiente seguro para que bactérias lácticas transformem açúcares simples em ácido láctico limpo e complexo.',
      'No trabalho com Aspergillus oryzae — o fungo koji cultivado sobre arroz ou cevada —, enzimas como amilases e proteases quebram amidos em glicose e proteínas em glutamatos livres. Essa pré-digestão enzimática explica por que um fio de missô jovem ou shio koji aplicado sobre legumes assados multiplica o sabor sem mascarar a identidade vegetal.',
      'Em nossa bancada, cada pote recebe registro de data, temperatura média da sala e pH final esperado. A fermentação deixa de ser um acaso de despensa para tornar-se um tempero estrutural de precisão.',
    ],
    marginNotes: [
      {
        label: 'Salinidade Padrão',
        value: '2,0% – 3,0%',
        detail: 'Calculado sobre o peso somado de vegetais e água filtrada.',
      },
      {
        label: 'Faixa Ideal Láctica',
        value: '20°C – 24°C',
        detail: 'Temperaturas mais baixas favorecem aromas florais e acidez suave.',
      },
      {
        label: 'Meta de Segurança',
        value: 'pH < 4,2',
        detail: 'Atingido tipicamente entre o quarto e o sétimo dia de fermentação.',
      },
    ],
  },
  {
    id: 'mar-e-costa',
    category: 'Mar & Costa',
    title: 'Cura Seca em Peixes de Linha e Óleos Aromáticos a Frio',
    subtitle:
      'A técnica do kombu-jime e da desidratação controlada para concentrar textura e doçura marinha em crudos.',
    author: 'Beatriz Monteiro',
    authorRole: 'Chef de Cozinha Costeira',
    publishedAt: 'Agosto 2026',
    readTime: '6 min de leitura',
    figureNumber: 'Fig. 4',
    figureCaption: 'Lâminas de robalo curado a seco com pólen de funcho e óleo verde prensado a frio.',
    imageUrl: '/src/assets/images/essay_coastal_seafood_1797726465171.jpg',
    imageAlt:
      'Prato de cerâmica clara com crudo de peixe branco curado, ervas frescas, pólen de funcho e gotas de óleo verde sobre mesa de ardósia.',
    pullQuote:
      'Retirar apenas oito por cento da água livre de um peixe branco transforma sua mordida de aquosa para aveludada.',
    paragraphs: [
      'A ideia de que o peixe mais saboroso é sempre o recém-saído do mar ignora a bioquímica do rigor mortis. Em peixes brancos de carne firme, como o robalo e o badejo, o descanso refrigerado envolto em papel absorvente após sangria limpa permite que o inosinato — nucleotídeo responsável pelo umami — atinja seu pico entre o segundo e o quarto dia.',
      'Uma cura seca rápida com sal fino e açúcar demerara por quarenta minutos, seguida de lavagem em água gelada e secagem rigorosa, firma a superfície do filé e realça sua doçura natural. Ao final, evitamos sucos cítricos agressivos que desnaturam a proteína prematuramente, preferindo óleos extraídos a frio de ervas costeiras e acidez pontual de vinagre de arroz ou tucupi.',
      'O resultado no prato é silencioso: lâminas translúcidas que cedem sob o garfo sem liberar líquido, escoltadas por notas herbáceas de funcho selvagem.',
    ],
    marginNotes: [
      {
        label: 'Câmara de Maturação',
        value: '1°C – 2°C',
        detail: 'Umidade controlada entre 75% e 80% sem contato direto com gelo derretido.',
      },
      {
        label: 'Proporção de Cura',
        value: '3 : 1 (Sal / Açúcar)',
        detail: 'Aplicação breve de 35 a 45 minutos antes do enxágue gelado.',
      },
    ],
  },
  {
    id: 'arquitetura-da-massa',
    category: 'Confeitaria',
    title: 'Laminação, Manteiga Seca e Ganaches de Origem Única',
    subtitle:
      'O rigor térmico na confeitaria clássica: cristais de gordura, ponto de fusão e equilíbrio entre amargor e sal.',
    author: 'Rafael Alencar',
    authorRole: 'Chef Confeiteiro e Chocolatier',
    publishedAt: 'Julho 2026',
    readTime: '9 min de leitura',
    figureNumber: 'Fig. 5',
    figureCaption: 'Folhado de fermentação mista e tartelete de chocolate 72% com flor de sal sobre mármore.',
    imageUrl: '/src/assets/images/essay_artisan_pastry_1797726466358.jpg',
    imageAlt:
      'Croissant folhado em camadas crocantes ao lado de fatia de torta de ganache de chocolate escuro com nibs de cacau sobre mármore.',
    pullQuote:
      'Entre 14°C e 16°C, a manteiga de alto teor lipídico dobra sem quebrar e sem fundir dentro da massa.',
    paragraphs: [
      'A laminação é um exercício de geometria térmica. Para que vinte e sete camadas alternadas de massa e manteiga permaneçam independentes até o choque do forno a 200°C, a plasticidade da gordura precisa igualar exatamente a extensibilidade do glúten relaxado.',
      'Na ganache de chocolate de origem única, a mesma obsessão pela emulsão rege o brilho espelhado. Ao verter creme de leite aquecido sobre chocolate picado de cacau sul-baiano, o movimento deve partir do centro em círculos curtos com espátula de silicone, formando um núcleo elástico e brilhante antes de incorporar o restante do líquido.',
      'Uma pitada mínima de flor de sal sobre a superfície já cristalizada interrompe a percepção linear do dulçor e abre espaço para as notas de frutas secas e café torrado presentes na amêndoa do cacau.',
    ],
    marginNotes: [
      {
        label: 'Manteiga de Folhado',
        value: '84% de gordura',
        detail: 'Menor teor de água evita vapor excessivo e garante favo aerado e seco.',
      },
      {
        label: 'Curva de Temperagem',
        value: '45°C → 27°C → 31°C',
        detail: 'Cristalização Beta-V para brilho firme e estalo limpo ao partir.',
      },
    ],
  },
];

export const TECHNIQUES: CulinaryTechnique[] = [
  {
    id: 'emulsao-classica',
    index: '01',
    title: 'Emulsão Clássica a Frio',
    discipline: 'Molhos & Bases',
    tempRange: '18°C – 22°C',
    restingTime: 'Uso imediato · Validade 48h a 4°C',
    summary:
      'Estabilização de fase oleosa dispersa em fase aquosa utilizando lecitina da gema e acidez cítrica ou acética como agente de tensão.',
    baseLabel: 'Gema de ovo fresca',
    baseUnit: 'g',
    defaultBaseAmount: 40,
    minBase: 20,
    maxBase: 200,
    stepBase: 10,
    ratios: [
      { name: 'Óleo neutro ou azeite suave', ratioPerBase: 5.5, unit: 'ml', note: 'Adicionar em fio contínuo inicial' },
      { name: 'Vinagre de vinho branco ou limão', ratioPerBase: 0.45, unit: 'ml', note: 'Metade no início, metade no ajuste final' },
      { name: 'Mostarda Dijon lisa', ratioPerBase: 0.25, unit: 'g', note: 'Auxilia a estabilidade inicial' },
      { name: 'Água filtrada fria', ratioPerBase: 0.2, unit: 'ml', note: 'Apenas se a emulsão espessar demais' },
      { name: 'Sal refinado', ratioPerBase: 0.06, unit: 'g', note: 'Dissolver na fase aquosa antes do óleo' },
    ],
    checkpoints: [
      'Todos os ingredientes devem estar na mesma temperatura ambiente (18°C–22°C) antes de iniciar.',
      'Dissolva o sal no vinagre antes de bater as gemas para evitar pontos translúcidos.',
      'Se a mistura começar a separar, pare o óleo imediatamente e bata sobre 5 ml de água morna.',
    ],
    pitfall:
      'Despejar o óleo rápido demais nos primeiros 30 segundos impede que as gotículas sejam envolvidas pelas micelas de lecitina.',
  },
  {
    id: 'massa-mae',
    index: '02',
    title: 'Pão Rústico de Alta Hidratação',
    discipline: 'Panificação Natural',
    tempRange: '24°C fermentação · 250°C forno',
    restingTime: '14h – 18h maturação a 4°C',
    summary:
      'Formulações percentuais de padeiro para fermentação mista com autólise prolongada, dobras de tensão e cocção com vapor inicial.',
    baseLabel: 'Farinha de trigo forte (W280+)',
    baseUnit: 'g',
    defaultBaseAmount: 500,
    minBase: 250,
    maxBase: 2000,
    stepBase: 50,
    ratios: [
      { name: 'Água filtrada (74% hidratação)', ratioPerBase: 0.74, unit: 'ml', note: 'Reservar 5% para incorporar junto ao sal' },
      { name: 'Fermento natural ativo (Levain 100%)', ratioPerBase: 0.2, unit: 'g', note: 'Usar no pico de crescimento (dobro de volume)' },
      { name: 'Sal marinho moído fino', ratioPerBase: 0.022, unit: 'g', note: 'Adicionar 45 min após a autólise' },
    ],
    checkpoints: [
      'Misture apenas farinha e 69% de água por 45 minutos (autólise) antes de adicionar o levain.',
      'Realize 4 séries de dobras tipo coil-fold espaçadas a cada 35 minutos.',
      'Asse com tampa fechada em panela de ferro nos primeiros 20 minutos para retenção total de vapor.',
    ],
    pitfall:
      'Forçar o tempo de fermentação em massa fria resulta em miolo denso e casca pálida com baixa caramelização.',
  },
  {
    id: 'salmoura-equilibrio',
    index: '03',
    title: 'Salmoura de Equilíbrio (Aves & Suínos)',
    discipline: 'Curas & Pré-preparo',
    tempRange: '2°C – 4°C',
    restingTime: '6h – 12h submerso',
    summary:
      'Difusão osmótica calculada sobre o peso combinado de proteína e água, garantindo retenção de suculência sem excesso de sal.',
    baseLabel: 'Peso da peça + água de cobertura',
    baseUnit: 'g',
    defaultBaseAmount: 1000,
    minBase: 500,
    maxBase: 4000,
    stepBase: 100,
    ratios: [
      { name: 'Sal marinho sem iodo (1,8%)', ratioPerBase: 0.018, unit: 'g', note: 'Dissolução completa antes da imersão' },
      { name: 'Açúcar mascavo ou demerara (1,0%)', ratioPerBase: 0.01, unit: 'g', note: 'Equilibra salinidade e auxilia douramento' },
      { name: 'Pimenta-do-reino quebrada', ratioPerBase: 0.003, unit: 'g', note: 'Infusionar em 20% da água aquecida' },
      { name: 'Louro seco e tomilho fresco', ratioPerBase: 0.002, unit: 'g', note: 'Resfriar infusão antes de juntar ao restante' },
    ],
    checkpoints: [
      'A solução deve atingir no máximo 4°C antes de entrar em contato com a proteína.',
      'Após retirar da salmoura, seque a superfície completamente e deixe descansar descoberto por 4h na geladeira.',
    ],
    pitfall:
      'Calcular o percentual de sal apenas sobre a água em vez do peso total (água + proteína) leva a cortes excessivamente salgados.',
  },
  {
    id: 'fundo-escuro',
    index: '04',
    title: 'Fundo Escuro Reduzido (Demi-glace)',
    discipline: 'Fundos & Extração',
    tempRange: '88°C – 92°C (mijoter)',
    restingTime: '8h extração lenta + redução',
    summary:
      'Extração de colágeno e compostos sápidos através de tostagem prévia de ossos e mirepoix sem ebulição turbulenta.',
    baseLabel: 'Ossos bovinos tostados',
    baseUnit: 'g',
    defaultBaseAmount: 1000,
    minBase: 500,
    maxBase: 3000,
    stepBase: 250,
    ratios: [
      { name: 'Água fria filtrada', ratioPerBase: 2.0, unit: 'ml', note: 'Sempre iniciar em água fria para extração limpa' },
      { name: 'Cebola e cenoura em cubos médios', ratioPerBase: 0.25, unit: 'g', note: 'Caramelizar separadamente antes de unir' },
      { name: 'Salsão em talos', ratioPerBase: 0.08, unit: 'g', note: 'Adicionar na última hora ou junto ao mirepoix' },
      { name: 'Extrato de tomate concentrado', ratioPerBase: 0.04, unit: 'g', note: 'Pincelar nos ossos nos últimos 15 min de forno' },
      { name: 'Vinho tinto seco para deglaçar', ratioPerBase: 0.15, unit: 'ml', note: 'Reduzir a seco antes de cobrir com água' },
    ],
    checkpoints: [
      'Nunca deixe o fundo ferver vigorosamente; bolhas grandes emulsionam gordura e turvam o caldo.',
      'Espume apenas nos primeiros 40 minutos de aquecimento gradual.',
      'Passe por chinois fino sem pressionar os sólidos ao finalizar.',
    ],
    pitfall:
      'Adicionar sal durante o cozimento longo torna a redução final intragável após evaporar 70% do volume.',
  },
  {
    id: 'ganache-emulsionada',
    index: '05',
    title: 'Ganache Emulsionada de Corte (70%)',
    discipline: 'Confeitaria & Cacau',
    tempRange: '32°C – 35°C emulsão',
    restingTime: '12h cristalização a 16°C',
    summary:
      'Suspensão sedosa de manteiga de cacau e sólidos de cacau em creme fresco, ajustada para corte limpo em tarteletes ou bombons.',
    baseLabel: 'Chocolate amargo 70% picado',
    baseUnit: 'g',
    defaultBaseAmount: 300,
    minBase: 100,
    maxBase: 1000,
    stepBase: 50,
    ratios: [
      { name: 'Creme de leite fresco (35% gordura)', ratioPerBase: 0.85, unit: 'ml', note: 'Aquecer a 82°C sem ferver' },
      { name: 'Manteiga extra sem sal (pommade)', ratioPerBase: 0.12, unit: 'g', note: 'Emulsionar apenas quando a ganache baixar para 38°C' },
      { name: 'Mel silvestre ou açúcar invertido', ratioPerBase: 0.06, unit: 'g', note: 'Retém umidade e confere brilho acetinado' },
      { name: 'Flor de sal triturada', ratioPerBase: 0.004, unit: 'g', note: 'Dissolver no creme quente' },
    ],
    checkpoints: [
      'Verta o creme quente em três adições, friccionando o centro com espátula até criar núcleo elástico.',
      'Use mixer de imersão submerso sem inclinar para evitar incorporação de bolhas de ar.',
    ],
    pitfall:
      'Incorporar a manteiga com a ganache acima de 45°C separa a gordura, deixando película oleosa após esfriar.',
  },
];

export const INGREDIENTS: SeasonalIngredient[] = [
  {
    id: 'tucupi-negro',
    code: 'ING-01',
    name: 'Tucupi Negro Amazônico',
    scientificName: 'Manihot esculenta (redução fermentada)',
    origin: 'Belém e Ilha do Marajó · Pará',
    season: 'Verão',
    harvestWindow: 'Julho – Dezembro',
    description:
      'Caldo extraído da prensagem da mandioca-brava, fermentado naturalmente e reduzido lentamente em fogo brando por até 36 horas até atingir textura xaroposa e cor ébano.',
    culinaryUse:
      'Substitui reduções animais em glacês vegetais, finaliza peixes gordos grelhados e constrói fundos de umami profundo.',
    pairings: ['Pato assado', 'Caju assado na brasa', 'Jambu fresco', 'Robalo curado'],
    sensory: [
      { label: 'Acidez', score: 7 },
      { label: 'Umami', score: 9 },
      { label: 'Dulçor', score: 5 },
      { label: 'Complexidade', score: 9 },
    ],
    svgVariant: 'tucupi',
  },
  {
    id: 'azeite-serra',
    code: 'ING-02',
    name: 'Azeite Extravirgem de Altitude',
    scientificName: 'Olea europaea · Variedade Arbequina & Koroneiki',
    origin: 'Serra da Mantiqueira · MG / SP',
    season: 'Outono',
    harvestWindow: 'Fevereiro – Maio',
    description:
      'Extraído a frio poucas horas após a colheita manual em pomares acima de 1.100 metros. Apresenta acidez livre abaixo de 0,18% e aroma intenso de folha de tomate e alcachofra.',
    culinaryUse:
      'Finalização a cru sobre pães de fermentação natural, vegetais assados, sorvetes de leite de cabra e emulsões delicadas.',
    pairings: ['Pão de levain', 'Tomate verde', 'Flor de sal', 'Queijo fresco'],
    sensory: [
      { label: 'Frutado', score: 9 },
      { label: 'Picância', score: 6 },
      { label: 'Amargor', score: 5 },
      { label: 'Frescor', score: 10 },
    ],
    svgVariant: 'azeite',
  },
  {
    id: 'flor-de-sal',
    code: 'ING-03',
    name: 'Flor de Sal de Salina Solar',
    scientificName: 'Cloreto de sódio cristalizado em superfície',
    origin: 'Mossoró · Rio Grande do Norte',
    season: 'Primavera',
    harvestWindow: 'Agosto – Janeiro',
    description:
      'Cristais piramidais frágeis colhidos manualmente na película superficial das salinas sob vento constante e sol intenso, preservando traços naturais de magnésio e cálcio.',
    culinaryUse:
      'Aplicação estritamente de finalização após o cozimento para aportar crocância imediata e salinidade não agressiva.',
    pairings: ['Caramelo salgado', 'Bife ancho', 'Chocolate 70%', 'Figos assados'],
    sensory: [
      { label: 'Salinidade', score: 8 },
      { label: 'Crocância', score: 9 },
      { label: 'Mineralidade', score: 8 },
      { label: 'Pureza', score: 9 },
    ],
    svgVariant: 'sal',
  },
  {
    id: 'cogumelo-yanomami',
    code: 'ING-04',
    name: 'Cogumelo Yanomami Desidratado',
    scientificName: 'Lentinus / Panus spp. (mix de floresta)',
    origin: 'Terra Indígena Yanomami · Roraima',
    season: 'Inverno',
    harvestWindow: 'Maio – Setembro',
    description:
      'Espécies silvestres coletadas em troncos caídos de mata ombrófila e secas ao sol ou em fumaça branda. Possuem perfil terroso, notas de castanha e alta concentração de ácido guanílico.',
    culinaryUse:
      'Reidratação em água morna para caldos claros, infusões em manteiga noisette e pó aromático para massas frescas.',
    pairings: ['Manteiga noisette', 'Arroz arbóreo', 'Cebola tostada', 'Tomilho'],
    sensory: [
      { label: 'Umami', score: 10 },
      { label: 'Terroso', score: 9 },
      { label: 'Defumado', score: 6 },
      { label: 'Persistência', score: 9 },
    ],
    svgVariant: 'cogumelo',
  },
  {
    id: 'cacau-bahia',
    code: 'ING-05',
    name: 'Cacau Selvagem de Cabruca',
    scientificName: 'Theobroma cacao · Varietal Forastero / Trinitário',
    origin: 'Sul da Bahia · Ilhéus e Uruçuca',
    season: 'Outono',
    harvestWindow: 'Abril – Julho',
    description:
      'Cultivado à sombra da Mata Atlântica preservada. Amêndoas fermentadas em cochos de madeira por seis dias e secas ao sol, revelando acidez de frutas amarelas e baixa adstringência.',
    culinaryUse:
      'Nibs torrados em pratos salgados com caça ou raízes, além de ganaches e sobremesas com mínimo açúcar adicionado.',
    pairings: ['Cumaru', 'Café coado', 'Pimenta-rosa', 'Laranja-baía'],
    sensory: [
      { label: 'Amargor', score: 7 },
      { label: 'Acidez', score: 6 },
      { label: 'Frutado', score: 8 },
      { label: 'Torra', score: 7 },
    ],
    svgVariant: 'cacau',
  },
  {
    id: 'queijo-canastra',
    code: 'ING-06',
    name: 'Queijo Canastra Maturado 120 Dias',
    scientificName: 'Leite cru bovino + pingo autóctone',
    origin: 'Serra da Canastra · Minas Gerais',
    season: 'Inverno',
    harvestWindow: 'Junho – Agosto',
    description:
      'Produzido com leite cru da ordenha matinal e soro-fermento natural (pingo). A longa maturação em tábuas de madeira desenvolve casca florida seca e massa quebradiça com cristais de tirosina.',
    culinaryUse:
      'Lascas finas em tábuas de degustação, ralado sobre massas com manteiga de garrafa ou em veloutés de vegetais de inverno.',
    pairings: ['Goiabada cascão', 'Mel de abelha nativa', 'Vinho tinto estruturado', 'Nozes pecã'],
    sensory: [
      { label: 'Umami', score: 9 },
      { label: 'Picância', score: 7 },
      { label: 'Salinidade', score: 6 },
      { label: 'Untuosidade', score: 8 },
    ],
    svgVariant: 'queijo',
  },
];
