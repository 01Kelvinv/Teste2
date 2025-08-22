// --- FORMATADOR DE TEXTO ---
function formatarTexto(txt) {
  if (!txt) return '';
  return txt
    .toLowerCase()
    .replace(/(?:^|\s|["'([{])\S/g, c => c.toUpperCase());
}

// --- CONFIGURAÇÃO DO FIREBASE ---
const firebaseConfig = {
  apiKey: "AIzaSyBq0sjDSKERxJsd9Aww3F1tp1YWGtR2TNY",
  authDomain: "cittativg.firebaseapp.com",
  projectId: "cittativg",
  storageBucket: "cittativg.firebasestorage.app",
  messagingSenderId: "467850728260",
  appId: "1:467850728260:web:7e0162e003bbe3ab353d11",
  measurementId: "G-S2PKE23R71"
}


firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
// Sessão dura só enquanto o navegador estiver aberto
auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);

// Logout automático ao fechar aba ou navegador
window.addEventListener('beforeunload', () => {
  auth.signOut();
});
const db = firebase.firestore();

// --- USUÁRIOS ADMINISTRADORES ---
const emailsAdmin = [
  'koliveira@vilagalvao.com.br',
  'admin2@seudominio.com'
];

// --- Nomes dos usuários por e-mail ---
const usuariosNomes = {
  'koliveira@vilagalvao.com.br': 'Kelvin Oliveira',
  'kloliveira@viacaourbanaguarulhos.com.br': 'Khetellen Lopes',
  'bruno@gmail.com': 'Bruno',
  'gabriel@gmail.com': 'Gabriel',
  'sanny@gmail.com': 'Sanny',
  'arthur@gmail.com': 'Arthur',
  'luis@gmail.com': 'Luis',
  'nelson@gmail.com.br': 'Nelson',
  'ruann@gmail.com': 'Ruann',
  'dianahferreira@gmail.com': 'Diana',
  'babusanttos.2001@gmail.com': 'Natalia',
  'katataushekik@gamil.com.br': 'Emerson',
  'ghl_gustavo@outlook.com': 'Gustavo',
  'petterson@gmail.com': 'Petterson'
};

// --- ELEMENTOS DE LOGIN ---
const appDiv = document.getElementById("app");
const loginDiv = document.getElementById("login-wrapper");
const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");
const erroLogin = document.getElementById("login-erro");

// --- EVENTO DE LOGIN ---
loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  try {
    await auth.signInWithEmailAndPassword(email, senha);
  } catch (e) {
    erroLogin.textContent = "Erro: " + e.message;
  }
});

// --- EVENTO DE LOGOUT ---
logoutBtn.addEventListener("click", () => {
  auth.signOut();
});

// --- MUDANÇA DE ESTADO DO LOGIN ---
auth.onAuthStateChanged(user => {
  const userInfoDiv = document.getElementById('user-info');
  if (user) {
    loginDiv.style.display = "none";
    appDiv.style.display = "block";

    const nomeUsuario = usuariosNomes[user.email] || user.email;
    if (userInfoDiv) userInfoDiv.textContent = `Usuário: ${nomeUsuario}`;

    const btnLogs = document.getElementById('btn-toggle-logs');
    if (btnLogs) {
      btnLogs.style.display = emailsAdmin.includes(user.email) ? 'inline-block' : 'none';
    }
  } else {
    loginDiv.style.display = "block";
    appDiv.style.display = "none";
    if (userInfoDiv) userInfoDiv.textContent = '';
  }
});
// --- TOGGLE SIDEBAR ---
const toggleSidebarBtn = document.getElementById('toggle-sidebar');
const sidebar = document.getElementById('sidebar');

if (toggleSidebarBtn && sidebar) {
  toggleSidebarBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    toggleSidebarBtn.textContent = sidebar.classList.contains('open') ? '⮜' : '⮞';
  });
}
const toggleRemovidasBtn = document.getElementById('toggle-removidas');
const sidebarRemovidas = document.getElementById('sidebar-removidas');

if (toggleRemovidasBtn && sidebarRemovidas) {
  toggleRemovidasBtn.addEventListener('click', () => {
    sidebarRemovidas.classList.toggle('open');
    toggleRemovidasBtn.textContent = sidebarRemovidas.classList.contains('open') ? '⮞' : '⮜';
  });
}

// --- MODO ESCURO ---
function ativarModoEscuro(ativo) {
  const btn = document.getElementById('toggle-darkmode');
  if (ativo) {
    document.body.classList.add('dark');
    if (btn) btn.textContent = '☀️';
  } else {
    document.body.classList.remove('dark');
    if (btn) btn.textContent = '🌙';
  }
}

const btnDarkMode = document.getElementById('toggle-darkmode');
if (btnDarkMode) {
  btnDarkMode.addEventListener('click', () => {
    const ativo = document.body.classList.contains('dark');
    ativarModoEscuro(!ativo);
    localStorage.setItem('modoEscuro', !ativo ? '1' : '0');
  });
}
// --- POSTOS E LINHAS POR EMPRESA ---
const POSTOS = {
  'Posto 01': [
    { empresa: 'vilagalvao@vilagalvao.com', linhas: ['230V','232V','234','241V','263V','275V','276V','342','353V','360V'] },
    { empresa: 'vbsantos@niff.com.br', linhas: ['003','110'] }
  ],
  'Posto 02': [
    { empresa: 'vilagalvao@vilagalvao.com', linhas: ['251V','262V','274V','281V','282V','331V','340V','351V','361V','385V'] },
    { empresa: 'vbsantos@niff.com.br', linhas: ['095','337','532','802'] }
  ],
  'Posto 03': [
    { empresa: 'mslisboa@vilagalvao.com.br', linhas: ['330','410','411','420','421','431','435','441','451'] }
  ],
  'Posto 04': [
    { empresa: 'mslisboa@vilagalvao.com.br', linhas: ['433','434','434VP','438','440','453','456','490EX','498'] }
  ],
  'Posto 05': [
    { empresa: 'vbsantos@niff.com.br', linhas: ['103','104','105','111','137','163','253','500','580','591'] }
  ],
  'Posto 06': [
    { empresa: 'vbsantos@niff.com.br', linhas: ['227','266','266DV1','266EXP','292','292DV1','341','342TRO','349','408','473','501','512','520','521','588'] }
  ],
    'Inter': [
    { empresa: 'vbsantos@niff.com.br', linhas: ['227','266','266DV1','266EXP','292','292DV1','341','342TRO','349','408','473','501','512','520','521','588','103','104','105','111','137','163','253','500','580','591','003','110','095','337','532','802'] }
  ],
    'VUG': [
    { empresa: 'vilagalvao@vilagalvao.com', linhas: ['251V','262V','274V','281V','282V','331V','340V','351V','361V','385V','230V','232V','234','241V','263V','275V','276V','342','353V','360V','279V'] }
  ],
    'Lavras': [
    { empresa: 'mslisboa@vilagalvao.com.br', linhas: ['330','410','411','420','421','431','435','441','451','433','434','434VP','438','440','453','456','490EX','498'] }
  ],
};

// --- FUNÇÕES AUXILIARES ---
function formatarDataParaAPI(dataISO) {
  if (!dataISO) return '';
  const [ano, mes, dia] = dataISO.split('-');
  return `${dia}/${mes}/${ano}`;
}

function montarURL(data, empresa) {
  return `https://vgproxy.onrender.com/api/viagens?data=${encodeURIComponent(data)}&empresa=${encodeURIComponent(empresa)}`;
}

function isJustificadaFirestore(partida, justificadas) {
  return justificadas.some(j =>
    j.linha === partida.linha &&
    j.inicioProgramado === partida.inicioProgramado &&
    j.sentido === partida.sentido
  );
}

// --- PEGAR FILTROS ATUAIS DA TELA ---
function pegarFiltros() {
  const dataInput = document.getElementById('filtro-data').value;
  const postoSelecionado = document.getElementById('filtro-posto').value;
  const linhaFiltro = document.getElementById('filtro-linha').value.trim();
  const sentido = document.getElementById('filtro-sentido').value.trim();
  const status = document.getElementById('filtro-status').value.trim();

  return {
    data: formatarDataParaAPI(dataInput),
    postoSelecionado,
    linhaFiltro,
    sentido,
    status
  };
}
let todasPartidas = [];
let ultimaAtualizacao = Date.now();

function marcarAtualizacao() {
  ultimaAtualizacao = Date.now();
  esconderAvisoDesatualizado();
}

function exibirAvisoDesatualizado() {
  const aviso = document.getElementById('aviso-desatualizado');
  if (aviso) aviso.style.display = 'block';
}

function esconderAvisoDesatualizado() {
  const aviso = document.getElementById('aviso-desatualizado');
  if (aviso) aviso.style.display = 'none';
}
percasRemovidas = [];

async function carregarPartidas({ data, postoSelecionado, linhaFiltro }) {
  const tbody = document.getElementById('lista-partidas');
  tbody.innerHTML = '<tr><td colspan="8">Carregando dados...</td></tr>';
  marcarAtualizacao();

  if (!data) {
    tbody.innerHTML = '<tr><td colspan="8">Por favor, selecione uma data válida.</td></tr>';
    return;
  }

  if (!postoSelecionado || !POSTOS[postoSelecionado]) {
    tbody.innerHTML = '<tr><td colspan="8">Selecione um posto válido.</td></tr>';
    return;
  }

  try {
    const justificadasSnapshot = await db.collection('justificativas').get();
    const justificadasData = justificadasSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    let todasViagens = [];

    for (const info of POSTOS[postoSelecionado]) {
      const url = montarURL(data, info.empresa);
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Erro ao buscar dados da empresa ${info.empresa}`);
      const json = await res.json();
      let viagens = json.viagens || [];

viagens = viagens.filter(v =>
  v.atividade === 'Viagem Normal' &&
  info.linhas.map(l => l === '342TRO' ? '342' : l).includes(v.linha) &&
  (!linhaFiltro || v.linha === (linhaFiltro === '342TRO' ? '342' : linhaFiltro))
);

// Marcar linha 342TRO da empresa correta
viagens = viagens.map(v => {
  const isEmpresaTRO = info.empresa === 'vbsantos@niff.com.br';
  if (v.linha === '342' && isEmpresaTRO) {
    return { ...v, linha: '342TRO' };
  }
  return v;
});
// Verificar se alguma justificativa deve ser removida por realização da viagem
const justificativasRemovidas = await verificarJustificativasRealizadas(justificadasData, todasViagens);

// Mostrar aviso e armazenar para exportação
if (justificativasRemovidas.length) {
  percasRemovidas.push(...justificativasRemovidas);
  exibirAvisoSidebar(`${justificativasRemovidas.length} justificativa(s) foram removidas automaticamente por terem sido realizadas.`);
}

      todasViagens = todasViagens.concat(viagens);
    }

    // Remover duplicadas por chave única
    const map = new Map();
    todasViagens.forEach(v => {
      const key = `${v.linha}_${v.inicioProgramado}_${v.sentido}`;
      map.set(key, v);
    });
    todasViagens = Array.from(map.values());

    // Ordenar por data/hora
    todasViagens.sort((a, b) => {
      const [dA, hA] = a.inicioProgramado.split(' ');
      const [dB, hB] = b.inicioProgramado.split(' ');
      const dtA = new Date(dA.split('/').reverse().join('-') + 'T' + hA);
      const dtB = new Date(dB.split('/').reverse().join('-') + 'T' + hB);
      return dtA - dtB;
    });

    const agora = new Date();
    const tbodyContent = [];

    todasViagens.forEach(v => {
      const veiculo = v.veiculo;
      const inicioRealizado = v.inicioRealizado;
      const fimRealizado = v.fimRealizado;

      if (!v.inicioProgramado || !v.fimProgramado) return;

      const [inicioData, inicioHora] = v.inicioProgramado.split(' ');
      const [fimData, fimHora] = v.fimProgramado.split(' ');
      const inicioDateTime = new Date(inicioData.split('/').reverse().join('-') + 'T' + inicioHora);
      const fimDateTime = new Date(fimData.split('/').reverse().join('-') + 'T' + fimHora);

      if (veiculo && veiculo.trim() !== '') {
        if (inicioDateTime > agora || fimDateTime > agora) return;
      }

      if (!veiculo || !inicioRealizado || !fimRealizado) {
        if (isJustificadaFirestore(v, justificadasData)) return;

        let status = '';
        if (!veiculo || veiculo.trim() === '') {
          status = 'Sem Veículo';
        } else {
          const statusArr = [];
          if (!inicioRealizado) statusArr.push('Sem Início');
          if (!fimRealizado) statusArr.push('Sem Término');
          status = statusArr.join(' + ');
        }

        tbodyContent.push(`
          <tr data-linha="${v.linha}" data-horario="${inicioHora}" data-empresa="${v.empresa || ''}"
              data-inicioprogramado="${v.inicioProgramado}" data-sentido="${v.sentido || '-'}">
            <td>${v.linha}</td>
            <td>${v.sentido || '-'}</td>
            <td>${inicioHora}</td>
            <td>${fimHora}</td>
            <td>${v.tabela || '--'}</td>
            <td>${veiculo || '--'}</td>
            <td>${status}</td>
            <td><button class="justificar-btn">Justificar</button></td>
          </tr>
        `);
      }
    });

    tbody.innerHTML = tbodyContent.join('');
    todasPartidas = todasViagens.filter(v => !isJustificadaFirestore(v, justificadasData));
    aplicarFiltros();
  } catch (e) {
    tbody.innerHTML = `<tr><td colspan="8">Erro ao carregar dados: ${e.message}</td></tr>`;
  }
}
function aplicarFiltros() {
  const { linhaFiltro, sentido, status } = pegarFiltros();
  let partidasFiltradas = [...todasPartidas];

  if (linhaFiltro) {
    const filtroLower = linhaFiltro.toLowerCase();
    partidasFiltradas = partidasFiltradas.filter(v =>
      v.linha.toLowerCase().includes(filtroLower)
    );
  }

  if (sentido) {
    partidasFiltradas = partidasFiltradas.filter(v => v.sentido === sentido);
  }

  partidasFiltradas = partidasFiltradas.filter(v => {
    const veiculo = v.veiculo;
    const inicioRealizado = v.inicioRealizado;
    const fimRealizado = v.fimRealizado;

    let statusCalc = '';
    if (!veiculo || veiculo.trim() === '') {
      statusCalc = 'Sem Veículo';
    } else {
      const arr = [];
      if (!inicioRealizado) arr.push('Sem Início');
      if (!fimRealizado) arr.push('Sem Término');
      statusCalc = arr.join(' + ');
    }

    if (!status) {
      const agora = new Date();
      if (!veiculo || veiculo.trim() === '') return true;

      if (!inicioRealizado) {
        const [d, h] = v.inicioProgramado.split(' ');
        const date = new Date(d.split('/').reverse().join('-') + 'T' + h);
        return date < agora;
      }

      if (!fimRealizado) {
        const [d, h] = v.fimProgramado.split(' ');
        const date = new Date(d.split('/').reverse().join('-') + 'T' + h);
        return date < agora;
      }

      return false;
    }

    return statusCalc.includes(status);
  });

  renderPartidas(partidasFiltradas);
}

function renderPartidas(lista) {
  const tbody = document.getElementById('lista-partidas');

  if (!lista.length) {
    tbody.innerHTML = '<tr><td colspan="8">Nenhuma partida encontrada.</td></tr>';
    return;
  }

  tbody.innerHTML = lista.map(v => {
    const linhaExibida = v.linha;
    const veiculo = v.veiculo;
    const inicioRealizado = v.inicioRealizado;
    const fimRealizado = v.fimRealizado;

    let status = '';
    if (!veiculo || veiculo.trim() === '') {
      status = 'Sem Veículo';
    } else {
      const s = [];
      if (!inicioRealizado) s.push('Sem Início');
      if (!fimRealizado) s.push('Sem Término');
      status = s.join(' + ');
    }

    const horaInicio = v.inicioProgramado?.split(" ")[1]?.slice(0,5) || '--';
    const horaFim = v.fimProgramado?.split(" ")[1]?.slice(0,5) || '--';

    return `
      <tr
        data-linha="${v.linha}"
        data-inicioprogramado="${v.inicioProgramado}"
        data-sentido="${v.sentido}"
      >
        <td>${v.linha}</td>
        <td>${v.sentido}</td>
        <td>${horaInicio}</td>
        <td>${horaFim}</td>
        <td>${v.tabela || '--'}</td>
        <td>${veiculo || '--'}</td>
        <td>${status}</td>
        <td><button class="justificar-btn">Justificar</button></td>
      </tr>
    `;
  }).join('');

document.querySelectorAll('.justificar-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const tr = e.target.closest('tr');
    if (!tr) return;

    if (e.ctrlKey) {
      // Seleção múltipla com Ctrl
      tr.classList.toggle('selecionada');
      atualizarBotaoLote();
    } else {
      // Justificativa individual
      abrirModal({
        linha: tr.dataset.linha,
        horario: tr.children[2].textContent,
        empresa: tr.dataset.empresa,
        inicioProgramado: tr.dataset.inicioprogramado,
        sentido: tr.dataset.sentido
      });
    }
  });
});
}
function getEmailEmpresaPorLinha(linha) {
  if (['230V','232V','234','241V','263V','275V','276V','342','353V','360V','251V','262V','274V','279V','281V','282V','331V','340V','351V','361V','385V','279V'].includes(linha)) {
    return 'vilagalvao@vilagalvao.com';
  }

  if (['330','410','411','420','421','431','435','441','451','433','434','434VP','438','440','453','456','490EX','498'].includes(linha)) {
    return 'mslisboa@vilagalvao.com.br';
  }

  if (['227','266','266DV1','266EXP','292','292DV1','341','342TRO','349','408','473','501','512','520','521','588','103','104','105','111','137','163','253','500','580','591','003','110','095','337','532','802'].includes(linha)) {
    return 'vbsantos@niff.com.br';
  }

  return 'empresa@desconhecida.com'; // fallback
}
// --- ABRIR MODAL ---
function abrirModal(info) {
  const modal = document.getElementById('modal');
  modal.style.display = 'flex';

  document.getElementById('info-viagem').textContent = `Linha: ${info.linha} | Horário: ${info.horario}`;
  modal.dataset.linha = info.linha;
  modal.dataset.horario = info.horario;
  modal.dataset.empresa = info.empresa;
  modal.dataset.inicioProgramado = info.inicioProgramado;
  modal.dataset.sentido = info.sentido;

  document.getElementById('motivo').value = '';
  document.getElementById('campos-extras').innerHTML = '';
  delete document.getElementById('salvar-justificativa').dataset.editId;
}

// --- FECHAR MODAL ---
function fecharModal() {
  document.getElementById('modal').style.display = 'none';
}
function atualizarCampos() {
  const motivo = document.getElementById('motivo').value;
  const extrasDiv = document.getElementById('campos-extras');
  extrasDiv.innerHTML = '';

  function campoInput(id, label, required = false, type = 'text') {
    return `
      <label for="${id}">${label}:</label>
      <input type="${type}" id="${id}" name="${id}" ${required ? 'required' : ''} />
    `;
  }

  function campoTextarea(id, label, required = false) {
    return `
      <label for="${id}">${label}:</label>
      <textarea id="${id}" name="${id}" rows="3" ${required ? 'required' : ''}></textarea>
    `;
  }

  switch (motivo) {
    case 'Recolhida Anormal':
      extrasDiv.innerHTML = 
        campoInput('carro', 'Carro', true) +
        campoInput('local', 'Local', true) +
        campoInput('numero_protocolo', 'Número de protocolo', true) +
        campoInput('horario_abertura', 'Horário de abertura', true, 'time') +
        campoTextarea('defeito', 'Defeito', true) +
        campoTextarea('observacao', 'Observação', false);
      break;

    case 'Transito':
      extrasDiv.innerHTML = 
        campoInput('local', 'Local', true) +
        campoInput('numero_protocolo', 'Número de protocolo', true) +
        campoInput('horario_abertura', 'Horário de abertura', true, 'time') +
        campoInput('horario_fechamento', 'Horário de fechamento', false, 'time') +
        campoTextarea('observacao', 'Observação', false);
      break;

    case 'Falta De Operador':
    case 'Falta de Carro':
    case 'Programação Incompativel':
    case 'Atraso da Garagem':
    case 'Troca de Linha':
    case 'Reflexo de Transito':
      extrasDiv.innerHTML = campoTextarea('observacao', 'Observação', false);
      break;

    case 'Socorro':
      extrasDiv.innerHTML = 
        campoInput('carro', 'Carro', true) +
        campoInput('local', 'Local', true) +
        campoInput('numero_protocolo', 'Número de protocolo', true) +
        campoInput('horario_abertura', 'Horário de abertura', true, 'time') +
        campoTextarea('defeito', 'Defeito', true) +
        campoTextarea('observacao', 'Observação', false);
      break;

    case 'Acidente / Incidente':
      extrasDiv.innerHTML = 
        campoInput('carro', 'Carro', true) +
        campoInput('local', 'Local', true) +
        campoInput('numero_protocolo', 'Número de protocolo', true) +
        campoInput('horario_abertura', 'Horário de abertura', true, 'time') +
        campoTextarea('acontecido', 'Acontecido', true) +
        campoTextarea('observacao', 'Observação', false);
      break;

    case 'Revisão':
      extrasDiv.innerHTML = 
        campoInput('carro', 'Carro', true) +
        campoTextarea('observacao', 'Observação', false);
      break;

    case 'Mal Subito':
      extrasDiv.innerHTML = 
        campoInput('carro', 'Carro', true) +
        campoInput('local', 'Local', true) +
        campoInput('numero_protocolo', 'Número de protocolo', true) +
        campoInput('horario_abertura', 'Horário de abertura', true, 'time') +
        campoTextarea('acontecido', 'Acontecido', true) +
        campoTextarea('observacao', 'Observação', false);
      break;

    case 'Reflexo R.A':
    case 'Reflexo S.O.S':
      extrasDiv.innerHTML = 
        campoInput('carro', 'Carro', true) +
        campoTextarea('observacao', 'Observação', false);
      break;

    case 'Falha Operacional':
      extrasDiv.innerHTML = campoTextarea('acontecido', 'Acontecido', true);
      break;

    case 'Sem Transmissão':
      extrasDiv.innerHTML = 
        campoInput('carro', 'Carro', true) +
        campoTextarea('observacao', 'Observação', false);
      break;

    case 'Outro':
      extrasDiv.innerHTML = campoTextarea('descricao', 'Descrição do motivo', true);
      break;

    default:
      extrasDiv.innerHTML = '';
  }
}

// Evento no select do motivo
const motivoSelect = document.getElementById('motivo');
if (motivoSelect) {
  motivoSelect.addEventListener('change', atualizarCampos);
}
const btnSalvar = document.getElementById('salvar-justificativa');
if (btnSalvar) {
  btnSalvar.addEventListener('click', async () => {
    const modal = document.getElementById('modal');
    const linha = modal.dataset.linha;
    const horario = modal.dataset.horario;
    const empresaOriginal = getEmailEmpresaPorLinha(linha);
const linhaCorrigida = (linha === '342' && empresaOriginal === 'vbsantos@niff.com.br') ? '342TRO' : linha;
const empresa = getEmailEmpresaPorLinha(linhaCorrigida);
    const motivo = document.getElementById('motivo').value;
    const inicioProgramado = modal.dataset.inicioProgramado;
    const sentido = modal.dataset.sentido;

    if (!motivo) {
      alert('Selecione um motivo.');
      return;
    }

    const extras = {};
    for (const input of document.querySelectorAll('#campos-extras input, #campos-extras textarea')) {
      if (input.required && !input.value.trim()) {
        alert(`Preencha o campo obrigatório: ${input.previousElementSibling.textContent}`);
        return;
      }
      extras[input.name] = input.value.trim();
    }

    try {
      const editId = btnSalvar.dataset.editId;

const linhaCorrigida = (linha === '342' && empresa === 'vbsantos@niff.com.br') ? '342TRO' : linha;

const novaJustificativa = {
  linha: linhaCorrigida,
  horario,
  empresa,
  motivo,
  extras,
  inicioProgramado,
  sentido,
  dataJustificativa: new Date().toISOString(),
  userEmail: auth.currentUser.email
};

      if (editId) {
        await db.collection('justificativas').doc(editId).set(novaJustificativa);
      } else {
        await db.collection('justificativas').add(novaJustificativa);
      }

      exibirAvisoPrincipal('Justificativa salva com sucesso!');
      fecharModal();
      delete btnSalvar.dataset.editId;

      todasPartidas = todasPartidas.filter(p =>
        !(p.linha === linha && p.inicioProgramado === inicioProgramado && p.sentido === sentido)
      );

      aplicarFiltros();
      carregarJustificadasSidebar(pegarFiltros().data);
    } catch (e) {
      alert('Erro ao salvar justificativa: ' + e.message);
    }
  });
}
async function carregarJustificadasSidebar(dataFiltro) {
  const lista = document.getElementById('justificadas-list');
  lista.innerHTML = '<p>Carregando justificativas...</p>';

  if (!dataFiltro) {
    lista.innerHTML = '<p>Selecione uma data para visualizar justificativas.</p>';
    return;
  }

  try {
    const snapshot = await db.collection('justificativas')
      .orderBy('inicioProgramado')
      .startAt(dataFiltro)
      .endAt(dataFiltro + '\uf8ff')
      .get();

    const filtroLinha = document.getElementById('filtro-sidebar-linha')?.value.toLowerCase().trim() || '';
    const filtroPosto = document.getElementById('filtro-sidebar-posto')?.value;

    const filtradas = snapshot.docs.filter(doc => {
      const j = doc.data();
      const linha = j.linha?.toLowerCase() || '';

      if (filtroLinha && !linha.includes(filtroLinha)) return false;

      if (filtroPosto) {
        const permitidas = POSTOS[filtroPosto]?.flatMap(p => p.linhas) || [];
        if (!permitidas.includes(j.linha)) return false;
      }
      

      return true;
    });

// Atualizar lista com as válidas
lista.innerHTML = '';

if (percasRemovidas.length) {
  exibirAvisoSidebar(`${percasRemovidas.length} justificativa(s) foram removidas automaticamente por terem sido realizadas.`);
}


    if (filtradas.length === 0) {
      lista.innerHTML = '<p>Nenhuma partida justificada para essa data.</p>';
      return;
    }

    lista.innerHTML = '';

    const agrupadas = new Map();
    filtradas.forEach(doc => {
      const j = doc.data();
      const chave = `${j.linha}_${j.horario?.slice(0,5)}_${j.motivo}_${j.tabela}_${j.numeroViagem}`;
      if (!agrupadas.has(chave)) agrupadas.set(chave, doc);
    });

    agrupadas.forEach(doc => {
      const j = doc.data();
      const linhaExibida = (j.linha === '342' && j.empresa === 'vbsantos@niff.com.br') ? '342TRO' : j.linha;
      const sentidoTexto = j.sentido === 'I' ? 'Ida' : j.sentido === 'V' ? 'Volta' : (j.sentido || '-');
      const div = document.createElement('div');
      div.className = 'justificada-item';
      div.innerHTML = `
  <div>
    <strong>Linha:</strong> ${linhaExibida}<br/>
    <strong>Sentido:</strong> ${sentidoTexto}<br/>
    <strong>Horário:</strong> ${j.horario?.slice(0,5)}<br/>
    <strong>Motivo:</strong> ${formatarTexto(j.motivo)}<br/>
    ${j.extras?.carro ? `<strong>Carro:</strong> ${j.extras.carro}<br/>` : ''}
    ${j.extras?.local ? `<strong>Local:</strong> ${formatarTexto(j.extras.local)}<br/>` : ''}
    ${j.extras?.defeito ? `<strong>Defeito:</strong> ${formatarTexto(j.extras.defeito)}<br/>` : ''}
  </div>
  <div>
    <button class="editar-justificada" data-id="${doc.id}">Editar</button>
    <button class="remover-justificada" data-id="${doc.id}">Remover</button>
  </div>
`;
      lista.appendChild(div);
    });

    // Eventos dos botões
    document.querySelectorAll('.editar-justificada').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        try {
          const doc = await db.collection('justificativas').doc(id).get();
          if (!doc.exists) return alert('Justificativa não encontrada.');
          abrirModalEdicao(id, doc.data());
        } catch (e) {
          alert('Erro ao carregar justificativa: ' + e.message);
        }
      });
    });

    document.querySelectorAll('.remover-justificada').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        if (!confirm('Tem certeza que deseja remover esta justificativa?')) return;

        btn.disabled = true;
        btn.textContent = 'Removendo...';

        try {
          await removerJustificativa(id);
          alert('Justificativa removida com sucesso!');
        } catch (e) {
          alert('Erro ao remover justificativa: ' + e.message);
        } finally {
          btn.disabled = false;
          btn.textContent = 'Remover';
        }
      });
    });

  } catch (e) {
    lista.innerHTML = '<p>Erro ao carregar justificativas.</p>';
  }
}
function abrirModalEdicao(id, dados) {
  abrirModal(dados);
  document.getElementById('salvar-justificativa').dataset.editId = id;
  document.getElementById('motivo').value = dados.motivo || '';
  atualizarCampos();

  const extras = dados.extras || {};
  for (const [key, value] of Object.entries(extras)) {
    const el = document.getElementById(key);
    if (el) el.value = value;
  }
}
async function verificarJustificativasRealizadas(justificadas, viagensAPI) {
  const removidas = [];

  for (const j of justificadas) {
    const match = viagensAPI.find(v =>
      v.linha === j.linha &&
      v.inicioProgramado === j.inicioProgramado &&
      v.sentido === j.sentido &&
      v.inicioRealizado &&
      v.fimRealizado
    );

    if (match) {
      try {
        await db.collection('justificativas').doc(j.id).delete();
        removidas.push(j);
      } catch (e) {
        console.error(`Erro ao remover justificativa de ${j.linha} ${j.horario}:`, e.message);
      }
    }
  }

  return removidas;
}
async function removerJustificativa(id) {
  try {
    await db.collection('justificativas').doc(id).delete();
    const filtros = pegarFiltros();
    await carregarPartidas(filtros);
    await carregarJustificadasSidebar(filtros.data);
  } catch (e) {
    alert('Erro ao remover justificativa: ' + e.message);
  }
}
async function iniciarApp() {
  // Define a data atual no filtro
const agora = new Date();
agora.setHours(agora.getHours() - 3); // Ajusta para GMT-3
document.getElementById('filtro-data').valueAsDate = agora;
  const btnExportar = document.getElementById('exportar-excel');
if (btnExportar) {
  btnExportar.addEventListener('click', exportarJustificativasExcel);
  const btnPendencias = document.getElementById('exportar-pendencias');
  if (btnPendencias) {
    btnPendencias.addEventListener('click', exportarPendenciasParaExcel);
  }

}


  // Botão atualizar
  const btnAtualizar = document.getElementById('btn-atualizar');
  if (btnAtualizar) {
btnAtualizar.addEventListener('click', async () => {
  const { data, postoSelecionado } = pegarFiltros(); // apenas esses dois para buscar tudo
  await carregarPartidas({ data, postoSelecionado }); // linhaFiltro não deve ir aqui
  aplicarFiltros(); // aplicar linha, sentido e status localmente
    await carregarJustificadasSidebar(data);
  marcarAtualizacao();
});
  }
  // Verifica a cada minuto se está desatualizado
setInterval(() => {
  const minutos = (Date.now() - ultimaAtualizacao) / 60000;
  if (minutos >= 2) {
    exibirAvisoDesatualizado();
  }
}, 60000);

  // Eventos que recarregam da API
  ['filtro-data', 'filtro-posto'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', async () => {
        const filtros = pegarFiltros();
        await carregarPartidas(filtros);
        await carregarJustificadasSidebar(filtros.data);
      });
    }
  });

  // Eventos que apenas aplicam filtros locais
  ['filtro-linha', 'filtro-sentido', 'filtro-status'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', aplicarFiltros);
    }
  });

  // Eventos de filtro da sidebar
  const sidebarLinhaInput = document.getElementById('filtro-sidebar-linha');
  if (sidebarLinhaInput) {
    sidebarLinhaInput.addEventListener('input', () => {
      const data = formatarDataParaAPI(document.getElementById('filtro-data').value);
      carregarJustificadasSidebar(data);
    });
  }

  const sidebarPostoSelect = document.getElementById('filtro-sidebar-posto');
  if (sidebarPostoSelect) {
    sidebarPostoSelect.addEventListener('change', () => {
      const data = formatarDataParaAPI(document.getElementById('filtro-data').value);
      carregarJustificadasSidebar(data);
    });
  }

  // Carrega modo escuro salvo
  ativarModoEscuro(localStorage.getItem('modoEscuro') === '1');

  // Carrega dados iniciais
  const filtros = pegarFiltros();
  await carregarPartidas(filtros);
  await carregarJustificadasSidebar(filtros.data);
}
// Fecha modal ao clicar fora
window.addEventListener('click', function (event) {
  const modal = document.getElementById('modal');
  if (event.target === modal) fecharModal();
});

// Inicializa app
window.onload = iniciarApp;
async function exportarJustificativasExcel() {
  const dataFiltroISO = document.getElementById('filtro-data').value;
  if (!dataFiltroISO) {
    exibirAvisoPrincipal('Selecione uma data para exportar.');
    return;
  }

  try {
    const dataFormatada = dataFiltroISO.split('-').reverse().join('/');

    const snapshot = await db.collection('justificativas')
      .where('inicioProgramado', '>=', `${dataFormatada} 00:00`)
      .where('inicioProgramado', '<=', `${dataFormatada} 23:59`)
      .get();

    if (snapshot.empty) {
      exibirAvisoPrincipal('Nenhuma justificativa encontrada para essa data.');
      return;
    }

    const justificativas = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))

    // === DEFINIR QUAIS LINHAS PERTENCEM A CADA EMPRESA ===
    const empresasPorLinha = {
      VUG: new Set(['230V','232V','234','241V','263V','275V','276V','342','353V','360V','251V','262V','274V','281V','282V','331V','340V','351V','361V','385V']),
      VG: new Set(['330','410','411','420','421','431','435','441','451','433','434','434VP','438','440','453','456','490EX','498']),
      Inter: new Set(['103','104','105','111','137','163','253','500','580','591','227','266','266DV1','266EXP','292','292DV1','341','342TRO','349','408','473','501','512','520','521','588','003','110','095','337','532','802'])
    };

    function getEmpresaByLinha(linha) {
      if (empresasPorLinha.VUG.has(linha)) return 'VUG';
      if (empresasPorLinha.VG.has(linha)) return 'VG';
      if (empresasPorLinha.Inter.has(linha)) return 'Inter';
      return 'Outro';
    }

    // === ORGANIZAR JUSTIFICATIVAS POR EMPRESA ===
    const organizarPorEmpresa = (lista) => {
      const porEmpresa = { VUG: [], VG: [], Inter: [] };

      lista.forEach(j => {
        const empresa = getEmpresaByLinha(j.linha);
        if (!porEmpresa[empresa]) porEmpresa[empresa] = [];

        porEmpresa[empresa].push({
          Linha: j.linha,
          Data: (j.inicioProgramado || '').split(' ')[0],
          Carro: j.extras?.carro || '',
          Sentido: j.sentido === 'I' ? 'Ida' : j.sentido === 'V' ? 'Volta' : j.sentido,
          Horário: j.horario,
          Motivo: j.motivo,
          Local: j.extras?.local || '',
          Protocolo: j.extras?.numero_protocolo || '',
          Abertura: j.extras?.horario_abertura || '',
          Fechamento: j.extras?.horario_fechamento || '',
          Defeito: j.extras?.defeito || '',
          Acontecido: j.extras?.acontecido || '',
          Observação: j.extras?.observacao || '',
          JustificadoPor: usuariosNomes?.[j.userEmail] || j.userEmail || ''
        });
      });

      return porEmpresa;
    };

    const wb = XLSX.utils.book_new();

    const porEmpresaValidas = organizarPorEmpresa(justificativas);

    // === CRIAR ABA POR EMPRESA ===
    for (const [empresa, dados] of Object.entries(porEmpresaValidas)) {
      if (!dados.length) continue;
      const ws = XLSX.utils.json_to_sheet(dados);
      XLSX.utils.book_append_sheet(wb, ws, empresa);
    }

    // === CRIAR ABA DE JUSTIFICATIVAS REMOVIDAS ===
    if (percasRemovidas.length) {
      const removidasSheet = XLSX.utils.json_to_sheet(percasRemovidas.map(j => ({
        Linha: j.linha,
        Data: (j.inicioProgramado || '').split(' ')[0],
        Carro: j.extras?.carro || '',
        Sentido: j.sentido === 'I' ? 'Ida' : j.sentido === 'V' ? 'Volta' : j.sentido,
        Horário: j.horario,
        Motivo: j.motivo,
        Local: j.extras?.local || '',
        Protocolo: j.extras?.numero_protocolo || '',
        Abertura: j.extras?.horario_abertura || '',
        Fechamento: j.extras?.horario_fechamento || '',
        Defeito: j.extras?.defeito || '',
        Acontecido: j.extras?.acontecido || '',
        Observação: j.extras?.observacao || '',
        JustificadoPor: usuariosNomes?.[j.userEmail] || j.userEmail || ''
      })));
      XLSX.utils.book_append_sheet(wb, removidasSheet, 'Removidas Autom.');
    }

    XLSX.writeFile(wb, `justificativas_${dataFiltroISO}.xlsx`);
  } catch (e) {
    console.error('Erro ao exportar justificativas:', e);
    exibirAvisoPrincipal('Erro ao exportar. Verifique o console.');
  }
}
function exibirAvisoSidebar(mensagem) {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  let aviso = document.getElementById('aviso-justificativa');
  if (!aviso) {
    aviso = document.createElement('div');
    aviso.id = 'aviso-justificativa';
    aviso.style.cssText = `
      background-color: #4caf50;
      color: white;
      padding: 10px;
      margin-bottom: 15px;
      border-radius: 6px;
      text-align: center;
      font-weight: bold;
      animation: fadeOut 5s forwards;
    `;
    sidebar.insertBefore(aviso, sidebar.firstChild);
  }
}
function exibirAvisoPrincipal(mensagem) {
  const aviso = document.getElementById('aviso-confirmacao');
  if (!aviso) return;

  aviso.textContent = mensagem;
  aviso.className = 'aviso-toast';
  aviso.style.display = 'block';

  // Garante que a animação reinicie
  void aviso.offsetWidth; // força reflow
  aviso.classList.remove('aviso-toast');
  aviso.classList.add('aviso-toast');

  setTimeout(() => {
    aviso.style.display = 'none';
  }, 600); // ligeiramente mais que 0.5s para cobrir o fade-out
}

// --- Lógica Modal Adicionar Linha ---
document.getElementById('btn-adicionar-linha').addEventListener('click', () => {
  const modal = document.getElementById('modal-adicionar-linha');
  const selectLinhas = document.getElementById('linha-existente');
  selectLinhas.innerHTML = '';

  // Coletar todas as linhas únicas da tabela
  const linhasUnicas = new Set();
  document.querySelectorAll('#lista-partidas tr').forEach(tr => {
    const linha = tr.dataset.linha;
    if (linha) linhasUnicas.add(linha);
  });

  // Preencher o select com essas linhas
  [...linhasUnicas].sort().forEach(linha => {
    const opt = document.createElement('option');
    opt.value = linha;
    opt.textContent = linha;
    selectLinhas.appendChild(opt);
  });

  modal.style.display = 'block';
});

document.getElementById('confirmar-adicao-linha').addEventListener('click', () => {
  const posto = document.getElementById('posto-adicionar').value;
  const linhaSelecionada = document.getElementById('linha-existente').value;

  if (!posto || !linhaSelecionada) {
    alert("Selecione um posto e uma linha.");
    return;
  }

  // Atualizar POSTOS
  const empresaAtual = pegarFiltros().empresa;
  if (!POSTOS[posto]) POSTOS[posto] = [];

  let empresaObj = POSTOS[posto].find(e => e.empresa === empresaAtual);
  if (!empresaObj) {
    empresaObj = { empresa: empresaAtual, linhas: [] };
    POSTOS[posto].push(empresaObj);
  }

  if (!empresaObj.linhas.includes(linhaSelecionada)) {
    empresaObj.linhas.push(linhaSelecionada);
    alert(`Linha ${linhaSelecionada} adicionada ao ${posto}.`);
  } else {
    alert("Linha já existe no posto.");
  }

  document.getElementById('modal-adicionar-linha').style.display = 'none';
});
function atualizarBotaoLote() {
  const selecionadas = document.querySelectorAll('tr.selecionada');
  const btnLote = document.getElementById('btn-justificar-lote');
  if (!btnLote) return;

  btnLote.style.display = selecionadas.length >= 2 ? 'inline-block' : 'none';
}
document.getElementById('btn-justificar-lote').addEventListener('click', async () => {
  const selecionadas = document.querySelectorAll('tr.selecionada');
  if (selecionadas.length === 0) {
    alert("Nenhuma partida selecionada para justificar.");
    return;
  }

  // Abrir modal uma única vez para coletar os dados do motivo e extras
  abrirModal({ linha: 'Lote', horario: 'Múltiplos', empresa: '', inicioProgramado: '', sentido: '' });

  // Salvar com callback modificado
  const btnSalvar = document.getElementById('salvar-justificativa');
  btnSalvar.onclick = async () => {
    const motivo = document.getElementById('motivo').value;
    if (!motivo) return alert('Selecione um motivo.');

    const extras = {};
    for (const input of document.querySelectorAll('#campos-extras input, #campos-extras textarea')) {
      if (input.required && !input.value.trim()) {
        alert(`Preencha o campo obrigatório: ${input.previousElementSibling.textContent}`);
        return;
      }
      extras[input.name] = input.value.trim();
      // Limpa seleções após justificar em lote
document.querySelectorAll('tr.selecionada').forEach(tr => tr.classList.remove('selecionada'));
document.getElementById('btn-justificar-lote').style.display = 'none';
    }

    try {
      for (const tr of selecionadas) {
        const linha = tr.dataset.linha;
        const inicioProgramado = tr.dataset.inicioprogramado;
        const sentido = tr.dataset.sentido;
        const horario = tr.children[2].textContent;

        const empresa = getEmailEmpresaPorLinha(linha);

        const novaJustificativa = {
          linha,
          inicioProgramado,
          sentido,
          horario,
          empresa,
          motivo,
          extras,
          dataJustificativa: new Date().toISOString(),
          userEmail: auth.currentUser.email
        };

        await db.collection('justificativas').add(novaJustificativa);
      }

      exibirAvisoPrincipal('Justificativas em lote salvas com sucesso!');
      fecharModal();
      carregarPartidas(pegarFiltros());
      carregarJustificadasSidebar(pegarFiltros().data);
    } catch (e) {
      alert('Erro ao salvar justificativas em lote: ' + e.message);
    }
  };
});




function exportarPendenciasParaExcel() {
  if (!todasPartidas.length) {
    exibirAvisoPrincipal('Nenhuma pendência para exportar.');
    return;
  }

  const dadosExportar = todasPartidas.map(v => {
    const veiculo = v.veiculo || '';
    const inicioRealizado = v.inicioRealizado;
    const fimRealizado = v.fimRealizado;

    let status = '';
    if (!veiculo.trim()) {
      status = 'Sem Veículo';
    } else {
      const partes = [];
      if (!inicioRealizado) partes.push('Sem Início');
      if (!fimRealizado) partes.push('Sem Término');
      status = partes.join(' + ');
    }

    return {
      Linha: v.linha,
      Sentido: v.sentido === 'I' ? 'Ida' : v.sentido === 'V' ? 'Volta' : v.sentido || '',
      Saída_Programada: v.inicioProgramado?.split(" ")[1] || '',
      Chegada_Programada: v.fimProgramado?.split(" ")[1] || '',
      Tabela: v.tabela || '',
      Veículo: veiculo,
      Status: status
    };
  });

  const ws = XLSX.utils.json_to_sheet(dadosExportar);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Pendências");

  const data = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `pendencias_${data}.xlsx`);
}


async function exportarPendenciasParaExcel() {
  const dataFiltroISO = document.getElementById('filtro-data').value;
  if (!dataFiltroISO) {
    exibirAvisoPrincipal('Selecione uma data para exportar.');
    return;
  }

  const dataFormatada = dataFiltroISO.split('-').reverse().join('/');
  const postosValidos = ['Posto 01', 'Posto 02', 'Posto 03', 'Posto 04', 'Posto 05', 'Posto 06'];
  const pendenciasPorPosto = {};

  // Carregar justificativas da data para ignorar na exportação
  const justificadasSnapshot = await db.collection('justificativas')
    .where('inicioProgramado', '>=', `${dataFormatada} 00:00`)
    .where('inicioProgramado', '<=', `${dataFormatada} 23:59`)
    .get();

  const justificadasChaves = new Set(justificadasSnapshot.docs.map(doc => {
    const j = doc.data();
    return `${j.linha}_${j.inicioProgramado}_${j.sentido}`;
  }));

  for (const posto of postosValidos) {
    const infoPosto = POSTOS[posto];
    if (!infoPosto) continue;

    let todasViagens = [];

    for (const info of infoPosto) {
      const url = `https://vgproxy.onrender.com/api/viagens?data=${encodeURIComponent(dataFormatada)}&empresa=${encodeURIComponent(info.empresa)}`;
      try {
        const res = await fetch(url);
        const json = await res.json();
        let viagens = json.viagens || [];

        viagens = viagens.filter(v =>
          v.atividade === 'Viagem Normal' &&
          info.linhas.map(l => l === '342TRO' ? '342' : l).includes(v.linha)
        ).map(v => {
if (v.linha === '342' && info.empresa === 'vbsantos@niff.com.br') {
  return { ...v, linha: '342TRO' };
}
          return v;
        });

        todasViagens = todasViagens.concat(viagens);
      } catch (e) {
        console.warn(`Erro ao buscar dados para ${posto}:`, e);
      }
    }

    const agora = new Date();
    const pendencias = todasViagens.filter(v => {
      const veiculo = v.veiculo || '';
      const inicio = v.inicioRealizado;
      const fim = v.fimRealizado;

      if (!v.inicioProgramado || !v.fimProgramado) return false;

      const [d1, h1] = v.inicioProgramado.split(' ');
      const [d2, h2] = v.fimProgramado.split(' ');
      const dtInicio = new Date(d1.split('/').reverse().join('-') + 'T' + h1);
      const dtFim = new Date(d2.split('/').reverse().join('-') + 'T' + h2);

      if (veiculo && (dtInicio > agora || dtFim > agora)) return false;

      const chave = `${v.linha}_${v.inicioProgramado}_${v.sentido}`;
      if (justificadasChaves.has(chave)) return false;

      return !veiculo || !inicio || !fim;
    });

    const dadosPlanilha = pendencias.map(v => {
      const [data] = v.inicioProgramado?.split(" ") || [''];
      const horaInicio = v.inicioProgramado?.split(" ")[1]?.slice(0,5) || '';
      const horaFim = v.fimProgramado?.split(" ")[1]?.slice(0,5) || '';
      const veiculo = v.veiculo || '';

      let status = '';
      if (!veiculo.trim()) {
        status = 'Sem Veículo';
      } else {
        const partes = [];
        if (!v.inicioRealizado) partes.push('Sem Início');
        if (!v.fimRealizado) partes.push('Sem Término');
        status = partes.join(' + ');
      }

      return {
        Data: data,
        Linha: v.linha,
        Sentido: v.sentido === 'I' ? 'Ida' : v.sentido === 'V' ? 'Volta' : v.sentido || '',
        Saída_Programada: horaInicio,
        Chegada_Programada: horaFim,
        Tabela: v.tabela || '',
        Veículo: veiculo,
        Status: status
      };
    });

    if (dadosPlanilha.length) {
      pendenciasPorPosto[posto] = dadosPlanilha;
    }
  }

  const wb = XLSX.utils.book_new();
  const encontrados = Object.entries(pendenciasPorPosto);

  if (!encontrados.length) {
    exibirAvisoPrincipal('Nenhuma pendência encontrada nos Postos 01 a 06 para esta data.');
    return;
  }

  encontrados.forEach(([posto, dados]) => {
    const ws = XLSX.utils.json_to_sheet(dados);
    XLSX.utils.book_append_sheet(wb, ws, posto);
  });

  XLSX.writeFile(wb, `pendencias_filtradas_${dataFiltroISO}.xlsx`);
}
