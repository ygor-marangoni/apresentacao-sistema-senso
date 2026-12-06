'use strict';
(() => {
  let chart;
  const investimento = 80000;
  const lucroMensal = 3000;
  const dinheiro = valor => new Intl.NumberFormat('pt-BR', {style:'currency', currency:'BRL', maximumFractionDigits:0}).format(valor);
  window.initReturnChart = () => {
    const canvas = document.getElementById('return-chart');
    if (!canvas || chart || !window.Chart) return;
    const wrap = canvas.parentElement;
    const fallback = wrap.nextElementSibling;
    wrap.hidden = false;
    const dados = Array.from({length:31}, (_, mes) => ({x:mes, y:mes * lucroMensal - investimento}));
    try {
      chart = new Chart(canvas, {
        type:'line',
        data:{datasets:[{
          label:'Saldo acumulado', data:dados, borderColor:'#2c9c76', borderWidth:4,
          backgroundColor:'rgba(44,156,118,.11)', fill:'origin', tension:0,
          pointRadius:2, pointHoverRadius:8, pointHitRadius:18,
          pointBackgroundColor:'#2c9c76', pointBorderColor:'#fff', pointBorderWidth:2
        }]},
        options:{responsive:true, maintainAspectRatio:false, animation:false,
          interaction:{mode:'nearest', axis:'x', intersect:false},
          plugins:{legend:{display:false}, tooltip:{backgroundColor:'#0d3851', padding:18,
            titleFont:{size:21, weight:'700'}, bodyFont:{size:19}, displayColors:false,
            callbacks:{title: itens => itens[0].parsed.x === 0 ? 'Início da projeção' : `Mês ${itens[0].parsed.x} após estabilização`,
              label: item => {
                const mes=item.parsed.x, gerado=mes*lucroMensal;
                return [`Lucro projetado no mês: ${dinheiro(mes ? lucroMensal : 0)}`,
                  `Lucro projetado acumulado: ${dinheiro(gerado)}`,
                  `Investimento recuperado: ${dinheiro(Math.min(investimento,gerado))}`,
                  `Falta recuperar: ${dinheiro(Math.max(0,investimento-gerado))}`,
                  `Saldo após investimento: ${dinheiro(gerado-investimento)}`];
              }}}},
          scales:{x:{type:'linear', min:0, max:30, ticks:{stepSize:6, color:'#3d6259', font:{size:19}},
              grid:{display:false}, title:{display:true,text:'Meses após a estabilização',color:'#3d6259',font:{size:19}}},
            y:{min:-80000,max:20000, ticks:{stepSize:20000,color:'#3d6259',font:{size:18},
                callback:v=>v===0?'R$ 0':`${v<0?'− ':''}R$ ${Math.abs(v)/1000} mil`},
              grid:{color:ctx=>ctx.tick.value===0?'#0d3851':'#cadfd5',lineWidth:ctx=>ctx.tick.value===0?2:1}}}
        }
      });
      if (fallback) fallback.setAttribute('hidden', '');
    } catch (error) {
      wrap.hidden = true;
      console.error('Não foi possível iniciar o gráfico de retorno.', error);
    }
  };
})();
