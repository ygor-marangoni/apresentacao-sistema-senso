/* Ajustes da revisão final: oferta e transição para demonstração. */
window.SENSO_A[7].html = window.SENSO_A[7].html
  .replace('<strong>R$ 1.049</strong><small>pagamento pelo kit</small>','<strong>R$ 1.049 <small>por kit</small></strong>')
  .replace('<strong>R$ 1.549</strong><small>pagamento pelo kit</small>','<strong>R$ 1.549 <small>por kit</small></strong>')
  .replace('<strong>R$ 150 <small>/ mês</small></strong><small>mensalidade proposta</small>','<strong>R$ 150 <small>/ mês</small></strong>');
const liveSlide = window.SENSO_B.find(s => s.section === 'Senso Live');
if (liveSlide) liveSlide.html = `<div class="live-refined"><div class="live-refined-copy"><p class="prod-kicker">SENSO LIVE</p><h1>Vamos conhecer<br>o Senso.</h1><p>Da leitura dos sinais ao acompanhamento de uma situação de risco.</p><div class="live-refined-tag"><span></span> Demonstração com dados simulados</div></div><div class="live-refined-visual"><img src="assets/images/senso-live-casa.png" alt="Representação conceitual de uma casa monitorada"><span>MONITORAMENTO RESIDENCIAL · CONCEITO</span></div></div>`;
/* Revisão de copy: a tela fica concisa e os detalhes permanecem na fala/notas. */
const refineSlideCopy = (slide, pairs) => {
  if (!slide) return;
  for (const [before, after] of pairs) slide.html = slide.html.replace(before, after);
};
refineSlideCopy(window.SENSO_A[1], [
  ['A longevidade aumenta e a estrutura de cuidado precisa acompanhar essa transformação.', 'Mais longevidade pede novas formas de cuidado.']
]);
refineSlideCopy(window.SENSO_A[2], [
  ['Familiares precisam acompanhar quem está distante sem comprometer sua privacidade.', 'A família quer acompanhar à distância sem invadir a privacidade.'],
  ['Pessoas autônomas que vivem sozinhas e desejam permanecer em casa.', 'Pessoas autônomas que vivem sozinhas e querem permanecer em casa.'],
  ['Quem busca acompanhar o bem-estar e saber quando agir.', 'Acompanhar o bem-estar e saber quando agir.']
]);
refineSlideCopy(window.SENSO_A[4], [
  ['Familiares valorizam uma forma de acompanhar idosos que vivem sozinhos, preservando a privacidade e ajudando a identificar riscos.', 'Famílias valorizam acompanhamento que preserva a privacidade e ajuda a perceber riscos.'],
  ['15 a 20 pessoas. Metas: 70% reconhecerem a insegurança, mais de 60% valorizarem a ausência de câmeras e 50% aceitarem testar um piloto.', '15 a 20 familiares. Metas: 70% reconhecerem a insegurança; mais de 60% valorizarem a ausência de câmeras; 50% aceitarem um piloto.'],
  ['Mais de 1.000 buscas mensais e/ou crescimento de 10% em seis meses, conforme os termos e a região definidos no estudo.', 'Meta: mais de 1.000 buscas por mês e/ou crescimento de 10% em seis meses, nos termos e na região definidos.'],
  ['10 participantes previstos. Meta de 70% identificarem demanda recorrente por privacidade e discrição.', '10 empresários. Meta: pelo menos 70% identificarem demanda recorrente por privacidade e discrição.'],
  ['Os percentuais são critérios de validação, não resultados medidos.', 'Metas planejadas, não resultados medidos.']
]);
refineSlideCopy(window.SENSO_A[5], [
  ['Categorias diferentes atendem a necessidades diferentes. A proposta Senso ainda depende de validação.', 'Cada categoria atende a uma necessidade. A proposta do Senso ainda depende de validação.'],
  ['Referências pesquisadas no plano: MedicMe, TeleHelp, HelpCare e Apple Watch. Algumas soluções já incluem detecção automática.', 'Exemplos do plano: MedicMe, TeleHelp, HelpCare e Apple Watch. Algumas soluções também detectam automaticamente.']
]);
refineSlideCopy(window.SENSO_A[7], [
  ['Dois kits de instalação e um serviço contínuo para acompanhar a rotina.', 'Dois kits de instalação e uma assinatura de acompanhamento.'],
  ['Para uma residência com cobertura essencial.', 'Cobertura essencial para uma residência.'],
  ['Mais pontos de monitoramento na residência.', 'Mais sensores em diferentes pontos da casa.'],
  ['Acompanhamento para quem cuida à distância.', 'Acompanhamento remoto para familiares.']
]);
window.SENSO_A[7].notes = 'Valores propostos para o modelo acadêmico. O hardware ainda não foi fabricado. A operação inicial foi planejada para Uberlândia. O Essencial prevê gateway, três nós sensores, sensor ambiental e instalação. O Ampliado prevê gateway, seis nós sensores, sensor ambiental e instalação. O Senso Cuidado propõe assinatura mensal com plataforma, aplicativo, notificações, manutenção, suporte e configuração.';
refineSlideCopy(window.SENSO_B[0], [
  ['O cálculo supõe lucro mensal constante e não considera o período até a operação se estabilizar.', 'Retorno simples após a estabilização, supondo lucro mensal constante.']
]);
refineSlideCopy(window.SENSO_B[1], [
  ['Estoque e caixa já estão incluídos no total.', 'O total inclui o capital de giro.'],
  ['Na estimativa em escala, esses dois componentes formam a necessidade de capital de giro.', 'Estoque inicial e caixa mínimo compõem essa parcela.']
]);
refineSlideCopy(window.SENSO_B[0], [
  ['Conta baseada nas assinaturas; receitas com kits não estão incluídas.', 'A margem é uma hipótese; custos, despesas e impostos precisam de detalhamento.'],
  ['Retorno simples após a estabilização, supondo lucro mensal constante.', 'Ponto de equilíbrio: depende dos custos fixos e da margem por cliente. O prazo até a estabilização não está incluído.']
]);
refineSlideCopy(window.SENSO_B[1], [
  ['<div><span>Caixa mínimo</span><b>R$ 105.865,99</b></div><footer>As premissas deste cenário ainda precisam ser conciliadas com o plano comercial.</footer>', '<div><span>Caixa mínimo</span><b>R$ 105.865,99</b></div><div><span>Capital de giro estimado</span><b>R$ 293.465,99</b></div><footer>Os R$ 80 mil do cenário inicial usam outra estrutura; a diferença entre cenários ainda precisa ser detalhada.</footer>']
]);
window.SENSO_B[0].notes = 'Cem clientes a R$ 150 geram R$ 15 mil mensais em assinaturas. A margem líquida de 20% é uma hipótese; custos, despesas e impostos precisam ser detalhados. Os R$ 3 mil mensais e os 26,7 meses são uma aproximação após estabilização, sem incluir o tempo até atingir 100 clientes. O retorno desde o início requer fluxo de caixa. O ponto de equilíbrio depende dos custos fixos e da margem de contribuição por cliente.';
refineSlideCopy(window.SENSO_B[0], [
  ['<span>Receita recorrente mensal</span><b>R$ 15 mil</b><small>100 clientes × R$ 150</small></div><div><span>Lucro mensal assumido</span><b>R$ 3 mil</b><small>20% da receita</small>', '<span>Receita mensal</span><b>R$ 15 mil</b><small>100 clientes × R$ 150</small></div><div><span>Custos, despesas e tributos</span><b>− R$ 12 mil</b><small>80% da receita</small>'],
  ['A margem é uma hipótese; custos, despesas e impostos precisam de detalhamento.', 'R$ 15 mil − R$ 12 mil = R$ 3 mil de lucro mensal · margem líquida de 20%.']
]);
window.SENSO_B[0].notes = 'Com 100 clientes a R$ 150, a receita mensal de assinaturas é R$ 15 mil. Para resultar em margem líquida de 20%, custos, despesas e tributos precisam totalizar R$ 12 mil, deixando R$ 3 mil de lucro. A divisão desses custos por categoria ainda precisa ser levantada. Os R$ 80 mil divididos por R$ 3 mil resultam em 26,7 meses após estabilização; a conta não inclui o tempo até atingir 100 clientes nem substitui o fluxo de caixa. O ponto de equilíbrio depende dos custos fixos e da margem de contribuição por cliente.';
window.SENSO_B[0].html = `<section class="fin-refined fin-plan"><header><p class="fin-refined-kicker">PLANEJAMENTO FINANCEIRO · PLANO DE NEGÓCIO</p><h1>Receitas e custos da operação.</h1><p>Projeção mensal para uma base de 100 clientes.</p></header><div class="fin-refined-grid"><article class="fin-refined-model"><h2>Receita prevista</h2><div class="fin-plan-row"><span>Assinaturas · 100 × R$ 150</span><b>R$ 15.000</b></div><div class="fin-plan-row"><span>Kits · 10 × R$ 1.049</span><b>R$ 10.490</b></div><div class="fin-plan-total"><span>Total mensal</span><strong>R$ 25.490</strong></div><p>Receita dos kits varia conforme as vendas do mês.</p></article><aside class="fin-refined-payback fin-plan-cost"><p class="fin-refined-kicker">CUSTOS DA OPERAÇÃO</p><h2>O que a projeção revela?</h2><div class="fin-plan-row"><span>Custos fixos</span><b>R$ 39.879,38</b></div><div class="fin-plan-row"><span>Custos variáveis</span><b>R$ 10.533,00</b></div><div class="fin-plan-row"><span>Total de custos</span><b>R$ 50.412,38</b></div><div class="fin-plan-gap"><span>Receita menos custos informados</span><strong>− R$ 24.922,38 / mês</strong></div><p>Resultado preliminar antes de outros ajustes; payback depende da conciliação do plano.</p></aside></div><footer class="fin-plan-source">Fonte: Plano de Negócio · seções 5.5 e 5.6</footer></section>`;
window.SENSO_B[0].notes = 'O plano de negócio prevê, para uma base de 100 clientes, R$ 15.000 mensais de assinaturas e R$ 10.490 pela venda de dez kits, totalizando R$ 25.490. A seção 5.6 informa custos fixos de R$ 39.879,38 e variáveis de R$ 10.533, totalizando R$ 50.412,38. A diferença é negativa em R$ 24.922,38 antes de outros ajustes. É preciso verificar a inclusão dos custos dos kits, tributos e eventuais sobreposições; o DRE anual apresenta números inconsistentes com esses valores. Portanto, o payback não pode ser sustentado com essa conta.';
refineSlideCopy(window.SENSO_B[0], [
  ['Receita dos kits varia conforme as vendas do mês.', 'Kit Essencial: custo de componentes de aproximadamente R$ 529 por unidade, além da instalação.'],
  ['Resultado preliminar antes de outros ajustes; payback depende da conciliação do plano.', 'Conferir se o custo dos kits está no total acima. Tributos e payback dependem da conciliação.'],
  ['seções 5.5 e 5.6', 'seções 2.3, 3.2, 5.5 e 5.6']
]);
window.SENSO_B[0].notes += ' O custo de componentes do Kit Essencial é estimado em aproximadamente R$ 529 por unidade, além de instalação de R$ 120 a R$ 180, segundo as seções 2.3 e 3.2. Dez kits corresponderiam a cerca de R$ 5.290 em componentes, sem instalação. O plano não esclarece se esses custos estão incluídos nos R$ 50.412,38; somá-los novamente sem verificar poderia duplicá-los.';
window.SENSO_B[0].html = `<section class="fin-refined finance-reconciled"><header><p class="fin-refined-kicker">PLANEJAMENTO FINANCEIRO</p><h1>O que o plano projeta para o negócio.</h1><p>Receita, custos e retorno em duas leituras do plano.</p></header><div class="finance-reconciled-grid"><article class="finance-operating"><span class="finance-label">OPERAÇÃO COM 100 CLIENTES</span><h2>Receita e custos mensais</h2><div class="finance-line"><span>Assinaturas · 100 × R$ 150</span><b>R$ 15.000</b></div><div class="finance-line"><span>Venda de kits · 10 × R$ 1.049</span><b>R$ 10.490</b></div><div class="finance-line finance-emphasis"><span>Receita total</span><b>R$ 25.490</b></div><div class="finance-line"><span>Custos fixos e variáveis</span><b>− R$ 50.412</b></div><div class="finance-result"><span>Diferença antes de outros ajustes</span><strong>− R$ 24.922 / mês</strong></div><p>Kit Essencial: cerca de R$ 529 em componentes por unidade, além da instalação. Conferir sua inclusão nos custos totais.</p></article><aside class="finance-return"><span class="finance-label">RESUMO EXECUTIVO · FASE ENXUTA</span><h2>Margem e retorno previstos</h2><div class="finance-metrics"><div><strong>20%</strong><span>margem líquida sobre R$ 15 mil/mês</span></div><div><strong>24–30 <small>meses</small></strong><span>prazo de retorno previsto</span></div></div><p>O resumo estima R$ 3 mil de lucro mensal e investimento inicial de R$ 80 mil.</p><div class="finance-warning">As duas projeções usam estruturas diferentes e ainda precisam ser conciliadas para confirmar a margem e o retorno.</div></aside></div><footer class="fin-plan-source">Fonte: Plano de Negócio</footer></section>`;
window.SENSO_B[0].notes = 'O resumo executivo prevê investimento de R$ 80 mil, margem líquida próxima de 20% sobre R$ 15 mil mensais em assinaturas, lucro de R$ 3 mil e retorno entre 24 e 30 meses. Já o plano financeiro para 100 clientes apresenta R$ 15 mil em assinaturas e R$ 10.490 por dez kits, frente a R$ 50.412,38 em custos fixos e variáveis. A diferença é negativa em R$ 24.922,38 antes de outros ajustes. O Kit Essencial custa cerca de R$ 529 em componentes, mais R$ 120 a R$ 180 de instalação; precisamos verificar se já está incluído nos custos informados. As estruturas e o DRE precisam ser conciliados para sustentar a margem e o payback.';
refineSlideCopy(window.SENSO_B[0], [
  ['O que o plano projeta para o negócio.', 'Nossa projeção para o negócio.'],
  ['Receita, custos e retorno em duas leituras do plano.', 'Receita, custos e retorno em duas estruturas de operação.'],
  ['Kit Essencial: cerca de R$ 529 em componentes por unidade, além da instalação. Conferir sua inclusão nos custos totais.', 'Kit Essencial: cerca de R$ 529 em componentes por unidade, além da instalação.'],
  ['RESUMO EXECUTIVO · FASE ENXUTA', 'FASE INICIAL · ESTRUTURA ENXUTA'],
  ['O resumo estima R$ 3 mil de lucro mensal e investimento inicial de R$ 80 mil.', 'Estimamos R$ 3 mil de lucro mensal e investimento inicial de R$ 80 mil.'],
  ['As duas projeções usam estruturas diferentes e ainda precisam ser conciliadas para confirmar a margem e o retorno.', 'A margem e o retorno se referem à estrutura enxuta; a operação detalhada considera uma estrutura maior.']
]);
refineSlideCopy(window.SENSO_B[1], [
  ['Os R$ 80 mil do cenário inicial usam outra estrutura; a diferença entre cenários ainda precisa ser detalhada.', 'Na fase inicial, prevemos uma estrutura enxuta, com investimento de R$ 80 mil.']
]);
refineSlideCopy(window.SENSO_B[0], [
  ['<p>Estimamos R$ 3 mil de lucro mensal e investimento inicial de R$ 80 mil.</p>', '<div class="finance-margin-detail"><div><span>Assinaturas no ano · R$ 15 mil × 12</span><b>R$ 180 mil</b></div><div><span>Receita mensal − lucro projetado</span><b>R$ 15 mil − R$ 3 mil</b></div><p>Custos, despesas e tributos implícitos: R$ 12 mil/mês. Assim, R$ 3 mil ÷ R$ 15 mil = 20%.</p></div><p>Investimento inicial previsto: R$ 80 mil.</p>'],
  ['A margem e o retorno se referem à estrutura enxuta; a operação detalhada considera uma estrutura maior.', 'A operação detalhada ao lado considera uma estrutura maior.']
]);
window.SENSO_B[0].notes = 'Com 100 assinaturas de R$ 150, projetamos R$ 15 mil por mês ou R$ 180 mil em 12 meses, sem incluir kits. A margem de 20% equivale a R$ 3 mil divididos por R$ 15 mil. Para obter esse lucro, o total implícito de custos, despesas e tributos seria R$ 12 mil por mês. O plano não discrimina esse total por categoria. A projeção de retorno para a estrutura enxuta é de 24 a 30 meses, com investimento inicial de R$ 80 mil. Na operação detalhada, receita de R$ 25.490 e custos de R$ 50.412,38 resultam em diferença negativa de R$ 24.922,38 antes de outros ajustes. As duas projeções não estão conciliadas.';
refineSlideCopy(window.SENSO_B[1], [['Uma estrutura diferente do cenário inicial, com premissas próprias.', 'Estrutura detalhada no plano para uma operação com 100 clientes.']]);
window.SENSO_B[1].notes = 'A operação em escala estima R$ 545.465,96. Estoque inicial e caixa mínimo somam R$ 293.465,99 de capital de giro, já incluído no total. Os R$ 80 mil do cenário inicial usam outra estrutura; a diferença precisa ser detalhada e conciliada com o plano comercial.';
window.SENSO_B[1].title = 'O caminho para cobrir os custos.';
window.SENSO_B[1].html = `<section class="fin-refined profit-path"><header><p class="fin-refined-kicker">VIABILIDADE FINANCEIRA</p><h1>O caminho até o lucro.</h1><p>Onde estamos na projeção e o que falta para cobrir os custos.</p></header><div class="profit-path-grid"><div class="profit-chart"><span class="finance-label">COMPARAÇÃO MENSAL · OPERAÇÃO COM 100 CLIENTES</span><div class="profit-chart-row"><div class="profit-chart-label"><span>Receita projetada</span><strong>R$ 25.490</strong></div><div class="profit-track"><div class="profit-bar revenue"></div></div></div><div class="profit-chart-row"><div class="profit-chart-label"><span>Custos informados</span><strong>R$ 50.412</strong></div><div class="profit-track"><div class="profit-bar costs"></div></div></div><div class="profit-gap"><span>Diferença a cobrir</span><strong>R$ 24.922 <small>/ mês</small></strong></div><p>Receitas de assinaturas e kits comparadas aos custos fixos e variáveis informados.</p></div><aside class="profit-reading"><span class="finance-label">COMO LER O GRÁFICO</span><h2>Para chegar ao lucro, a receita precisa superar os custos.</h2><p>Com os custos atuais constantes, seriam necessários mais R$ 24.922 por mês em receita para cobri-los.</p><div>Novas vendas também podem gerar custos. O ponto de equilíbrio e o lucro dependem dessa composição e dos tributos.</div></aside></div><footer class="fin-plan-source">Fonte: Plano de Negócio</footer></section>`;
window.SENSO_B[1].notes = 'O gráfico compara a receita mensal estimada de R$ 25.490, somando assinaturas e dez kits, com R$ 50.412,38 de custos mensais. A diferença é de R$ 24.922,38 antes de outros ajustes. Com custos constantes, a receita precisaria crescer nessa quantia para igualá-los; acima disso, haveria saldo positivo antes de outros ajustes. Novas vendas podem aumentar custos variáveis e tributos. Não há dados conciliados suficientes para projetar quantos clientes ou kits gerariam lucro líquido.';
window.SENSO_B[0].html = `<section class="fin-refined finance-reconciled"><header><p class="fin-refined-kicker">PLANEJAMENTO FINANCEIRO · FASE INICIAL</p><h1>Como projetamos o retorno.</h1><p>Uma estrutura enxuta com 100 assinaturas ativas.</p></header><div class="finance-reconciled-grid"><article class="finance-operating"><span class="finance-label">RECEITA RECORRENTE</span><h2>Assinaturas em operação</h2><div class="finance-line"><span>Clientes × mensalidade</span><b>100 × R$ 150</b></div><div class="finance-line finance-emphasis"><span>Receita mensal</span><b>R$ 15 mil</b></div><div class="finance-line"><span>Receita em 12 meses</span><b>R$ 180 mil</b></div><p>Valores referentes às assinaturas, sem incluir vendas de kits.</p></article><aside class="finance-return"><span class="finance-label">MARGEM E INVESTIMENTO</span><h2>Da receita ao resultado</h2><div class="finance-metrics"><div><strong>20%</strong><span>margem líquida projetada</span></div><div><strong>R$ 80 <small>mil</small></strong><span>investimento inicial</span></div></div><div class="finance-margin-detail"><div><span>Receita mensal</span><b>R$ 15 mil</b></div><div><span>Custos, despesas e tributos implícitos</span><b>− R$ 12 mil</b></div><div><span>Lucro mensal projetado</span><b>R$ 3 mil</b></div><p>R$ 3 mil ÷ R$ 15 mil = 20% de margem.</p></div><div class="finance-warning">A composição dos custos dessa fase ainda não está detalhada no plano.</div></aside></div><footer class="fin-plan-source">Fonte: Plano de Negócio</footer></section>`;
window.SENSO_B[0].notes = 'Na estrutura enxuta, o plano projeta 100 assinaturas a R$ 150, totalizando R$ 15 mil por mês e R$ 180 mil em doze meses. O lucro de R$ 3 mil corresponde a 20% da receita, implicando R$ 12 mil em custos, despesas e tributos; o plano não detalha essa composição. As vendas de kits não estão somadas a essa receita. A estrutura detalhada do plano possui custos e receitas diferentes e precisa ser conciliada.';
window.SENSO_B[1].title = 'Retorno acumulado do investimento.';
window.SENSO_B[1].html = `<section class="fin-refined return-chart-slide"><header><p class="fin-refined-kicker">VIABILIDADE FINANCEIRA</p><h1>Quando recuperamos o investimento?</h1><p>Retorno acumulado na operação estabilizada.</p></header><div class="return-chart-layout"><div class="return-plot"><svg viewBox="0 0 1150 480" role="img" aria-label="Gráfico de linha: saldo acumulado parte de menos 80 mil reais e chega a zero aproximadamente no mês 26,7, considerando lucro de 3 mil reais por mês."><g class="return-grid"><path d="M130 50H1090 M130 118H1090 M130 254H1090 M130 390H1090"/></g><g class="return-axis-labels"><text x="112" y="57" text-anchor="end">R$ 20 mil</text><text x="112" y="125" text-anchor="end">R$ 0</text><text x="112" y="261" text-anchor="end">− R$ 40 mil</text><text x="112" y="397" text-anchor="end">− R$ 80 mil</text><text x="130" y="430" text-anchor="middle">0</text><text x="322" y="430" text-anchor="middle">6</text><text x="514" y="430" text-anchor="middle">12</text><text x="706" y="430" text-anchor="middle">18</text><text x="898" y="430" text-anchor="middle">24</text><text x="1090" y="430" text-anchor="middle">30</text><text x="1090" y="467" text-anchor="end">meses após a estabilização</text></g><path class="return-zero" d="M130 118H1090"/><path class="return-line" d="M130 390 L322 328.8 L514 267.6 L706 206.4 L898 145.2 L983.33 118 L1090 84"/><circle class="return-origin" cx="130" cy="390" r="8"/><circle class="return-point" cx="983.33" cy="118" r="11"/><text class="return-point-label" x="963" y="92" text-anchor="end">retorno · 26,7 meses</text></svg></div><aside class="return-chart-summary"><span class="finance-label">RETORNO SIMPLES</span><strong>26,7 <small>meses</small></strong><p>R$ 80 mil de investimento ÷ R$ 3 mil de lucro mensal.</p><div>Após a estabilização, considerando lucro constante e reinvestimento integral no retorno.</div></aside></div><footer class="fin-plan-source">Fonte: Plano de Negócio · cálculo simplificado</footer></section>`;
window.SENSO_B[1].notes = 'A linha mostra uma simulação simples: investimento inicial de R$ 80 mil e lucro constante de R$ 3 mil mensais após a estabilização. O saldo acumulado parte de menos R$ 80 mil e cresce R$ 3 mil a cada mês; cruza zero em 26,7 meses. O plano cita retorno entre 24 e 30 meses. O gráfico não inclui o período para alcançar a operação estabilizada, oscilações, tributos adicionais ou custos não considerados na margem de 20%. O lucro líquido e a composição dos custos precisam ser validados para sustentar essa projeção.';
refineSlideCopy(window.SENSO_B[1], [['Após a estabilização, considerando lucro constante e reinvestimento integral no retorno.', 'Após a estabilização, considerando lucro constante destinado à recuperação do investimento.']]);
refineSlideCopy(window.SENSO_B[0], [[
  '<article class="finance-operating"><span class="finance-label">RECEITA RECORRENTE</span><h2>Assinaturas em operação</h2><div class="finance-line"><span>Clientes × mensalidade</span><b>100 × R$ 150</b></div><div class="finance-line finance-emphasis"><span>Receita mensal</span><b>R$ 15 mil</b></div><div class="finance-line"><span>Receita em 12 meses</span><b>R$ 180 mil</b></div><p>Valores referentes às assinaturas, sem incluir vendas de kits.</p></article>',
  '<article class="finance-operating finance-subscriptions"><span class="finance-label">RECEITA RECORRENTE</span><h2>Assinaturas em operação</h2><div class="subscription-assumptions"><div><strong>100</strong><span>clientes projetados</span></div><div><strong>R$ 150</strong><span>mensalidade por cliente</span></div><div><strong>20%</strong><span>margem líquida projetada</span></div></div><div class="subscription-results"><div><span>Receita mensal</span><b>R$ 15 mil</b><small>100 clientes × R$ 150</small></div><div><span>Receita em 12 meses</span><b>R$ 180 mil</b><small>R$ 15 mil × 12</small></div></div><p>Receita recorrente das assinaturas; vendas de kits são adicionais.</p></article>'
]]);
refineSlideCopy(window.SENSO_B[1], [['<div class="return-plot"><svg', '<div class="return-plot"><div class="return-canvas-wrap" hidden><canvas id="return-chart" role="img" aria-label="Projeção de retorno acumulado. Passe o ponteiro sobre os meses para ver os valores."></canvas></div><svg']]);
refineSlideCopy(window.SENSO_B[0], [
  ['PLANEJAMENTO FINANCEIRO · FASE INICIAL', 'PLANEJAMENTO FINANCEIRO'],
  ['<p>Receita recorrente das assinaturas; vendas de kits são adicionais.</p>', '<div class="subscription-kit"><span>Venda de kits · 10 × R$ 1.049</span><strong>R$ 10.490</strong><small>Receita de venda única, adicional às assinaturas.</small></div>'],
  ['<footer class="fin-plan-source">Fonte: Plano de Negócio</footer>', '']
]);
refineSlideCopy(window.SENSO_B[1], [
  ['<footer class="fin-plan-source">Fonte: Plano de Negócio · cálculo simplificado</footer>', ''],
  ['<text class="return-point-label" x="963" y="92" text-anchor="end">retorno · 26,7 meses</text>', '']
]);
const cenarioSlide = window.SENSO_B.find(slide => slide.html.includes('Estimativas, não vendas realizadas.'));
refineSlideCopy(cenarioSlide, [['<small>Estimativas, não vendas realizadas.</small>', '']]);
refineSlideCopy(window.SENSO_B[0], [
  ['<small>Receita de venda única, adicional às assinaturas.</small>', '<small>Instalação incluída: custo de R$ 120 a R$ 180 por kit.</small><small>Após componentes e instalação: R$ 340 a R$ 400 por kit, antes dos demais custos.</small>'],
  ['<span>Lucro mensal projetado</span><b>R$ 3 mil</b>', '<span>Lucro mensal · assinaturas</span><b>R$ 3 mil</b>'],
  ['<div class="finance-warning">A composição dos custos dessa fase ainda não está detalhada no plano.</div>', '']
]);
refineSlideCopy(window.SENSO_B[1], [
  ['Retorno acumulado na operação estabilizada.', 'Retorno acumulado com o lucro projetado das assinaturas.'],
  ['R$ 80 mil de investimento ÷ R$ 3 mil de lucro mensal.', 'R$ 80 mil de investimento ÷ R$ 3 mil mensais das assinaturas.']
]);
window.SENSO_B[0].notes += ' O preço de R$ 1.049 do Kit Essencial já inclui instalação; ela custa R$ 120 a R$ 180 por unidade. Após R$ 529 em componentes e instalação, restam de R$ 340 a R$ 400 por kit antes de outros custos. Para dez kits seriam R$ 3.400 a R$ 4.000 antes desses custos; isso não é lucro líquido e não foi somado ao lucro de R$ 3 mil das assinaturas.';
refineSlideCopy(window.SENSO_B[0], [
  ['Instalação incluída: custo de R$ 120 a R$ 180 por kit.', 'Por kit: R$ 1.049 − R$ 529 em componentes − R$ 150 em instalação = R$ 370.'],
  ['Após componentes e instalação: R$ 340 a R$ 400 por kit, antes dos demais custos.', '10 kits: R$ 3.700 antes de demais despesas e impostos.'],
  ['margem líquida projetada', 'margem líquida prevista no resumo']
]);
refineSlideCopy(window.SENSO_B[1], [
  ['Retorno acumulado com o lucro projetado das assinaturas.', 'Simulação com o lucro projetado das assinaturas, sem incluir kits.'],
  ['RETORNO SIMPLES', 'SIMULAÇÃO · RETORNO SIMPLES'],
  ['Após a estabilização, considerando lucro constante destinado à recuperação do investimento.', 'Após a estabilização, com lucro de assinaturas constante. A contribuição líquida dos kits ainda não integra esta conta.']
]);
window.SENSO_B[0].notes = 'O resumo executivo projeta R$ 15 mil mensais com 100 assinaturas e margem líquida de 20%, ou R$ 3 mil. A composição dos custos dessa margem não está discriminada. O Kit Essencial custa R$ 1.049 com instalação; usando R$ 529 de componentes arredondados e R$ 150 de instalação, restam R$ 370 por kit antes de demais despesas e tributos. Para dez kits, R$ 3.700 antes desses custos não é lucro líquido nem pode ser somado diretamente aos R$ 3 mil. O DRE cita margem bruta de 88% sobre receita líquida total, mas seus números não fecham com custos e faturamento informados; não demonstra margem do SaaS.';
refineSlideCopy(window.SENSO_B[0], [[
  '<div class="subscription-kit"><span>Venda de kits · 10 × R$ 1.049</span><strong>R$ 10.490</strong><small>Por kit: R$ 1.049 − R$ 529 em componentes − R$ 150 em instalação = R$ 370.</small><small>10 kits: R$ 3.700 antes de demais despesas e impostos.</small></div>',
  '<div class="subscription-kit kit-highlight"><div class="kit-highlight-head"><span>KIT ESSENCIAL · POR UNIDADE</span><strong>R$ 370</strong></div><p>R$ 1.049 − R$ 529 em componentes − R$ 150 de instalação</p><div class="kit-highlight-total"><b>10 kits → R$ 3.700</b><span>De R$ 10.490 em vendas, antes dos demais custos e impostos</span></div></div>'
]]);
refineSlideCopy(window.SENSO_B[1], [
  ['R$ 80 mil de investimento ÷ R$ 3 mil mensais das assinaturas.', 'R$ 80 mil ÷ R$ 3 mil/mês'],
  ['Após a estabilização, com lucro de assinaturas constante. A contribuição líquida dos kits ainda não integra esta conta.', '<b>Somente assinaturas</b><span>Após a estabilização · kits não incluídos</span>']
]);
const partnerSlide = window.SENSO_B.find(s => s.title.startsWith('Parcerias para'));
refineSlideCopy(partnerSlide, [
  ['Parceiros potenciais para viabilizar o produto e levar o cuidado a mais famílias.', 'Rede potencial para desenvolver o produto e chegar às famílias.'],
  ['Fabricantes de sensores, empresas de IoT e provedores de infraestrutura em nuvem.', 'Fabricantes de sensores, empresas de IoT e provedores de nuvem.']
]);
if (partnerSlide) {
  partnerSlide.html = partnerSlide.html
    .replace('Rede potencial para desenvolver o produto e chegar às famílias.', 'Tecnologia, cuidado e implantação: frentes do modelo proposto.')
    .replace('<span class="partner-mark">T</span>', '<span class="partner-mark"><img src="assets/images/icons-3d/connected-sensor.png" alt=""></span>')
    .replace('<span class="partner-mark">S</span>', '<span class="partner-mark"><img src="assets/images/icons-3d/care.png" alt=""></span>')
    .replace('<span class="partner-mark">D</span>', '<span class="partner-mark"><img src="assets/images/icons-3d/home-installation.png" alt=""></span>')
    .replace('<span>Parcerias potenciais, ainda não formalizadas.</span>', '')
    .replace('Parceiros potenciais para viabilizar o produto e levar o cuidado a mais famílias.', 'Tecnologia, cuidado e implantação: frentes do modelo proposto.')
    .replace('Fabricantes de sensores, empresas de IoT e provedores de infraestrutura em nuvem.', 'Sensores, conectividade IoT e infraestrutura em nuvem.')
    .replace('Clínicas, profissionais de saúde e empresas de home care.', 'Clínicas, profissionais e serviços de cuidado domiciliar.');
}
const architectureSlide = window.SENSO_B.find(s => s.title.startsWith('Como os sinais'));
refineSlideCopy(architectureSlide, [
  ['Uma arquitetura pesquisada para o produto, ainda dependente de validação em campo.', 'Arquitetura pesquisada. Validação em campo ainda necessária.'],
  ['Wi-Fi sensing busca interpretar alterações nos sinais de rádio relacionadas à presença e ao movimento.', 'Wi-Fi sensing relaciona mudanças nos sinais de rádio à presença e ao movimento.'],
  ['A confiabilidade depende de hardware compatível, ambiente, processamento, calibração e testes reais. A detecção física não foi comprovada pelo MVP.', 'A confiabilidade depende de hardware compatível, ambiente, processamento, calibração e testes reais. O MVP não comprovou detecção física.']
]);
const mvpSlide = window.SENSO_B.find(s => s.title.startsWith('Da ideia à primeira versão'));
refineSlideCopy(mvpSlide, [
  ['Um MVP de software para explorar a experiência de acompanhamento.', 'MVP de software com dados simulados para demonstrar o acompanhamento.'],
  ['A plataforma reúne sensores virtuais, dados simulados e uma residência tridimensional em uma única experiência.', 'Sensores virtuais, dados simulados e residência tridimensional compõem a experiência.'],
  ['Visualização de informações e atividades da residência.', 'Visualização da rotina e do histórico da residência.'],
  ['Cenários demonstram como sinais podem gerar notificações.', 'Regras aplicadas a dados simulados geram alertas demonstrativos.'],
  ['Construção do hardware, captura real de sinais, calibração e validação residencial.', 'Hardware físico, sinais reais, calibração e validação em residências.']
]);
if (mvpSlide) {
  mvpSlide.html = mvpSlide.html
    .replace('<div><span>ACOMPANHAMENTO</span>', '<div><img class="mvp-function-icon" src="assets/images/icons-3d/dashboard.png" alt=""><span>ACOMPANHAMENTO</span>')
    .replace('<div><span>ANÁLISE</span>', '<div><img class="mvp-function-icon" src="assets/images/icons-3d/alerts.png" alt=""><span>ANÁLISE</span>')
    .replace('<div><span>PRÓXIMAS ETAPAS</span>', '<div><img class="mvp-function-icon" src="assets/images/icons-3d/validation.png" alt=""><span>PRÓXIMAS ETAPAS</span>');
}
mvpSlide.notes = 'O MVP reúne dashboard, sensores virtuais, histórico, gráficos, motor de regras, central de alertas e simulação tridimensional da residência. Os dados são simulados. A demonstração de emergência não aciona serviços externos. Próximas etapas: construir hardware, capturar sinais reais, calibrar o sistema e validar em residências.';
window.SENSO_A[2].notes = 'O plano define dois públicos: idosos de 70 a 85 anos que vivem sozinhos e desejam permanecer em casa, e familiares de 35 a 55 anos que acompanham o bem-estar e podem contratar a solução. Os intervalos etários ficam nas notas para preservar a composição visual limpa. Quedas, imobilidade, mudanças de rotina, sinais de mal-estar quando relatados e dificuldade de pedir ajuda compõem o problema.';
/* O cronograma soma 15 minutos de apresentação e 5 minutos de demonstração. */
const presentationTiming = ['0:25','0:50','0:50','0:55','1:30','1:00','0:55','0:55','1:00','1:00','1:10','0:45','1:05','1:05','1:05','5:00','0:30'];
[...window.SENSO_A, ...window.SENSO_B].forEach((slide, i) => { slide.duration = presentationTiming[i]; });
/* O título do card já explica que são cenários; removemos a legenda redundante. */
[...window.SENSO_A, ...window.SENSO_B].forEach(slide => {
  if (slide.html) slide.html = slide.html.replace('<p>Hipóteses para orientar o planejamento comercial.</p>', '');
});
