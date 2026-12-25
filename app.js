
/* ============ DADOS: edite aqui ============ */
const AD="A definir";
/* ---- Relatório de pregação: para onde enviar ----
   endpoint: cole aqui o endereço do serviço online (ex.: https://formspree.io/f/xxxxxxxx).
   Enquanto estiver vazio, o relatório é enviado pelo WhatsApp do número abaixo (com DDI 55). */
const RELATORIO={
 endpoint:'',
 google:{
  url:'https://docs.google.com/forms/d/e/1FAIpQLSfDDgCZvHRVdT2USxdVUcyEeIEzRd3b1OMBIu7WoH7MONSCVA/formResponse',
  campos:{nome:'entry.2137093128',categoria:'entry.1788954837',participou:'entry.676004239',horas:'entry.921679576',surdos:'entry.550398602',ouvintes:'entry.153841628',
  /* Novos campos: outra atividade, horas de abono e comentários. */
  atividade:'entry.1078810051',abono:'entry.1373049291',comentarios:'entry.1931769304'}
 },
 whatsapp:'5511980575646'
};
const IMG={
 "tpl": "img/pequenas/tpl.jpg",
 "visita": "img/pequenas/visita.jpg",
 "assembleias": "img/pequenas/assembleias.jpg",
 "territorios": "img/pequenas/territorios.jpg",
 "congresso": "img/pequenas/congresso.jpg",
 "contas": "img/pequenas/contas.jpg",
 "hospitalidade": "img/pequenas/hospitalidade.jpg",
 "grupos": "img/pequenas/grupos.jpg",
 "video": "img/pequenas/video.jpg",
 "programa": "img/pequenas/programa.jpg",
 "relatorio": "img/pequenas/relatorio.jpg",
 "limpeza": "img/pequenas/limpeza.jpg",
 "mwb": "img/pequenas/mwb.jpg",
 "sabado": "img/pequenas/sabado.jpg",
 "anuncios": "img/pequenas/anuncios.jpg",
 "hero": "img/pequenas/hero.jpg",
 "qr": "img/pequenas/qr.png"
};
const IMGG={
 "tpl": "img/grandes/tpl.jpg",
 "visita": "img/grandes/visita.jpg",
 "assembleias": "img/grandes/assembleias.jpg",
 "territorios": "img/grandes/territorios.jpg",
 "congresso": "img/grandes/congresso.jpg",
 "contas": "img/grandes/contas.jpg",
 "hospitalidade": "img/grandes/hospitalidade.jpg",
 "grupos": "img/grandes/grupos.jpg",
 "video": "img/grandes/video.jpg",
 "programa": "img/grandes/programa.jpg",
 "relatorio": "img/grandes/relatorio.jpg",
 "limpeza": "img/grandes/limpeza.jpg",
 "mwb": "img/grandes/mwb.jpg",
 "sabado": "img/grandes/sabado.jpg",
 "anuncios": "img/grandes/anuncios.jpg",
 "hero": "img/grandes/hero.jpg"
};
const L=(...p)=>p.map(([a,b])=>[a,b||AD]);
const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DIAS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const dt=iso=>{const [y,m,d]=iso.split('-').map(Number);return new Date(y,m-1,d)};
const dlong=iso=>{const d=dt(iso);return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`};
const dcurta=iso=>{const d=dt(iso);return `${DIAS[d.getDay()]} ${String(d.getDate()).padStart(2,'0')} ${MESES[d.getMonth()]}`};
const hojeISO=()=>{const h=new Date();return `${h.getFullYear()}-${String(h.getMonth()+1).padStart(2,'0')}-${String(h.getDate()).padStart(2,'0')}`};

/* ---- Reunião de sábado ---- */
const SABADO=[
 {d:'2026-12-05',pres:'Guilherme Domingos',n:1,tema:'Você conhece bem a Deus?',orador:'Ricardo Rodrigues Jr',cong:'LS - Tatuí',oracao:'Ricardo Rodrigues Jr'},
 {d:'2026-12-12',pres:'Dergan Bertassi',n:108,tema:'Você pode encarar o futuro com confiança!',orador:'Marcelo Freitas',cong:'LS - Santo Amaro',oracao:'Marcelo Freitas'},
 {d:'2026-12-19',pres:'Thiago Araujo',n:51,tema:'Será que a verdade da Bíblia está mudando a sua vida?',orador:'Antony Durães',cong:'LS - Palmares',oracao:'Antony Durães'},
 {d:'2026-12-26',pres:'Robert Bessa',n:179,tema:'Rejeite as fantasias do mundo, empenhe-se pelas realidades do reino',orador:'Mauro Bessa',cong:'Grupo de Sinais - Capela do Alto',oracao:'Mauro Bessa'}];

/* ---- Reunião de meio de semana (MWB). ['#','Título'] = faixa de seção ---- */
const MWB=[
{d:'2026-12-07',leit:'EZEQUIEL 3-4',rows:[
 ['19:45','Cântico 71 · "Marchamos com Jeová"','Oração: João Pan D\' Arco'],['19:50','Comentários iniciais (1 min)','Presidente: João Pan D\' Arco'],
 ['#','Tesouros da Palavra de Deus'],
 ['19:51','1. Por que não temos medo de pregar? (10 min)','Gabriel Martins'],['20:01','2. Joias espirituais (10 min)','Robert Bessa'],['20:11','3. Leitura da Bíblia (4 min)','Vitor Miguel'],
 ['#','Faça seu melhor no ministério'],
 ['20:16','4. Iniciando conversas (3 min)','Rosângela dos S. / Liriel V.'],['20:20','5. Iniciando conversas (4 min)','Larissa L. / Vitória de O.'],['20:25','6. Fazendo discípulos (5 min)','Rafael F. / Juan S.'],
 ['#','Nossa vida cristã'],
 ['20:31','Cântico 161 · "Fazer tua vontade é o meu prazer"',''],['20:35','7. Necessidades locais (15 min)','Leandro Paixão'],['20:50','8. Estudo bíblico de congregação (30 min)','Dirigente: Erick Freitas'],['21:20','Comentários finais (3 min)',''],['21:30','Cântico 7 · "Jeová, nossa força e poder"','Oração: Miguel Campos']]},
{d:'2026-12-14',leit:'EZEQUIEL 5-6',rows:[
 ['19:45','Cântico 49 · "Como alegrar a Jeová"','Oração: Vinicius Paixão'],['19:50','Comentários iniciais (1 min)','Presidente: Vinicius Paixão'],
 ['#','Tesouros da Palavra de Deus'],
 ['19:51','1. Pessoas que adoram ídolos deixam Jeová muito triste (10 min)','Kaio Vicente'],['20:01','2. Joias espirituais (10 min)','Dergan Bertassi'],['20:11','3. Leitura da Bíblia (4 min)','Thiago Araujo'],
 ['#','Faça seu melhor no ministério'],
 ['20:16','4. Iniciando conversas (3 min)','Vladimir O. / Felipe C.'],['20:20','5. Cultivando o interesse (4 min)','Jamile O. / Eliana T.'],['20:25','6. O que você diria? (5 min)','Luis Eduardo'],
 ['#','Nossa vida cristã'],
 ['20:31','Cântico 153 · "Jeová, me dá coragem"',''],['20:35','7. Por que não participamos de cerimônias nacionalistas? (15 min)','Leandro Paixão'],['20:50','8. Estudo bíblico de congregação (30 min)','Dirigente: Miguel Campos'],['21:20','Comentários finais (3 min)',''],['21:30','Cântico 133 · "Quero ser um jovem leal"','Oração: Rafael Felix']]},
{d:'2026-12-21',leit:'EZEQUIEL 7-8',rows:[
 ['19:45','Cântico 128 · "Persevere até o fim"','Oração: Antony Durães'],['19:50','Comentários iniciais (1 min)','Presidente: Antony Durães'],
 ['#','Tesouros da Palavra de Deus'],
 ['19:51','1. O dia de Jeová virá na hora certa (10 min)','Dergan Bertassi'],['20:01','2. Joias espirituais (10 min)','Juan Salmeronn'],['20:11','3. Leitura da Bíblia (4 min)','Gabriel Bispo'],
 ['#','Faça seu melhor no ministério'],
 ['20:16','4. Iniciando conversas (3 min)','Cícera M. / Elisangêla A.'],['20:20','5. Cultivando o interesse (4 min)','Gicicleide dos S. / Sueli M.'],['20:25','6. Fazendo discípulos (5 min)','Michelle S. / Izabelly D.'],
 ['#','Nossa vida cristã'],
 ['20:31','Cântico 139 · "Imagine a si mesmo no Paraíso"',''],['20:35','7. Pensa nas consequências (15 min)','Guilherme Domingos'],['20:50','8. Estudo bíblico de congregação (30 min)','Dirigente: Vinicius Paixão'],['21:20','Comentários finais (3 min)',''],['21:30','Cântico 154 · "Eterno amor"','Oração: Gabriel Martins']]},
{d:'2026-12-28',leit:'EZEQUIEL 9-10',rows:[
 ['19:45','Cântico 119 · "Temos que ter fé"','Oração: Guilherme Domingos'],['19:50','Comentários iniciais (1 min)','Presidente: Guilherme Domingos'],
 ['#','Tesouros da Palavra de Deus'],
 ['19:51','1. Ajude outros a sobreviver ao Armagedom (10 min)','Miguel Campos'],['20:01','2. Joias espirituais (10 min)','Thiago Araujo'],['20:11','3. Leitura da Bíblia (4 min)','Kaio Vicente'],
 ['#','Faça seu melhor no ministério'],
 ['20:16','4. Iniciando conversas (3 min)','Fabíola S. / Isabel C.'],['20:20','5. Cultivando o interesse (4 min)','Karynee F. / Luciana L.'],['20:25','6. Explicando suas crenças (5 min)','Ana Campos / Karolayne D.'],
 ['#','Nossa vida cristã'],
 ['20:31','Cântico 60 · "A mensagem de vida"',''],['20:35','7. Salve a si mesmo e a quem escuta você (15 min)','João Pan D\' Arco'],['20:50','8. Estudo bíblico de congregação (30 min)','Dirigente: Erick Freitas'],['21:20','Comentários finais (3 min)',''],['21:30','Cântico 135 · "Seja sábio, meu filho"','Oração: Vitor Miguel']]}];

/* ---- Limpeza, grupos, hospitalidade ---- */
const LIMPEZA=[['2026-12-05','2026-12-07',1,'Vinícius / Kaio'],['2026-12-12','2026-12-14',2,'Antony / Gabriel'],['2026-12-19','2026-12-21',3,'Guilherme D. / Miguel'],['2026-12-26','2026-12-28',4,'Robert / Luis Eduardo']];
const GRUPOS=[
 {n:1,sg:'Vinícius Paixão',as:'Kaio Vicente',m:['Ana Gabriele Paixão','Leandro Paixão','Michele Paixão','Felipe Carvalho','Rosangela dos Santos','Hellen Nunes','Izabelly Diniz','Liriel Vasconselos','Ronaldo Leal','Luciana Leal','Michelle de Souza','Vitoria de Oliviera']},
 {n:2,sg:'Antony Durães',as:'Gabriel Martins',m:['João Pan D\'Arco','Jessika Pan D\'Arco','Cícera Mioti','Jamile Santos','Vladimir Santos','Julia Oliveira','Maria Vieira','Regiane Gonçalves','Camila Ferreira','Juan Salmeronn','Eliana Teixeira','Kelly Cristina','Elisangela Alves']},
 {n:3,sg:'Guilherme Domingos',as:'Miguel Campos',m:['Ana Campos','Karolaine Domingos','Erick Freitas','Tamires Freitas','Ana Carolina Pires','Larissa Lemos','Rafael Felix','Karynee Felix','Emily Noguchi','Esdras Pereira','Vitor Miguel','Izabel Magalhães','Samara Nascimento']},
 {n:4,sg:'Robert Bessa',as:'Luis Eduardo',m:['Thais Bessa','Noah Bessa','Lucas Sena','Sueli Matias','Bianca Michele','Gicicleide dos Santos','Guilherme Menezes','Fabíola Santos','Ieda Ramalho','Thiago Araujo','Isabel Cristina']}];
const ASS=[['2026-11-22','22/11/2026','Não'],['2027-02-14','14/02/2027','Sim']];
const HOSP=[['2026-12-05',4],['2026-12-12',1],['2026-12-19',2],['2026-12-26',3]];

/* ---- Vídeo / Indicadores ---- */
const VID_SAB=[['2026-12-05','Luis Eduardo','Antony Durães','Juan Salmeronn'],['2026-12-12','Guilherme Domingos','Leandro Paixão','Miguel Campos'],['2026-12-19','Felipe Carvalho','Guilherme Domingos','Robert Bessa'],['2026-12-26','Lucas Sena','Gabriel Martins','Luis Eduardo']];
const VID_SEG=[['2026-12-07','Vinícius Paixão','Rafael Felix','Vladimir Oliveira'],['2026-12-14','Antony Durães','Vinícius Paixão','Thiago Araújo'],['2026-12-21','Miguel Campos','João Pan D\' Arco','Kaio Vicente'],['2026-12-28','Vladimir Oliveira','Douglas Santos','Gabriel Martins']];

/* ---- Programa de pregação (agenda). [hora, local, dirigente] ---- */
const T='Terminal Grajaú',P='Praça T. Varginha',E='Estação Grajaú',EV='Estação Vila Natal',SR='Salão do Reino',Z='Zoom',CE='Censo Castro Alves';
const AGENDA_ANO=2026,AGENDA_MES=12;

const MAPS_LOCAIS={
 'Terminal Grajaú':'https://maps.app.goo.gl/ycSVYU4CHCRdgasv9',
 'Estação Grajaú':'https://maps.app.goo.gl/ycSVYU4CHCRdgasv9',
 'Praça T. Varginha':'https://maps.app.goo.gl/YpZYggWohEKPxzaVA',
 'Salão do Reino':'https://maps.app.goo.gl/8i6F5q47cV73cZYh8',
 'Estação Vila Natal':'https://maps.app.goo.gl/5nBAFY7DVfyX5693A',
 'Praça Grajaú':'https://maps.app.goo.gl/giDG2EfaLBDcbEvk6',
 'Praça Parelheiros':'https://maps.app.goo.gl/WCt9eQsEWrR3QYAE9'
};
const mapaLink=local=>MAPS_LOCAIS[local]?`<a class="ag-maps" href="${MAPS_LOCAIS[local]}" target="_blank" rel="noopener noreferrer" title="Abrir ${esc(local)} no Google Maps" aria-label="Abrir ${esc(local)} no Google Maps"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.25a7.25 7.25 0 0 0-7.25 7.24c0 5.1 7.25 12.26 7.25 12.26s7.25-7.16 7.25-12.26A7.25 7.25 0 0 0 12 2.25Zm0 10.1a2.86 2.86 0 1 1 0-5.72 2.86 2.86 0 0 1 0 5.72Z"/></svg></a>`:'';

const AGENDA={
 1:[['15:00',T,'Guilherme D.']],
 2:[['9:30',T,'Juan'],['19:00',E,'Miguel']],3:[['16:00',P,'Leandro'],['20:00',Z,'Antony']],4:[['9:30',SR,'Rafael']],5:[['8:50',CE,'Vinicius']],
 6:[['8:50',CE,'Antony']],8:[['15:00',T,'Guilherme D.']],9:[['9:30',T,'Vinicius'],['19:00',EV,'Felipe Carvalho']],10:[['16:00',P,'Leandro'],['20:00',Z,'Miguel']],11:[['9:30',SR,'Juan']],12:[['9:30',P,'Gabriel']],
 13:[['','Saída de grupo','']],15:[['15:00',T,'Guilherme D.']],16:[['9:30',T,'Juan'],['19:00',E,'Eduardo']],17:[['16:00',P,'Leandro'],['20:00',Z,'Gabriel']],18:[['9:30',SR,'Rafael']],19:[['9:00','Praça Grajaú','Antony']],
 20:[['9:30','Praça Parelheiros','Kaio']],22:[['15:00',T,'Guilherme D.']],23:[['9:30',T,'Vinicius'],['19:00',EV,'Miguel']],24:[['16:00',P,'Guilherme D.'],['20:00',Z,'Vitor']],25:[['9:30',SR,'Juan']],26:[['9:00',P,'Antony']],
 27:[['9:30','Praça Grajaú','Thiago']],29:[['15:00',T,'Guilherme D.']],30:[['9:30',T,'Vinicius'],['19:00',E,'Vladmir']],31:[['16:00',P,'Guilherme D.'],['20:00',Z,'Antony']]};

/* ---- Territórios ---- */
const TERR_ND=['Água Santa - RS','Barra do Rio Azul - RS','Barreiras do Piauí - PI','Benjamin Constant do Sul - RS','Bom Sucesso - PB','Canavieira - PI','Capitão Gervásio Oliveira - PI','Frei Martinho - PB','Ibiaçá - RS','João Dias - RN','Lizarda - TO','Mariano Moro - RS','Milton Brandão - PI','Pinhal de São Bento - PR','Porto Alegre do Piauí - PI','Riacho Frio - PI','Ribeira do Piauí - PI','Santa Cruz - PB','Santa Rosa do Purus - AC','São Félix das Balsas - MA','São Francisco de Assis do Piauí - PI','São João da Urtiga - RS','Socorro do Piauí - PI','Tamboril do Piauí - PI','Vila Lângaro - RS'];

/* ---- Páginas (os blocos "A definir" são os que ainda não têm dados) ---- */
const PAGES={
anuncios:{t:"Anúncios",c:"azul",img:"anuncios",abas:1,blocos:[
 {tipo:"paras",tab:"8 de dezembro",h:"Anúncio · 8 de dezembro de 2026",video:"10RhgiftXUPF-aOnqo7Opz3z51PF1dJbL",v:["**PARA A CONGREGAÇÃO**",
 "1. **Visita de membro do Corpo Governante:** Temos o prazer de informar que a filial do Brasil vai receber a visita de pastoreio de um membro do Corpo Governante. Por esse motivo, haverá uma reunião especial no sábado, 6 de março de 2027, que será transmitida para todas as congregações do país. Em breve, o corpo de anciãos informará o dia e o horário em que nossa congregação assistirá ao programa. Temos certeza de que esse evento será uma fonte de grande encorajamento e alegria para todos nós."]},
 {tipo:"paras",tab:"Dezembro 2026",h:"Anúncios e lembretes · Dezembro de 2026",video:"1Mxi0WmXTJTtH-yr_tqgowF8b1w7uIwh7",v:["**PARA AS CONGREGAÇÕES**",
 "1. **Orientações para considerar _A Palavra de Deus É a Verdade — Um Guia Para Seu Estudo da Bíblia_:** O documento _Anúncios e Lembretes_ de novembro de 2026 incluiu orientações para os dirigentes e sugestões para os publicadores sobre o estudo de _A Palavra de Deus É a Verdade — Um Guia Para Seu Estudo da Bíblia_ no Estudo Bíblico de Congregação. Para facilitar a consulta no futuro, essas informações agora estão disponíveis no documento _Como Considerar o Livro “A Palavra de Deus É a Verdade — Um Guia Para Seu Estudo da Bíblia” no Estudo Bíblico de Congregação_ (S-478). Ele pode ser encontrado no jw.org em BIBLIOTECA > Orientações, junto com as _Instruções Para a Reunião Nossa Vida e Ministério Cristão_ (S-38). Ele também está disponível no _JW Library_. Na guia “Reuniões”, ele aparece em “Outras publicações usadas nas reuniões”.",
 "2. **Renovação de Betel:** Temos o prazer de informar que há uma oportunidade para irmãos qualificados participarem do projeto de renovação de Betel, em Cesário Lange, durante o próximo ano. A principal necessidade é de irmãos batizados com experiência profissional ou semiprofissional em construção civil, especialmente nas áreas de demolição, hidráulica, elétrica, pisos e revestimentos, granito, drywall, pintura e telhado. A preferência é por irmãos que possam servir por uma ou duas semanas. Devido à grande necessidade de irmãos, nem todas as esposas poderão ser convidadas. Ao preencher a _Petição para o Serviço de Voluntário_ (A-19), você poderá indicar datas específicas, um ou mais períodos de uma ou duas semanas, ou uma disponibilidade mais longa. Por exemplo, você pode escrever assim: “Disponível por duas semanas em qualquer período entre [data] e [data]”. Os voluntários convidados receberão hospedagem e alimentação em Betel. Os convites serão feitos de acordo com as necessidades do projeto, depois de avaliarmos as informações fornecidas na A-19.",
 "3. Agradecemos sinceramente sua disposição de apoiar esse importante projeto da organização. Que Jeová abençoe seu espírito voluntário, conforme refletido nas palavras de Êxodo 35:21: “Todo aquele cujo coração o impelia e todo aquele cujo espírito o motivava trouxe a contribuição a Jeová.”"]},
 {tipo:"paras",tab:"30 de novembro",h:"Anúncio · 30 de novembro de 2026",video:"1XgEuzZEiV5padolW4CltmeX4mSfYopGv",v:["**PARA AS CONGREGAÇÕES**",
 "1. **Preparativos para a próxima atualização do _JW Library_:** Conforme anunciado no _Boletim do Corpo Governante_ (2026) — n.º 7, o _JW Library_ receberá uma grande atualização em janeiro de 2027. Essa nova versão exigirá um dos seguintes sistemas operacionais: Android 11, iOS 18.0, macOS 15.0, Windows 10 ou uma versão mais recente. Sistemas operacionais mais antigos não terão mais suporte.",
 "(1) **Backup dos dados de estudo pessoal:** Para se preparar para essa atualização, faça um backup dos seus dados de estudo pessoal, que incluem suas notas, etiquetas, playlists e marcações. Incentivamos que você faça isso regularmente, mas principalmente antes do lançamento do aplicativo atualizado. Se você usa mais de um dispositivo com notas diferentes, lembre-se de fazer um backup separado de cada dispositivo.",
 "(2) **Para usuários do macOS:** Se você usa o _JW Library_ em um Mac, exporte um pacote de atualização da versão do _JW Library_ instalada atualmente no seu computador. Para fazer isso, acesse a aba “Início” e clique em “Configurações” (o ícone de engrenagem na barra superior). No painel de “Configurações”, você encontrará instruções para exportar um pacote de atualização. Esse pacote inclui suas publicações, notas, destaques, marcadores, etiquetas, playlists e qualquer mídia baixada. Exporte o pacote e salve-o em um local seguro que ficará acessível depois que você atualizar para a nova versão do _JW Library_. Depois de atualizar o _JW Library_, importe o pacote para restaurar seu conteúdo.",
 "**[Leia o anúncio a seguir apenas se os publicadores da congregação usarem publicações em língua de sinais.]**",
 "2. **Atualizações do _JW Library_:** Temos o prazer de informar sobre os seguintes novos recursos que serão incluídos nesta atualização do _JW Library_ para os usuários que fazem uso de língua de sinais:",
 "(1) **Texto diário:** O texto diário incluirá um vídeo em língua de sinais apresentando o texto bíblico e os comentários do texto diário.",
 "(2) **Tela dividida com vídeo e texto:** Os usuários que fazem uso de língua de sinais poderão ver a versão em texto do conteúdo abaixo do vídeo em língua de sinais. Se preferirem, o texto poderá ser totalmente ocultado para que possam se concentrar apenas no vídeo.",
 "3. Podemos ver como nos preparar para essa atualização no vídeo a seguir. [Mostre a edição em língua de sinais do vídeo _Tutorial Para Atualizações do JW Library_.]"]}]},
relatorio:{t:"Relatório de Pregação",c:"verde",img:"relatorio",sub:"Relatório mensal",render:()=>relatorioRender()},
proximas:{t:"Próximas Reuniões",c:"azul",img:"hero",render:()=>{const r=reunioes();return r.length?tabsPage('proximas',r.map(n=>({top:n.ab,label:lab(n.d),ref:n.d,html:progCompleto(n)}))):bloco({tipo:'paras',h:'Próximas reuniões',v:['A programação do próximo mês ainda não foi publicada.']})}},
sabado:{t:"Reunião de Sábado",c:"azul",img:"sabado",sub:"Sábados · 16h45 às 18h30",render:()=>tabsPage('sabado',SABADO.map(w=>({top:'Sábado',label:lab(w.d),ref:w.d,html:sabBloco(w)})))},
mwb:{t:"Reunião de Segunda (MWB)",c:"azul",img:"mwb",sub:"Segundas · 19h45 às 21h30",render:()=>mwbRender()},
limpeza:{t:"Limpeza da Semana",c:"azul",img:"limpeza",render:()=>tabsPage('limpeza',LIMPEZA.map(r=>({top:'Sábado e Segunda',label:lab(r[0])+' e '+lab(r[1]),ref:r[1],html:bloco({tipo:'tabela',h:'Programação de limpeza',cols:['Dia','Grupo','Responsáveis'],v:[[dcurta(r[0]),String(r[2]),r[3]],[dcurta(r[1]),String(r[2]),r[3]]]})})))},
video:{t:"Vídeo / Indicadores",c:"azul",img:"video",render:()=>tabsPage('video',VID_SAB.map((a,i)=>{const b=VID_SEG[i];const L=r=>bloco({tipo:'lista',h:dcurta(r[0]),v:[['Operador de vídeo',r[1]],['Indicador da entrada',r[2]],['Indicador do auditório',r[3]]]});return{top:'Sábado e Segunda',label:lab(a[0])+' e '+lab(b[0]),ref:b[0],html:'<div class="duo igual"><div>'+L(a)+'</div><div>'+L(b)+'</div></div>'}}))},
programa:{t:"Programa de Pregação",c:"verde",img:"programa",render:()=>agendaRender()},
grupos:{t:"Grupos de Pregação",c:"verde",img:"grupos",render:()=>tabsPage('grupos',GRUPOS.map(g=>({top:'Grupo',label:String(g.n),html:`<div class="bloco"><h3>Grupo ${g.n}</h3><div class="linha"><span>Superintendente</span><b>${esc(g.sg)}</b></div><div class="linha"><span>Assistente</span><b>${esc(g.as)}</b></div><div class="txt"><p class="sub" style="margin-bottom:6px">Publicadores (${g.m.length})</p><ul class="pub">${g.m.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`})))},
hospitalidade:{t:"Arranjo de Hospitalidade",c:"roxo",img:"hospitalidade",render:()=>tabsPage('hospitalidade',HOSP.map(r=>({top:'Sábado',label:lab(r[0]),ref:r[0],html:bloco({tipo:'lista',h:dlong(r[0])+' · sábado',v:[['Grupo responsável',{g:r[1]}]]})})))},
contas:{t:"Contas da Congregação",c:"roxo",img:"contas",blocos:[
 {tipo:"lista",h:"Relatório mensal · julho de 2026",v:[["Total recebido","R$ 807,00"],["Despesas do mês","R$ 260,00"],["Saldo no final do mês","R$ 2.531,94"]]},
 {tipo:"paras",h:"Donativos para as Testemunhas de Jeová",v:["**Transferências para a obra mundial por PIX**","Você pode fazer um donativo único quantas vezes quiser ou um donativo mensal usando o PIX. Uma vantagem de programar donativos mensais é que você não precisa acessar sua conta bancária todo mês para fazer um donativo."]},
 {tipo:"lista",h:"Dados para envio do seu donativo",v:[["Chave PIX (CNPJ)","33.755.687/0001-24"],["Beneficiário","Associação Torre de Vigia de Bíblias e Tratados"],["Telefone","(15) 3322-8727"],["E-mail","donativo.br@jw.org"]]}]},
territorios:{t:"Territórios Não Designados",c:"verde",img:"territorios",render:()=>terrRender()},
congresso:{t:"Congresso 2027",c:"laranja",img:"congresso",blocos:[
 {tipo:"lista",h:"Designação de congresso",video:"1gtTYU-nOBwgoFmyzb3kipsnBwbhU_miM",v:[["Tema","“Jesus — O Caminho”"],["Congresso","Mairiporã SP (LSB) 001 (A)"],["Data","27 a 29 de agosto de 2027"],["Local","Salão de Assembleias - Mairiporã, SP (A)"],["Endereço","Estrada do Santo Antonio, 400 · Rodovia Fernão Dias, Km. 59 (sentido Minas-SP) · Canjica (Terra Preta) · Mairiporã, SP"],["CEP","07659-790-000"]]},
 {tipo:"paras",h:"Orientações da carta de designação (31 de agosto de 2026)",v:["Informem a data de seu congresso a seus professores ou a seu patrão com bastante antecedência, para que vocês e sua família consigam assistir de forma presencial _aos três dias_. Para evitar superlotação em outros locais, assistam ao congresso designado para a sua congregação, se possível. Mais à frente, uma _Lista de Hospedagem_ para seu congresso ficará disponível. Não façam nenhuma reserva de hotel até receberem mais instruções. O secretário de cada congregação vai supervisionar os assuntos relacionados ao congresso.",
 "Os publicadores de grupos ou pré-grupos são incentivados a assistir ao congresso no idioma do grupo ou pré-grupo, se possível, mesmo que a data caia no mesmo fim de semana do congresso da congregação responsável. Se a data cair num fim de semana diferente, alguns publicadores talvez queiram assistir aos dois congressos, mas eles não devem se sentir na obrigação de fazer isso.",
 "Nossos congressos anuais nos dão uma excelente oportunidade de ser ensinados por Jeová e ter a ótima companhia dos nossos irmãos. (Deut. 16:15) Jeová com certeza vai abençoar todo o seu esforço para estar presente!"]}]},
assembleias:{t:"Assembleias 2026–2027",c:"laranja",img:"assembleias",render:()=>bloco({tipo:'paras',h:'Aviso sobre as próximas assembleias de circuito',v:['Sua congregação foi designada para assistir às assembleias de circuito alistadas abaixo.']})+tabsPage('assembleias',ASS.map(a=>({top:'Assembleia',label:a[1],ref:a[0],html:bloco({tipo:'lista',h:'Assembleia de circuito · '+a[1],v:[['Data',a[1]],['Local','Salão de Assembleias de Mairiporã, SP (A)'],['Com representante de Betel',a[2]]]})})))},
visita:{t:"Semana da Visita do Superintendente",c:"laranja",img:"visita",blocos:[{tipo:"tabela",h:"Programação da semana",cols:["Dia","Atividade","Horário"],v:[["Segunda",AD,AD],["Terça",AD,AD],["Quarta",AD,AD],["Quinta",AD,AD],["Sábado",AD,AD],["Domingo",AD,AD]]}]},
tpl:{t:"TPL (Testemunho Público Local)",c:"verde",img:"tpl",sub:"Escala de janeiro de 2027",semMes:1,render:()=>tplRender()}
};
/* ---- TPL: escala de janeiro de 2027 (local: Estação Vila Natal) ---- */
const TPL_LOCAL='Estação Vila Natal';
const TPL_DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const TPL_ESCALA=[{"ini":"2026-12-27","fim":"2027-01-02","dias":[["2027-01-01",[["09h – 11h","Sueli e Cristina"],["13h – 15h","Michele e Izabelly"],["17h – 19h","Rafael e Karynee"]]],["2027-01-02",[["07h – 09h","Kaio e Thiago"]]]]},{"ini":"2027-01-03","fim":"2027-01-09","dias":[["2027-01-03",[["07h – 09h","Anthony e Gabriel"],["11h – 13h","Miguel e Gabriel"]]],["2027-01-05",[["07h – 09h","Ana Campos e Izabelly"],["19h – 21h","Anthony, Miguel e Gabriel"]]],["2027-01-06",[["07h – 09h","Larissa e Sueli"]]],["2027-01-07",[["09h – 11h","Hellen e Liriel"],["11h – 13h","Izabel Magalhães e Izabelly"]]],["2027-01-08",[["09h – 11h","Sueli e Cristina"],["13h – 15h","Michele e Izabelly"],["17h – 19h","Rafael e Karynee"]]],["2027-01-09",[["07h – 09h","Gabriel e Vitor"]]]]},{"ini":"2027-01-10","fim":"2027-01-16","dias":[["2027-01-10",[["07h – 09h","Karol e Ana Campos"]]],["2027-01-12",[["07h – 09h","Ana Campos e Izabelly"],["19h – 21h","Anthony, Miguel e Gabriel"]]],["2027-01-13",[["07h – 09h","Larissa e Sueli"]]],["2027-01-14",[["07h – 09h","Izabel Magalhães e Ana Campos"],["09h – 11h","Hellen e Liriel"]]],["2027-01-15",[["09h – 11h","Sueli e Cristina"],["13h – 15h","Michele e Izabelly"],["17h – 19h","Rafael e Karynee"]]],["2027-01-16",[["07h – 09h","Gabriel e Vitor"]]]]},{"ini":"2027-01-17","fim":"2027-01-23","dias":[["2027-01-19",[["07h – 09h","Ana Campos e Izabelly"],["19h – 21h","Julia e Emily"]]],["2027-01-20",[["07h – 09h","Larissa e Sueli"]]],["2027-01-21",[["07h – 09h","Izabel Magalhães e Ana Campos"],["09h – 11h","Hellen e Liriel"]]],["2027-01-22",[["09h – 11h","Sueli e Cristina"],["13h – 15h","Michele e Izabelly"],["17h – 19h","Rafael e Karynee"]]],["2027-01-23",[["07h – 09h","Thiago e Anthony"]]]]},{"ini":"2027-01-24","fim":"2027-01-30","dias":[["2027-01-24",[["07h – 09h","Vitor e Kaio"]]],["2027-01-26",[["07h – 09h","Ana Campos e Izabelly"],["19h – 21h","Julia e Emily"]]],["2027-01-27",[["07h – 09h","Larissa e Sueli"]]],["2027-01-28",[["07h – 09h","Izabel Magalhães e Ana Campos"],["09h – 11h","Hellen e Liriel"]]]]}];
function tplRender(){
 const dm=iso=>{const [y,m,d]=iso.split('-');return (+d)+' de '+MESES[+m-1]};
 const curto=iso=>{const [y,m,d]=iso.split('-');return (+d)+' '+MESES[+m-1].slice(0,3)};
 window.__jaMarcou=0;
 const local=`<div class="bloco"><h3>Local</h3><p class="txt"><b>${esc(TPL_LOCAL)}</b>${mapaLink(TPL_LOCAL)}</p></div>`;
 const itens=TPL_ESCALA.map((w,i)=>({top:'Semana '+(i+1),label:curto(w.ini)+' – '+curto(w.fim),ref:w.fim,
  html:w.dias.map(([iso,sl])=>{const [y,m,d]=iso.split('-');return bloco({tipo:'lista',h:TPL_DIAS[new Date(+y,+m-1,+d).getDay()]+' · '+dm(iso),dest:iso,v:sl})}).join('')}));
 return local+tplCarrinho()+tabsPage('tpl',itens);
}
/* ---- Carrinho: formulário de disponibilidade (Google Forms "Disponibilidade carrinho") ---- */
const CARRINHO={
 url:'https://docs.google.com/forms/d/e/1FAIpQLSf1BOmyxDO4rX6vXDulJ6s-YrpgViYgrf7ygdiUnaV_mqScyA/formResponse',
 campos:{nome:'entry.401020772',dias:'entry.1523856729',horario:'entry.1769556246'},
 responsavel:'Gabriel Martins'
};
const CARRINHO_DIAS=['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado','Domingo'];
const OK_CHECK='<svg class="ok-check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M15 27l8 8 14-16"/></svg>';
function tplCarrinho(){
 return `<button type="button" class="enviar car-btn" id="carbtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.5h2.7l2.3 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 1.9-1.4L20.5 8H6.2"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><span>Quero participar do carrinho</span></button>`;
}
function carForm(){
 const dias=CARRINHO_DIAS.map(d=>`<label class="op"><input type="checkbox" name="cdia" value="${d}"><span>${d}</span></label>`).join('');
 return `<form id="carform" class="form" novalidate>
 <div class="campo"><label for="cnome">Nome completo</label><input id="cnome" name="nome" type="text" autocomplete="name" placeholder="Digite seu nome completo"></div>
 <fieldset class="campo"><legend>Dia da semana que gostaria de participar?</legend><div class="opcoes">${dias}</div></fieldset>
 <div class="campo"><label for="chorario">Horário disponível em cada dia que escolheu.</label><textarea id="chorario" name="horario" rows="3" maxlength="500" placeholder="Exemplo: Segunda-feira das 09h às 11h"></textarea></div>
 <p class="erro" id="cerro" role="alert" hidden></p>
 <button class="enviar" type="submit">Enviar disponibilidade</button></form>`;
}
function abrirCarrinho(){abrirSheet('Disponibilidade para o carrinho',carForm(),{hash:'tpl/carrinho'});tplInit()}
function tplInit(){
 const btn=$('carbtn');if(btn)btn.onclick=abrirCarrinho;
 const f=$('carform');if(!f)return;
 try{const n=localStorage.getItem('rel_nome');if(n)$('cnome').value=n}catch(e){}
 const erro=t=>{const e=$('cerro');e.textContent=t;e.hidden=!t};
 f.onsubmit=async ev=>{
  ev.preventDefault();
  const nome=$('cnome').value.trim().replace(/\s+/g,' '),dias=[...f.querySelectorAll('input[name=cdia]:checked')].map(i=>i.value),horario=$('chorario').value.trim();
  if(nome.split(' ').length<2){erro('Digite seu nome completo (nome e sobrenome).');$('cnome').focus();return}
  if(!dias.length){erro('Escolha pelo menos um dia da semana.');return}
  if(!horario){erro('Informe o horário disponível em cada dia que escolheu.');$('chorario').focus();return}
  erro('');
  const bt=f.querySelector('.enviar');bt.disabled=true;bt.textContent='Enviando…';
  const c=CARRINHO.campos,fd=new URLSearchParams();
  fd.append(c.nome,nome);dias.forEach(d=>fd.append(c.dias,d));fd.append(c.horario,horario);
  try{
   await fetch(CARRINHO.url,{method:'POST',mode:'no-cors',body:fd});
   $('sheet-t').textContent='Disponibilidade enviada!';
   $('sheet-c').innerHTML=`${OK_CHECK}<p>Sua solicitação será encaminhada ao responsável pelos carrinhos, <b>${esc(CARRINHO.responsavel)}</b>, que em breve dará um retorno.</p><pre class="resumo">${esc('Nome: '+nome+'\nDias: '+dias.join(', ')+'\nHorários: '+horario)}</pre><div class="acoes"><button type="button" class="enviar" id="carok">Fechar</button></div>`;
   $('carok').onclick=fecharSheet;
  }catch(e){bt.disabled=false;bt.textContent='Enviar disponibilidade';erro('Não foi possível enviar agora. Verifique a internet e tente de novo.')}
 };
}

/* ---- Bottom sheet (painel que sobe da parte de baixo; arraste para baixo, toque fora ou Esc para fechar) ---- */
let SHEET_FOCO=null,SHEET_HASH=false;
function sheetEl(){
 let s=$('sheet');if(s)return s;
 s=document.createElement('div');s.id='sheet';s.className='sheet';s.hidden=true;
 s.innerHTML='<div class="sheet-ov"></div><div class="sheet-p" role="dialog" aria-modal="true" aria-labelledby="sheet-t" tabindex="-1"><div class="sheet-grab"><span></span></div><h2 id="sheet-t"></h2><div class="sheet-c" id="sheet-c"></div></div>';
 document.body.appendChild(s);
 s.querySelector('.sheet-ov').onclick=fecharSheet;
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!s.hidden)fecharSheet()});
 const p=s.querySelector('.sheet-p'),c=s.querySelector('.sheet-c');let y0=0,dy=0,on=false,t0=0;
 p.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;const a=e.target;on=!!(a.closest('.sheet-grab,h2')||c.scrollTop<=0)&&!a.closest('input,textarea,select');y0=e.touches[0].clientY;dy=0;t0=Date.now()},{passive:true});
 p.addEventListener('touchmove',e=>{if(!on)return;const d=e.touches[0].clientY-y0;
  if(d<=0){if(c.scrollHeight<=c.clientHeight+1){dy=Math.max(-26,d*.25);if(e.cancelable)e.preventDefault();p.classList.add('arrastando');p.style.transform='translateY('+dy+'px)'}else if(dy>0){dy=0;p.style.transform=''}return}
  if(!e.target.closest('.sheet-grab,h2')&&c.scrollTop>0){on=false;return}
  dy=d;if(e.cancelable)e.preventDefault();p.classList.add('arrastando');p.style.transform='translateY('+dy+'px)'},{passive:false});
 const fim=()=>{if(!on&&!dy)return;on=false;p.classList.remove('arrastando');const v=dy/Math.max(1,Date.now()-t0);if(dy>100||(dy>30&&v>.6))fecharSheet();else{p.classList.add('mola');p.style.transform='';setTimeout(()=>p.classList.remove('mola'),520)}dy=0};
 p.addEventListener('touchend',fim,{passive:true});p.addEventListener('touchcancel',fim,{passive:true});
 return s;
}
function abrirSheet(titulo,html,o){
 o=o||{};const s=sheetEl(),p=s.querySelector('.sheet-p');s.className='sheet'+(o.classe?' '+o.classe:'');
 SHEET_FOCO=document.activeElement;SHEET_HASH=!!o.hash;
 $('sheet-t').textContent=titulo;$('sheet-c').innerHTML=html;$('sheet-c').scrollTop=0;
 p.style.transform='';s.hidden=false;document.documentElement.classList.add('sheet-aberto');
 {const r=p.getBoundingClientRect(),px=window.__px==null?innerWidth/2:window.__px;p.style.setProperty('--ox',Math.max(0,Math.min(r.width,px-r.left))+'px');p.style.setProperty('--ax',Math.max(-70,Math.min(70,(px-innerWidth/2)*.35))+'px')}
 requestAnimationFrame(()=>requestAnimationFrame(()=>{s.classList.add('aberto');p.focus({preventScroll:true})}));
 if(o.hash)history.replaceState(null,'','#'+o.hash);
}
function fecharSheet(){
 const s=$('sheet');if(!s||s.hidden)return;
 const p=s.querySelector('.sheet-p');s.classList.remove('aberto');p.classList.remove('arrastando');p.style.transform='';
 document.documentElement.classList.remove('sheet-aberto');
 if(SHEET_HASH){const k=location.hash.slice(1).split('/')[0],sl=TABSLUG[k];history.replaceState(null,'','#'+k+(sl&&SEL[k]!==undefined?'/'+sl[SEL[k]]:''));SHEET_HASH=false}
 setTimeout(()=>{if(!s.classList.contains('aberto'))s.hidden=true},320);
 try{if(SHEET_FOCO&&SHEET_FOCO.focus)SHEET_FOCO.focus({preventScroll:true})}catch(e){}
}

/* ---- Compartilhar a página atual (deep link) ---- */
function compartilhar(){
 const k=location.hash.slice(1).split('/')[0],p=PAGES[k];
 const url=location.href;const titulo=(p?p.t:'Quadro de Anúncios')+' · LS Palmares';
 abrirSheet('Compartilhar',`<p class="sh-t"><b>${esc(titulo)}</b></p><p class="sh-url">${esc(url)}</p><div class="acoes"><button type="button" class="enviar" id="shcop">Copiar link</button><a class="sec" id="shzap" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(titulo+'\n'+url)}">WhatsApp</a>${navigator.share?'<button type="button" class="sec" id="shnat">Mais opções…</button>':''}</div>`,{classe:'compacto'});
 $('shcop').onclick=async()=>{try{await navigator.clipboard.writeText(url)}catch(e){const t=document.createElement('textarea');t.value=url;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(_){}t.remove()}const b=$('shcop');b.textContent='Link copiado ✓';b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};
 const n=$('shnat');if(n)n.onclick=()=>navigator.share({title:titulo,url}).catch(()=>{});
}
const SECOES=[["Reuniões","azul",["anuncios","sabado","mwb","limpeza","video"]],["Pregação","verde",["programa","grupos","relatorio","territorios","tpl"]],["Eventos","laranja",["congresso","assembleias","visita"]],["Congregação","roxo",["hospitalidade","contas"]]];
/* ============ FIM DOS DADOS ============ */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mes=(()=>{const m=new Date().toLocaleDateString('pt-BR',{month:'long',year:'numeric'}).replace(' de ',' ');return m[0].toUpperCase()+m.slice(1)})();
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();

const SEL={};let agSel=null;
const TABSLUG={};let DEEP={k:'',aba:null};
const slugify=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const horaCls=h=>{const n=parseInt(h);return !h?'t':n<12?'m':n<18?'t':'nn'};
const lab=iso=>{const d=dt(iso);return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')};
function tabsPage(k,items){
 const sl=items.map((x,j)=>slugify(x.label)||String(j+1)).map((v,j,a)=>a.indexOf(v)===j?v:v+'-'+(j+1));TABSLUG[k]=sl;
 if(DEEP.k===k&&DEEP.aba){const j=sl.indexOf(DEEP.aba);if(j>=0){SEL[k]=j;DEEP.aba=null}}
 if(SEL[k]===undefined){const hj=hojeISO();let i=items[0].ref===undefined?0:items.findIndex(x=>x.ref>=hj);if(i<0)i=items.length-1;SEL[k]=i}
 const i=SEL[k];
 return `<div class="tabsw"><div class="tabs" role="tablist">${items.map((x,j)=>`<button data-i="${j}" aria-pressed="${j===i}">${x.top?`<span class="t1">${esc(x.top)}</span>`:''}<span class="t2">${esc(x.label)}</span></button>`).join('')}</div></div>`+items[i].html;
}
const sabBloco=w=>bloco({tipo:'lista',h:dlong(w.d)+' · sábado',v:[['Presidente',w.pres],['Tema nº '+w.n,w.tema],['Orador',w.orador],['Congregação',w.cong],['Oração final',w.oracao]]});
function mwbBloco(w){
 let o=`<div class="bloco"><h3>${esc(dlong(w.d))}<span class="tag">${esc(w.leit)}</span></h3>`;
 for(const r of w.rows){
  if(r[0]==='#')o+=`<div class="linha sec">${esc(r[1])}</div>`;
  else o+=`<div class="prog"><i>${r[0]}</i><b>${esc(r[1])}</b>${r[2]?`<span>${esc(r[2])}</span>`:''}</div>`}
 return o+'</div>';
}
function mwbRender(){return tabsPage('mwb',MWB.map(w=>({top:'Segunda',label:lab(w.d),ref:w.d,html:mwbBloco(w)})))}
const corW=(c,h)=>h?`<div style="--c:${c}">${h}</div>`:'';
const limpBloco=d=>{const r=LIMPEZA.find(x=>x[0]===d||x[1]===d);return r?bloco({tipo:'lista',h:'Limpeza do salão',v:[['Grupo responsável',{g:r[2]}],['Responsáveis',r[3]]]}):''};
const vidBloco=d=>{const r=[...VID_SAB,...VID_SEG].find(x=>x[0]===d);return r?bloco({tipo:'lista',h:'Vídeo e indicadores',v:[['Operador de vídeo',r[1]],['Indicador da entrada',r[2]],['Indicador do auditório',r[3]]]}):''};
const hospBloco=d=>{const r=HOSP.find(x=>x[0]===d);return r?bloco({tipo:'lista',h:'Hospitalidade',v:[['Grupo responsável',{g:r[1]}]]}):''};
const pregBloco=d=>{const x=dt(d);if(x.getFullYear()!==AGENDA_ANO||x.getMonth()!==AGENDA_MES-1)return '';const ev=AGENDA[x.getDate()];return ev?bloco({tipo:'lista',h:'Pregação neste dia',v:ev.map(e=>[(e[0]?e[0]+' · ':'')+e[1],e[2]||'—'])}):''};

const RELATORIO_PRAZO=20; /* envio liberado do dia 1 ao dia 20 de cada mês */
function relatorioMes(){const h=new Date();return MESES[h.getMonth()]+' de '+h.getFullYear()}
function relatorioRender(){
 const mes=relatorioMes();
 if(new Date().getDate()>RELATORIO_PRAZO){const ult=new Date(new Date().getFullYear(),new Date().getMonth()+1,1);return `<div class="bloco aviso-prazo"><h3>Prazo encerrado</h3><div class="txt"><p><b>O prazo para enviar o relatório de ${esc(mes)} já expirou.</b></p><p>O envio será liberado novamente em <b>1º de ${esc(MESES[ult.getMonth()])}</b>.</p><p class="nota">Se você ainda não entregou o relatório deste mês, fale diretamente com o secretário.</p></div></div>`}
 const op=(n,v,t)=>`<label class="op"><input type="radio" name="${n}" value="${v}"><span>${t}</span></label>`;
 const num=(id,t)=>`<div class="campo"><label for="${id}">${t}</label><div class="num"><button type="button" data-st="${id}" data-d="-1" aria-label="Diminuir">−</button><input id="${id}" name="${id}" type="number" inputmode="numeric" min="0" max="999" step="1" value="0"><button type="button" data-st="${id}" data-d="1" aria-label="Aumentar">+</button></div></div>`;
 return `<form id="rel" class="form" novalidate><div class="bloco"><h3>Relatório de ${esc(mes)}</h3><div class="txt">
 <div class="campo"><label for="rnome">Nome completo</label><input id="rnome" name="nome" type="text" autocomplete="name" placeholder="Digite seu nome completo"></div>
 <fieldset class="campo"><legend>Categoria</legend><div class="opcoes">${op('cat','Publicador','Publicador')}${op('cat','Pioneiro auxiliar','Pioneiro auxiliar')}${op('cat','Pioneiro regular','Pioneiro regular')}</div></fieldset>
 <fieldset class="campo"><legend>Você participou do ministério em ${esc(mes)}?</legend><div class="opcoes duas">${op('part','Sim','Sim')}${op('part','Não','Não')}</div></fieldset>
 <div id="rsim" hidden>${num('rhoras','Horas realizadas')}${num('rsurdos','Estudos bíblicos com surdos')}${num('rouvintes','Estudos bíblicos com ouvintes')}</div>
 <fieldset class="campo"><legend>Você participou de alguma outra atividade?</legend><div class="opcoes">${op('ativ','LCD','LCD')}${op('ativ','BRV','BRV')}${op('ativ','Não participei','Não participei')}</div></fieldset>
 <div id="rabono" hidden>${num('rabonoh','Horas de abono')}</div>
 <div class="campo"><label for="rcoment">Comentários e observações <span class="opc">(se tiver)</span></label><textarea id="rcoment" name="coment" rows="3" maxlength="500" placeholder="Escreva aqui, se quiser"></textarea></div>
 <p class="erro" id="rerro" role="alert" hidden></p>
 <button class="enviar" type="submit">Enviar relatório</button></div></div></form><div id="rok"></div>`;
}
function relatorioInit(){
 const f=$('rel');if(!f)return;
 const g=n=>(f.querySelector(`input[name="${n}"]:checked`)||{}).value||'';
 try{const n=localStorage.getItem('rel_nome'),c=localStorage.getItem('rel_cat');if(n)$('rnome').value=n;if(c){const i=f.querySelector(`input[name=cat][value="${c}"]`);if(i)i.checked=true}}catch(e){}
 f.querySelectorAll('input[name=part]').forEach(i=>i.onchange=()=>{$('rsim').hidden=g('part')!=='Sim'});
 f.querySelectorAll('input[name=ativ]').forEach(i=>i.onchange=()=>{const a=g('ativ');$('rabono').hidden=!(a==='LCD'||a==='BRV')});
 f.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const i=$(b.dataset.st);i.value=Math.max(0,(+i.value||0)+ +b.dataset.d)});
 const erro=t=>{const e=$('rerro');e.textContent=t;e.hidden=!t};
 f.onsubmit=async ev=>{
  ev.preventDefault();
  const nome=$('rnome').value.trim().replace(/\s+/g,' '),cat=g('cat'),part=g('part'),ativ=g('ativ');
  const n=id=>Math.max(0,Math.floor(+$(id).value||0));
  const horas=part==='Sim'?n('rhoras'):0,surdos=part==='Sim'?n('rsurdos'):0,ouvintes=part==='Sim'?n('rouvintes'):0;
  const comAbono=ativ==='LCD'||ativ==='BRV',abono=comAbono?n('rabonoh'):0,coment=$('rcoment').value.trim();
  if(nome.split(' ').length<2){erro('Digite seu nome completo (nome e sobrenome).');$('rnome').focus();return}
  if(!cat){erro('Escolha sua categoria.');return}
  if(!part){erro('Responda se participou do ministério neste mês.');return}
  if(!ativ){erro('Responda se participou de alguma outra atividade.');return}
  if(part==='Sim'&&cat!=='Publicador'&&horas<1){erro('Pioneiros precisam informar as horas realizadas.');$('rhoras').focus();return}
  erro('');
  try{localStorage.setItem('rel_nome',nome);localStorage.setItem('rel_cat',cat)}catch(e){}
  const mes=relatorioMes();
  const linhas=['RELATÓRIO DE PREGAÇÃO — '+mes,'Nome: '+nome,'Categoria: '+cat,'Participou do ministério: '+part];
  if(part==='Sim')linhas.push('Horas: '+horas,'Estudos bíblicos com surdos: '+surdos,'Estudos bíblicos com ouvintes: '+ouvintes);
  linhas.push('Outra atividade: '+ativ);
  if(comAbono)linhas.push('Horas de abono: '+abono);
  if(coment)linhas.push('Comentários: '+coment);
  const texto=linhas.join('\n');
  const pronto=(titulo,msg,zap,agradecer)=>{
   f.hidden=true;
   $('rok').innerHTML=`<div class="bloco"><h3>${esc(titulo)}</h3><div class="txt">${agradecer?OK_CHECK:''}<p>${esc(msg)}</p><pre class="resumo">${esc(texto)}</pre>${agradecer?'<p class="agradece">Muito obrigado pelo seu trabalho em se empenhar pelas atividades espirituais. Que Jeová abençoe seus esforços em servi-lo lealmente!</p>':''}<div class="acoes">${zap?`<a class="enviar" id="rzap" href="https://wa.me/${RELATORIO.whatsapp}?text=${encodeURIComponent(texto)}" target="_blank" rel="noopener">Abrir o WhatsApp e enviar</a>`:''}<button type="button" class="sec" id="rcopia">Copiar relatório</button><button type="button" class="sec" id="rnovo">Preencher outro</button></div></div></div>`;
   $('rcopia').onclick=async()=>{try{await navigator.clipboard.writeText(texto);$('rcopia').textContent='Copiado ✓'}catch(e){const r=document.createRange();r.selectNodeContents(document.querySelector('.resumo'));const sl=getSelection();sl.removeAllRanges();sl.addRange(r);$('rcopia').textContent='Texto selecionado: copie manualmente'}};
   $('rnovo').onclick=()=>{$('rok').innerHTML='';f.hidden=false;const eb=f.querySelector('.enviar');eb.disabled=false;eb.textContent='Enviar relatório';f.reset();$('rsim').hidden=true;$('rabono').hidden=true;try{$('rnome').value=localStorage.getItem('rel_nome')||''}catch(e){}};
   scrollTo(0,0);
  };
  if(RELATORIO.google&&RELATORIO.google.url){
   const bt=f.querySelector('.enviar');bt.disabled=true;bt.textContent='Enviando…';
   const c=RELATORIO.google.campos,fd=new URLSearchParams();
   fd.append(c.nome,nome);
   fd.append(c.categoria,{'Publicador':'Publicador','Pioneiro auxiliar':'Pioneiro Auxiliar','Pioneiro regular':'Pioneiro Regular'}[cat]||cat);
   fd.append(c.participou,part);fd.append(c.horas,String(horas));fd.append(c.surdos,String(surdos));fd.append(c.ouvintes,String(ouvintes));
   if(c.atividade)fd.append(c.atividade,ativ);
   if(c.abono&&comAbono)fd.append(c.abono,String(abono));
   if(c.comentarios&&coment)fd.append(c.comentarios,coment);
   try{
    await fetch(RELATORIO.google.url,{method:'POST',mode:'no-cors',body:fd});
    pronto('Relatório enviado!','Recebemos o seu relatório. Obrigado! Confira o resumo abaixo.',false,true);
   }catch(e){
    bt.disabled=false;bt.textContent='Enviar relatório';
    pronto('Não foi possível enviar direto','O envio automático não funcionou agora. Use o botão abaixo para mandar o relatório pelo WhatsApp.',true);
   }
  }else if(RELATORIO.endpoint){
   const bt=f.querySelector('.enviar');bt.disabled=true;bt.textContent='Enviando…';
   try{
    const r=await fetch(RELATORIO.endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({nome,categoria:cat,mes,participou:part,horas,estudos_surdos:surdos,estudos_ouvintes:ouvintes,atividade:ativ,horas_abono:abono,comentarios:coment,mensagem:texto,_subject:'Relatório de pregação - '+nome})});
    if(!r.ok)throw new Error(r.status);
    pronto('Relatório enviado!','Recebemos o seu relatório. Obrigado! Confira o resumo abaixo.',false,true);
   }catch(e){bt.disabled=false;bt.textContent='Enviar relatório';erro('Não foi possível enviar agora. Verifique a internet e tente de novo.')}
  }else{
   pronto('Relatório pronto!','Falta só enviar: toque no botão abaixo para abrir o WhatsApp com o relatório já escrito e depois toque em enviar lá.',true);
  }
 };
}
function terrRender(){
 return `<div class="bloco"><h3>Territórios não designados</h3><p class="txt">Na lista abaixo há territórios sem congregação responsável. Para ajudar temporariamente na pregação nessas cidades, peça aos anciãos a <b>Petição para Territórios Não Designados e Pouco Trabalhados</b>. Depois de receber sua petição, Betel enviará mais informações.</p><ul class="cidades">${TERR_ND.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>
 <div class="bloco"><h3>Territórios pouco trabalhados</h3><p class="txt">Há centenas de congregações em diferentes regiões do Brasil que pediram ajuda de Betel para receber grupos de publicadores para ajudá-los a cobrir seu território. Para saber a lista atualizada desses territórios, acesse o código QR abaixo ou o link. Para ajudar temporariamente, peça aos anciãos a Petição para Territórios Não Designados e Pouco Trabalhados.</p><img class="qr" src="${IMG.qr}" alt="Código QR da lista de territórios pouco trabalhados"><p style="text-align:center"><a class="lnk" href="https://territoriospoucotrabalhados.github.io/TPT/" target="_blank" rel="noopener">Abrir lista atualizada →</a></p></div>
 <div class="bloco"><h3>Observação</h3><p class="txt">Caso tenha dúvidas sobre se mudar para servir onde há mais necessidade, veja o livro <i>Organizados</i>, capítulo 10, parágrafo 9.</p></div>`;
}
function agendaRender(){
 const first=new Date(AGENDA_ANO,AGENDA_MES-1,1).getDay(),nd=new Date(AGENDA_ANO,AGENDA_MES,0).getDate();
 const h=new Date(),isMes=h.getFullYear()===AGENDA_ANO&&h.getMonth()===AGENDA_MES-1;
 if(agSel===null)agSel=isMes?h.getDate():(Object.keys(AGENDA)[0]|0);
 let g='';for(let i=0;i<first;i++)g+='<div class="ag-cell v"></div>';
 for(let d=1;d<=nd;d++){const ev=AGENDA[d]||[];
  g+=`<button class="ag-cell${isMes&&h.getDate()===d?' hj':''}" data-d="${d}" aria-pressed="${d===agSel}" aria-label="Dia ${d}, ${ev.length} saídas"><span class="n">${d}</span><span class="dots">${ev.map(e=>`<u class="${horaCls(e[0])}"></u>`).join('')}</span><span class="chips">${ev.map(e=>`<span class="${horaCls(e[0])}">${esc((e[0]?e[0]+' ':'')+e[1])}${e[2]?'<br><b>'+esc(e[2])+'</b>':''}</span>`).join('')}</span></button>`}
 return `<div class="bloco" style="background:none;border:0;overflow:visible;margin-top:0"><div class="ag-head">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(x=>`<div>${x}</div>`).join('')}</div><div class="ag-grid" id="aggrid">${g}</div>
 <div class="leg"><span><u class="m"></u>Manhã</span><span><u class="t"></u>Tarde</span><span><u class="nn"></u>Noite</span></div></div><div id="agdet"></div>`;
}
function agDetalhe(){
 const d=agSel,ev=AGENDA[d]||[],wd=DIAS[new Date(AGENDA_ANO,AGENDA_MES-1,d).getDay()];
 $('agdet').innerHTML=`<div class="bloco"><h3>${d} de ${MESES[AGENDA_MES-1]} · ${wd}</h3>`+(ev.length?ev.map(e=>`<div class="ev"><u class="${horaCls(e[0])}"></u><div><b>${esc((e[0]?e[0]+' · ':'')+e[1])}${mapaLink(e[1])}</b>${e[2]?`<span>Dirigente: ${esc(e[2])}</span>`:''}</div></div>`).join(''):'<p class="txt vazio">Sem saída programada neste dia.</p>')+'</div>';
}
const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,(m,a)=>'<b>'+a+'</b>').replace(/_(.+?)_/g,'<i>$1</i>');
function bloco(b){
 const v=typeof b.v==='function'?b.v():b.v;const ehoje=b.dest&&b.dest>=hojeISO()&&!window.__jaMarcou&&(window.__jaMarcou=1);let o=`<div class="bloco${ehoje?' hoje':''}"><h3>${esc(b.h)}${ehoje?'<span class="tag">próxima</span>':''}</h3>`;
 if(b.video)o+=`<div class="vid"><a class="capa" href="https://drive.google.com/file/d/${b.video}/view" target="_blank" rel="noopener" aria-label="Assistir ao vídeo em língua de sinais"><img src="https://drive.google.com/thumbnail?id=${b.video}&sz=w640" alt="" onerror="this.remove()"><span class="play">▶</span><em>Assistir ao vídeo em língua de sinais</em></a></div>`;
 if(b.tipo==='lista')o+=v.map(([a,x])=>`<div class="linha"><span>${esc(a)}</span><b>${x&&x.g?`<a class="glink" href="#grupos" data-g="${x.g}">Ver Grupo ${esc(x.g)} ›</a>`:esc(x)}</b></div>`).join('');
 else if(b.tipo==='tabela')o+=`<div class="rol"><table><thead><tr>${b.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${v.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${esc(b.cols[i])}" class="${c===AD?'vazio':''}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 else if(b.tipo==='paras')o+='<div class="txt">'+v.map(x=>`<p>${fmt(x)}</p>`).join('')+'</div>';
 else o+=`<p class="txt">${esc(v)}</p>`;
 return o+'</div>';
}
function reunioes(){
 const hj=hojeISO(),h=new Date(),agora=String(h.getHours()).padStart(2,'0')+':'+String(h.getMinutes()).padStart(2,'0'),c=[];
 const vale=(d,fim)=>d>hj||(d===hj&&agora<fim);
 SABADO.filter(w=>vale(w.d,'18:30')).forEach(w=>c.push({d:w.d,k:'sabado',t:'Reunião de Sábado',h:'16h45 às 18h30',ab:'Sábado'}));
 MWB.filter(w=>vale(w.d,'21:30')).forEach(w=>c.push({d:w.d,k:'mwb',t:'Reunião de Segunda (MWB)',h:'19h45 às 21h30',ab:'Segunda'}));
 return c.sort((a,b)=>a.d<b.d?-1:1);
}
const proxima=()=>reunioes()[0];
function progCompleto(n){
 const sab=n.k==='sabado',d=n.d;
 const prog=sab?sabBloco(SABADO.find(w=>w.d===d)):mwbBloco(MWB.find(w=>w.d===d));
 return `<p style="margin:1rem 2px .25rem;font-size:1.05rem;font-weight:700">${esc(n.t)} · ${esc(n.h)}</p><div class="duo"><div>${corW('#3b6fb6',prog)}</div><div>${corW('#3b6fb6',vidBloco(d)+limpBloco(d))+corW('#7c5ab8',sab?hospBloco(d):'')+corW('#2e8b62',pregBloco(d))}</div></div>`;
}
function home(){
 const n=proxima(),hj=hojeISO();
 let o;
 if(n){const dia=(n.d===hj?'Hoje, ':'')+dcurta(n.d);
  o=`<a class="destaque" href="#proximas"><small>Próximas reuniões</small><b>${esc(n.t)}</b><span><strong>${esc(dia)}</strong><br>${esc(n.h)}<br><u style="font-weight:700;color:#3b6fb6">Ver programação completa →</u></span></a>`}
 else o=`<div class="destaque"><small>Próximas reuniões</small><b>Programação do próximo mês</b><span>Ainda não publicada. Veja as seções abaixo.</span></div>`;
 o+=`<input id="busca" type="search" placeholder="Buscar: limpeza, grupos, contas..." aria-label="Buscar seção">`;
 for(const [t,c,ks] of SECOES){o+=`<section class="${c}"><h2>${t}</h2><div class="grid">`+ks.map(k=>`<a class="card" href="#${k}"><img src="${IMG[PAGES[k].img]}" alt=""><span class="tx"><b>${esc(PAGES[k].t)}</b></span></a>`).join('')+'</div></section>'}
 o+='<p id="vazio" class="vazio" hidden style="text-align:center;margin-top:20px">Nenhuma seção encontrada.</p>';
 $('app').innerHTML=o;
 $('busca').oninput=e=>{let t=0;document.querySelectorAll('section').forEach(s=>{let v=0;s.querySelectorAll('.card').forEach(c=>{const ok=norm(c.textContent+s.querySelector('h2').textContent).includes(norm(e.target.value));c.hidden=!ok;if(ok)v++});s.hidden=!v;t+=v});$('vazio').hidden=!!t};
}
function pagina(k){
 const p=PAGES[k];$('app').className='wrap '+p.c;$('app').style.setProperty('--c','');
 window.__jaMarcou=0;$('app').innerHTML=`<div class="pg k-${k}">`+(p.render?p.render():p.abas?tabsPage(k,p.blocos.map(b=>({top:'Anúncio',label:b.tab,html:bloco(b)}))):p.blocos.map(bloco).join(''))+'</div>';
 const cor={azul:'#3b6fb6',verde:'#2e8b62',laranja:'#d0782a',roxo:'#7c5ab8'}[p.c];
 $('app').firstChild.style.setProperty('--c',cor);
 document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{SEL[k]=+b.dataset.i;{const ag=Date.now();window.__troca=(ag-(window.__ult||0)>1500)?1:0;window.__ult=ag}if(TABSLUG[k])history.replaceState(null,'','#'+k+'/'+TABSLUG[k][SEL[k]]);pagina(k)});
 {const pg=document.querySelector('#app .pg');if(pg&&window.__troca)pg.classList.add('troca');if(pg&&window.__entra)pg.classList.add('entra');window.__troca=0;window.__entra=0}
 {const tb=document.querySelector('.tabs'),sl=document.querySelector('.tabs button[aria-pressed=true]');if(tb&&sl)tb.scrollLeft=sl.offsetLeft-(tb.clientWidth-sl.offsetWidth)/2}
 {const tw=document.querySelector('.tabsw');if(tw){const tb=tw.querySelector('.tabs'),up=()=>{const m=tb.scrollWidth-tb.clientWidth;tw.classList.toggle('fl',tb.scrollLeft>4);tw.classList.toggle('fr',m>4&&tb.scrollLeft<m-4)};tb.onscroll=up;window.onresize=up;up();setTimeout(up,80)}}
 if(k==='relatorio')relatorioInit();
 if(k==='tpl')tplInit();
 if(k==='programa'){agDetalhe();document.querySelectorAll('.ag-cell[data-d]').forEach(b=>b.onclick=()=>{agSel=+b.dataset.d;document.querySelectorAll('.ag-cell[data-d]').forEach(x=>x.setAttribute('aria-pressed',x===b));agDetalhe()})}
}
function rota(){
 const hs=location.hash.replace('#','').split('/');const k=hs[0];const p=PAGES[k];DEEP={k,aba:hs[1]||null};
 $('shb').hidden=!p;
 const hd=$('hd');hd.style.backgroundImage=`url(${IMGG[p?p.img:'hero']})`;
 $('vb').hidden=!p;
 if(p){$('t1').textContent=p.t;$('t2').textContent=p.semMes?p.sub:(p.sub?p.sub+' · ':'')+mes;$('app').className='wrap';window.__entra=1;pagina(k)}
 else{$('t1').innerHTML='Quadro de Anúncios<br>LS Palmares';$('t2').textContent=mes;$('app').className='wrap';home()}
 scrollTo(0,0);
 if(p&&k==='tpl'&&DEEP.aba==='carrinho')abrirCarrinho();
}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-g]');if(!a)return;const i=GRUPOS.findIndex(g=>String(g.n)===a.dataset.g);if(i>=0)SEL.grupos=i;if(location.hash==='#grupos')setTimeout(rota,0)});
/* ===== Menu lateral ===== */
(function(){
 const TEMAS=[['auto','Auto','<path d="M12 3a9 9 0 1 0 0 18V3z"/><circle cx="12" cy="12" r="9"/>'],['claro','Claro','<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'],['escuro','Escuro','<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>']];
 const temaAtual=()=>{try{const t=localStorage.getItem('tema');return t==='claro'||t==='escuro'?t:'auto'}catch(e){return 'auto'}};
 const TEMA_HTML='<div class="mn-tema"><p>Aparência</p><div>'+TEMAS.map(([k,t,d])=>`<button type="button" data-tema="${k}" aria-pressed="${temaAtual()===k}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}</button>`).join('')+'</div></div>';
 const aplicaTema=t=>{const h=document.documentElement;if(t==='claro'||t==='escuro')h.dataset.tema=t;else delete h.dataset.tema;try{if(t==='auto')localStorage.removeItem('tema');else localStorage.setItem('tema',t)}catch(e){}document.querySelectorAll('.mn-tema button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tema===t))};
 const mb=$('mb'),mn=$('menu'),ov=$('ov');
 mn.innerHTML=`<div class="mn-top"><b>Menu</b><button type="button" id="mx" aria-label="Fechar menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><a class="mn-home" href="#inicio">Início</a>`+SECOES.map(([t,c,ks],i)=>`<div class="mn-sec ${c}"><h2><button type="button" class="mn-toggle" aria-expanded="false" aria-controls="mn-links-${i}">${esc(t)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></h2><div class="mn-links" id="mn-links-${i}" hidden>`+ks.map(k=>`<a href="#${k}" data-k="${k}">${esc(PAGES[k].t)}</a>`).join('')+'</div></div>').join('')+TEMA_HTML;
 const expandir=b=>{const abrir=b&&b.getAttribute('aria-expanded')!=='true';mn.querySelectorAll('.mn-toggle').forEach(x=>{const ativo=!!(abrir&&x===b);x.setAttribute('aria-expanded',ativo);$(x.getAttribute('aria-controls')).hidden=!ativo})};
 mn.addEventListener('click',e=>{const tb=e.target.closest('.mn-tema button');if(tb){aplicaTema(tb.dataset.tema);return}const b=e.target.closest('.mn-toggle');if(b)expandir(b)});
 const abrir=v=>{document.documentElement.classList.toggle('mn-aberto',v);mb.setAttribute('aria-expanded',v);mn.setAttribute('aria-hidden',!v);if(v){const a=mn.querySelector('a.on')||mn.querySelector('a');try{mn.querySelector('#mx').focus()}catch(e){}}};
 mb.onclick=()=>abrir(!document.documentElement.classList.contains('mn-aberto'));
 ov.onclick=()=>abrir(false);$('mx').onclick=()=>{abrir(false);mb.focus()};
 mn.addEventListener('click',e=>{if(e.target.closest('a'))abrir(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape')abrir(false)});
 const marca=()=>{const k=location.hash.replace('#','').split('/')[0];mn.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+k||(!PAGES[k]&&a.classList.contains('mn-home'))))};
 addEventListener('hashchange',()=>{marca();const b=mn.querySelector('a.on')?.closest('.mn-sec')?.querySelector('.mn-toggle');if(b&&b.getAttribute('aria-expanded')!=='true')expandir(b);else if(!b)expandir(null)});marca();const inicial=mn.querySelector('a.on')?.closest('.mn-sec')?.querySelector('.mn-toggle');if(inicial)expandir(inicial);
})();
$('shb').onclick=compartilhar;
addEventListener('hashchange',()=>{fecharSheet();rota()});rota();


/* ---- Puxar para atualizar (arraste a página para baixo, no topo, e solte) ---- */
(function(){
 const LIM=70,MAX=130;let y0=0,x0=0,dy=0,on=false,busy=false;
 const el=document.createElement('div');el.id='ptr';el.setAttribute('aria-hidden','true');
 el.innerHTML='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>';
 document.body.appendChild(el);
 const topo=()=>(window.scrollY||document.documentElement.scrollTop||0)<=0;
 const set=d=>{const p=Math.min(1,d/LIM);el.style.setProperty('--sy',1+p*.22);el.style.setProperty('--sx',1-p*.1);el.style.setProperty('--py',d+'px');el.style.opacity=Math.min(1,p*1.2);el.style.setProperty('--rot',(p*270)+'deg');el.classList.toggle('pronto',d>=LIM)};
 const livre=t=>!(t.closest&&t.closest('.tabs,.rol,input,textarea,select,.menu,.sheet,[contenteditable]'))&&!document.documentElement.classList.contains('mn-aberto');
 addEventListener('touchstart',e=>{on=false;dy=0;if(busy||e.touches.length!==1||!topo()||!livre(e.target))return;y0=e.touches[0].clientY;x0=e.touches[0].clientX;on=true},{passive:true});
 addEventListener('touchmove',e=>{
  if(!on||busy)return;const t=e.touches[0],d=t.clientY-y0;
  if(!topo()&&d<=0){on=false;return}
  if(Math.abs(t.clientX-x0)>Math.abs(d)){on=false;set(0);return}
  if(d<=0){dy=0;set(0);return}
  dy=Math.min(MAX,d*.5);if(e.cancelable)e.preventDefault();el.classList.add('puxando');set(dy)},{passive:false});
 const fim=()=>{if(!on)return;on=false;el.classList.remove('puxando');
  if(dy>=LIM){busy=true;el.classList.add('girando');set(LIM*.9);setTimeout(()=>location.reload(),350)}else set(0);dy=0};
 addEventListener('touchend',fim,{passive:true});addEventListener('touchcancel',fim,{passive:true});
})();

/* ---- Origem do toque: guarda onde o dedo tocou (painéis crescem dali) e faz a onda de luz nos botões ---- */
addEventListener('pointerdown',e=>{
 window.__px=e.clientX;window.__py=e.clientY;
 const t=e.target.closest&&e.target.closest('.enviar,.tabs button,.acoes .sec,.mn-toggle,.op span,.card');
 if(!t||t.disabled)return;
 const r=t.getBoundingClientRect();t.style.setProperty('--rx',(e.clientX-r.left)+'px');t.style.setProperty('--ry',(e.clientY-r.top)+'px');
 t.classList.remove('rp');void t.offsetWidth;t.classList.add('rp');setTimeout(()=>t.classList.remove('rp'),520)
},{passive:true,capture:true});

/* Botão Início: some ao rolar para baixo (não cobre o texto) e volta ao rolar para cima */
(function(){const vb=document.getElementById('vb');if(!vb)return;let ult=scrollY,tick=false;
addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const y=scrollY,d=y-ult;if(Math.abs(d)>6){vb.classList.toggle('vb-fora',d>0&&y>160);ult=y}if(y<=160)vb.classList.remove('vb-fora');tick=false})},{passive:true});
addEventListener('hashchange',()=>vb.classList.remove('vb-fora'))})();
