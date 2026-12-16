/**
 * Universitários 2027 · envio de fotos para o Google Drive
 * Recebe as fotos enviadas pelo site e salva em "Atividades SR/<atividade>",
 * com o nome <Atividade><MM> (Visita03, Visita03_2, Visita03_3…).
 *
 * Publicar: Implantar > Nova implantação > App da Web
 *   Executar como: Eu  ·  Quem pode acessar: Qualquer pessoa
 * Depois cole a URL da implantação no site (aba Pessoas e contatos > Envio de fotos).
 */
const CHAVE = 'COLE_AQUI_A_CHAVE_DO_SITE'; // a mesma do ?k= do link

const PASTAS = {
  'palestra':                   ['1Y2AUf8GbSxuTBG3ZBO0IIPJswId_3zUy', 'Palestra'],
  'tertulia':                   ['1FcJOfW-wgb_CLqYdlklVwWCwGyXuCep1', 'Tertulia'],
  'cinedebate':                 ['1MrxvSKFdmEB7I0Gq_7wYQxysjb4G3q5Q', 'Cinedebate'],
  'visita':                     ['1JPeQzH73OzE2WofoLsjJf7e0b-mbDhXU', 'Visita'],
  'excursoes':                  ['1YRGq0cWcY_smq63b2_ulTeK7XyD27MNw', 'Excursao'],
  'meditacao':                  ['1r33WuGzbRP4D9vmwtdDDSb-iK7M5YfWp', 'Meditacao'],
  'recolhimento-universitaria': ['1sp7lpfIISXR1FN87eMToH4LxYfvkObbn', 'RecolhimentoUniv'],
  'recolhimento-ceac':          ['1whl-i6c8iasmBSwP-AVmmWLVC1V7mBKM', 'RecolhimentoCEAC']
};

const TIPOS = {'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/heic': '.heic', 'image/gif': '.gif'};

function doPost(e) {
  try {
    const r = JSON.parse(e.postData.contents);
    if (r.k !== CHAVE) return saida({ok: false, erro: 'Chave inválida'});
    const p = PASTAS[r.atividade];
    if (!p) return saida({ok: false, erro: 'Atividade sem pasta'});
    if (!/^\d{4}-\d{2}$/.test(r.mes || '')) return saida({ok: false, erro: 'Mês inválido'});
    const ext = TIPOS[r.tipo];
    if (!ext) return saida({ok: false, erro: 'Envie apenas fotos'});
    const bytes = Utilities.base64Decode(r.dados);
    if (bytes.length > 15 * 1024 * 1024) return saida({ok: false, erro: 'Foto grande demais'});

    const pasta = DriveApp.getFolderById(p[0]);
    const lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      const base = p[1] + r.mes.slice(5); // ex.: Visita03
      const usados = {};
      const it = pasta.getFiles();
      while (it.hasNext()) usados[it.next().getName().replace(/\.[^.]+$/, '')] = 1;
      let nome = base, n = 1;
      while (usados[nome]) nome = base + '_' + (++n);
      const f = pasta.createFile(Utilities.newBlob(bytes, r.tipo, nome + ext));
      f.setDescription('Enviada pelo site' + (r.autor ? ' por ' + String(r.autor).slice(0, 60) : '') +
                       (r.data ? ' · ' + String(r.data).slice(0, 10) : ''));
      return saida({ok: true, nome: f.getName(), url: f.getUrl()});
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return saida({ok: false, erro: String(err && err.message || err)});
  }
}

function doGet() {
  return saida({ok: true, servico: 'Fotos Atividades SR'});
}

function saida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
