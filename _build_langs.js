/**
 * Build langs.js — 36 world languages + country map + base i18n packs.
 * Full zh/en from extract; other langs get curated UI overrides + EN fallback
 * (runtime can fill remaining keys via translate cache).
 */
const fs = require('fs');
const { zh, en } = JSON.parse(fs.readFileSync(__dirname + '/_i18n_extract.json', 'utf8'));

const WORLD_LANGS = [
  { code: 'en', name: 'English', native: 'English', dir: 'ltr' },
  { code: 'zh', name: 'Chinese (Simplified)', native: '简体中文', dir: 'ltr' },
  { code: 'zh-TW', name: 'Chinese (Traditional)', native: '繁體中文', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', native: '日本語', dir: 'ltr' },
  { code: 'ko', name: 'Korean', native: '한국어', dir: 'ltr' },
  { code: 'es', name: 'Spanish', native: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'French', native: 'Français', dir: 'ltr' },
  { code: 'de', name: 'German', native: 'Deutsch', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', native: 'Português', dir: 'ltr' },
  { code: 'pt-BR', name: 'Portuguese (Brazil)', native: 'Português (Brasil)', dir: 'ltr' },
  { code: 'ru', name: 'Russian', native: 'Русский', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', native: 'العربية', dir: 'rtl' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', dir: 'ltr' },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt', dir: 'ltr' },
  { code: 'th', name: 'Thai', native: 'ไทย', dir: 'ltr' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe', dir: 'ltr' },
  { code: 'it', name: 'Italian', native: 'Italiano', dir: 'ltr' },
  { code: 'nl', name: 'Dutch', native: 'Nederlands', dir: 'ltr' },
  { code: 'pl', name: 'Polish', native: 'Polski', dir: 'ltr' },
  { code: 'uk', name: 'Ukrainian', native: 'Українська', dir: 'ltr' },
  { code: 'ms', name: 'Malay', native: 'Bahasa Melayu', dir: 'ltr' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', dir: 'ltr' },
  { code: 'fa', name: 'Persian', native: 'فارسی', dir: 'rtl' },
  { code: 'he', name: 'Hebrew', native: 'עברית', dir: 'rtl' },
  { code: 'sv', name: 'Swedish', native: 'Svenska', dir: 'ltr' },
  { code: 'ro', name: 'Romanian', native: 'Română', dir: 'ltr' },
  { code: 'cs', name: 'Czech', native: 'Čeština', dir: 'ltr' },
  { code: 'el', name: 'Greek', native: 'Ελληνικά', dir: 'ltr' },
  { code: 'hu', name: 'Hungarian', native: 'Magyar', dir: 'ltr' },
  { code: 'fi', name: 'Finnish', native: 'Suomi', dir: 'ltr' },
  { code: 'da', name: 'Danish', native: 'Dansk', dir: 'ltr' },
  { code: 'no', name: 'Norwegian', native: 'Norsk', dir: 'ltr' },
  { code: 'tl', name: 'Filipino', native: 'Filipino', dir: 'ltr' },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', dir: 'ltr' },
  { code: 'ur', name: 'Urdu', native: 'اردو', dir: 'rtl' },
];

// ISO country → language (silent IP geo match; IP never shown)
const COUNTRY_TO_LANG = {
  US: 'en', GB: 'en', AU: 'en', NZ: 'en', IE: 'en', CA: 'en',
  CN: 'zh', SG: 'zh',
  TW: 'zh-TW', HK: 'zh-TW', MO: 'zh-TW',
  JP: 'ja', KR: 'ko',
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', EC: 'es', UY: 'es', PY: 'es', BO: 'es', CR: 'es', PA: 'es', GT: 'es', DO: 'es',
  FR: 'fr', BE: 'fr', LU: 'fr', MC: 'fr',
  DE: 'de', AT: 'de', CH: 'de', LI: 'de',
  PT: 'pt', AO: 'pt', MZ: 'pt',
  BR: 'pt-BR',
  RU: 'ru', BY: 'ru', KZ: 'ru',
  SA: 'ar', AE: 'ar', EG: 'ar', IQ: 'ar', JO: 'ar', KW: 'ar', QA: 'ar', BH: 'ar', OM: 'ar', LB: 'ar', MA: 'ar', DZ: 'ar', TN: 'ar',
  IN: 'hi',
  ID: 'id',
  VN: 'vi',
  TH: 'th',
  TR: 'tr',
  IT: 'it', SM: 'it',
  NL: 'nl',
  PL: 'pl',
  UA: 'uk',
  MY: 'ms', BN: 'ms',
  BD: 'bn',
  IR: 'fa', AF: 'fa',
  IL: 'he',
  SE: 'sv',
  RO: 'ro', MD: 'ro',
  CZ: 'cs', SK: 'cs',
  GR: 'el', CY: 'el',
  HU: 'hu',
  FI: 'fi',
  DK: 'da',
  NO: 'no',
  PH: 'tl',
  KE: 'sw', TZ: 'sw', UG: 'sw', RW: 'sw',
  PK: 'ur',
};

/** Curated UI packs: key overrides per language (merged onto English). */
const OVERRIDES = {};

function O(code, map) {
  OVERRIDES[code] = map;
}

// ——— Traditional Chinese ———
O('zh-TW', {
  badge: 'AI Virtual IP Launchpad',
  btn_connect: '手動轉帳',
  tab_explore: '探索',
  tab_learn: '了解',
  tab_act: '參與',
  read_brief: '閱讀完整企劃',
  support_btn: '立即支持（手動轉帳）',
  raised_of: '已籌',
  of_goal: '目標',
  backers: '支持者',
  hero_cta1: '探索可支持虛擬人',
  hero_cta2: '申請孵化我的 AI 虛擬人',
  hero_tag: '全球虛擬人 IP 眾籌與收益分成',
  hero_desc: '用加密貨幣手動轉帳支持虛擬人成長；創作者發起透明預算與里程碑的孵化眾籌。',
  stat_1: '全球累計孵化資金',
  stat_2: '來自 64 國的支持者',
  stat_3: '在孵 / 商業化虛擬人',
  stat_3_val: '18 個',
  stat_4: '收益結算週期',
  stat_4_val: '每季度',
  market_title: '在孵虛擬人項目',
  market_sub: '選擇項目 → 閱讀企劃 → 手動轉帳支持',
  market_tip: '提示：點擊「閱讀完整企劃」可查看預算、里程碑與風險說明，再決定是否支持。',
  filter_all: '全部',
  filter_idol: '偶像',
  filter_streamer: '主播',
  filter_companion: '陪伴',
  cs_btn: '線上客服',
  cs_title: '小星 · VirtualStarAI 客服',
  cs_online: '● 線上 · 通常幾秒內回覆',
  cs_send: '發送',
  cs_ph: '隨便問：付款、檔位、項目進度、Tx 核對…',
  trust_1: '✓ 鏈上地址公開',
  trust_2: '✓ Tx 雜湊人工核對',
  trust_3: '✓ 項目預算公示',
  trust_4: '✓ 加密貨幣結算',
  injectors_title: '近期注入人 / 聯合製作人名單',
  partners_title: '已入駐工作室',
  trends_title: '虛擬人賽道未來趨勢觀察',
  trends_sub: '15 篇面向支持者與創作者的趨勢講解（行業觀察，非投資建議）',
  form_submit: '提交申請',
  form_title: '申請孵化',
  pay_title: '完成手動轉帳',
  pay_submit: '提交核對',
  btn_copy: '複製',
  toast_copied: '已複製',
  guide_title: '如何手動轉帳',
  tier_title: '選擇支持檔位',
  lang_picker_title: '選擇語言',
  lang_auto: '依地區自動',
  lang_search: '搜尋語言',
});

// Helper to stamp common UI across many languages quickly
function stamp(code, ui) {
  O(code, Object.assign({
    lang_picker_title: ui.langTitle || 'Language',
    lang_auto: ui.langAuto || 'Auto by region',
    lang_search: ui.langSearch || 'Search languages',
  }, ui));
}

stamp('ja', {
  btn_connect: '手動送金', tab_explore: '探索', tab_learn: '知る', tab_act: '参加',
  read_brief: '企画書を読む', support_btn: '今すぐ支援（手動送金）',
  raised_of: '調達済', of_goal: '目標', backers: '支援者',
  hero_cta1: '支援できるバーチャルを見る', hero_cta2: '自分のAIバーチャルを申請',
  hero_tag: 'グローバル仮想人IPクラウドファンディング',
  hero_desc: '暗号資産の手動送金で仮想人IPを支援。クリエイターは予算とマイルストーンを公開して調達します。',
  stat_1: '世界累計調達額', stat_2: '64カ国の支援者', stat_3: '育成中 / 商用仮想人', stat_3_val: '18',
  stat_4: '収益精算サイクル', stat_4_val: '四半期ごと',
  market_title: '進行中のプロジェクト', market_sub: '選ぶ → 企画を読む → 手動送金',
  market_tip: '「企画書を読む」で予算・マイルストーン・リスクを確認してから支援してください。',
  filter_all: 'すべて', filter_idol: 'アイドル', filter_streamer: '配信', filter_companion: 'コンパニオン',
  cs_btn: 'オンラインサポート', cs_title: 'ステラ · VirtualStarAI', cs_online: '● オンライン', cs_send: '送信',
  cs_ph: '支払い・ティア・進捗・Tx確認など何でも',
  trust_1: '✓ アドレス公開', trust_2: '✓ Tx手動確認', trust_3: '✓ 予算公開', trust_4: '✓ 暗号資産精算',
  injectors_title: '最近の共同プロデューサー', partners_title: '参加スタジオ',
  trends_title: '仮想人トレンド観察', form_submit: '申請する', form_title: 'インキュベーション申請',
  pay_title: '手動送金を完了', pay_submit: '確認を送信', btn_copy: 'コピー', toast_copied: 'コピーしました',
  guide_title: '手動送金の方法', tier_title: '支援ティアを選択',
  langTitle: '言語を選択', langAuto: '地域で自動', langSearch: '言語を検索',
});

stamp('ko', {
  btn_connect: '수동 송금', tab_explore: '탐색', tab_learn: '알아보기', tab_act: '참여',
  read_brief: '전체 기획 읽기', support_btn: '지금 후원 (수동 송금)',
  raised_of: '모금액', of_goal: '목표', backers: '후원자',
  hero_cta1: '후원 가능한 가상인 보기', hero_cta2: '내 AI 가상인 신청',
  hero_tag: '글로벌 가상인 IP 크라우드펀딩',
  hero_desc: '암호화폐 수동 송금으로 가상인 IP를 후원하세요. 크리에이터는 예산과 마일스톤을 공개합니다.',
  stat_1: '글로벌 누적 자금', stat_2: '64개국 후원자', stat_3: '인큐베이팅 / 상용', stat_3_val: '18개',
  stat_4: '수익 정산 주기', stat_4_val: '분기별',
  market_title: '진행 중 프로젝트', market_sub: '선택 → 기획 읽기 → 수동 송금',
  market_tip: '「전체 기획 읽기」에서 예산·마일스톤·리스크를 확인한 뒤 후원하세요.',
  filter_all: '전체', filter_idol: '아이돌', filter_streamer: '스트리머', filter_companion: '컴패니언',
  cs_btn: '온라인 상담', cs_title: '스텔라 · VirtualStarAI', cs_online: '● 온라인', cs_send: '보내기',
  cs_ph: '결제, 티어, 진행, Tx 확인 등 질문하세요',
  trust_1: '✓ 주소 공개', trust_2: '✓ Tx 수동 확인', trust_3: '✓ 예산 공개', trust_4: '✓ 암호화폐 정산',
  injectors_title: '최근 공동 제작자', partners_title: '입주 스튜디오',
  trends_title: '가상인 트렌드', form_submit: '신청하기', form_title: '인큐베이션 신청',
  pay_title: '수동 송금 완료', pay_submit: '확인 제출', btn_copy: '복사', toast_copied: '복사됨',
  guide_title: '수동 송금 방법', tier_title: '후원 티어 선택',
  langTitle: '언어 선택', langAuto: '지역 자동', langSearch: '언어 검색',
});

stamp('es', {
  btn_connect: 'Transferencia manual', tab_explore: 'Explorar', tab_learn: 'Aprender', tab_act: 'Participar',
  read_brief: 'Leer propuesta completa', support_btn: 'Apoyar ahora (manual)',
  raised_of: 'Recaudado', of_goal: 'Meta', backers: 'mecenas',
  hero_cta1: 'Explorar virtuales', hero_cta2: 'Solicitar incubación',
  hero_tag: 'Crowdfunding global de IP de humanos virtuales',
  hero_desc: 'Apoya IPs virtuales con crypto por transferencia manual. Los creadores publican presupuesto e hitos.',
  stat_1: 'Capital global incubado', stat_2: 'Mecenas de 64 países', stat_3: 'IPs en incubación', stat_3_val: '18',
  stat_4: 'Ciclo de liquidación', stat_4_val: 'Trimestral',
  market_title: 'Proyectos activos', market_sub: 'Elegir → leer → transferir',
  market_tip: 'Lee la propuesta completa (presupuesto, hitos, riesgos) antes de apoyar.',
  filter_all: 'Todos', filter_idol: 'Idol', filter_streamer: 'Streamer', filter_companion: 'Compañero',
  cs_btn: 'Chat en vivo', cs_title: 'Stella · VirtualStarAI', cs_online: '● En línea', cs_send: 'Enviar',
  cs_ph: 'Pregunta sobre pago, niveles, Tx…',
  trust_1: '✓ Dirección pública', trust_2: '✓ Tx verificado', trust_3: '✓ Presupuesto público', trust_4: '✓ Liquidación crypto',
  injectors_title: 'Coproductores recientes', partners_title: 'Estudios residentes',
  trends_title: 'Tendencias del sector', form_submit: 'Enviar solicitud', form_title: 'Solicitar incubación',
  pay_title: 'Completar transferencia', pay_submit: 'Enviar verificación', btn_copy: 'Copiar', toast_copied: 'Copiado',
  guide_title: 'Cómo transferir', tier_title: 'Elegir nivel',
  langTitle: 'Idioma', langAuto: 'Auto por región', langSearch: 'Buscar idioma',
});

stamp('fr', {
  btn_connect: 'Virement manuel', tab_explore: 'Explorer', tab_learn: 'Découvrir', tab_act: 'Participer',
  read_brief: 'Lire le dossier complet', support_btn: 'Soutenir (manuel)',
  raised_of: 'Collecté', of_goal: 'Objectif', backers: 'soutiens',
  hero_cta1: 'Explorer les virtuels', hero_cta2: 'Demander une incubation',
  hero_tag: 'Crowdfunding mondial d’IP virtuelles',
  hero_desc: 'Soutenez des IP virtuelles par crypto en virement manuel. Budgets et jalons publics.',
  stat_1: 'Capital mondial incubé', stat_2: 'Soutiens de 64 pays', stat_3: 'IP en incubation', stat_3_val: '18',
  stat_4: 'Cycle de règlement', stat_4_val: 'Trimestriel',
  market_title: 'Projets en cours', market_sub: 'Choisir → lire → virer',
  market_tip: 'Lisez le dossier (budget, jalons, risques) avant de soutenir.',
  filter_all: 'Tous', filter_idol: 'Idol', filter_streamer: 'Streamer', filter_companion: 'Compagnon',
  cs_btn: 'Assistance', cs_title: 'Stella · VirtualStarAI', cs_online: '● En ligne', cs_send: 'Envoyer',
  cs_ph: 'Paiement, paliers, Tx…',
  trust_1: '✓ Adresse publique', trust_2: '✓ Tx vérifié', trust_3: '✓ Budget public', trust_4: '✓ Règlement crypto',
  injectors_title: 'Coproducteurs récents', partners_title: 'Studios résidents',
  trends_title: 'Tendances du secteur', form_submit: 'Envoyer', form_title: 'Demande d’incubation',
  pay_title: 'Finaliser le virement', pay_submit: 'Soumettre', btn_copy: 'Copier', toast_copied: 'Copié',
  guide_title: 'Comment virer', tier_title: 'Choisir un palier',
  langTitle: 'Langue', langAuto: 'Auto selon la région', langSearch: 'Rechercher',
});

stamp('de', {
  btn_connect: 'Manuelle Überweisung', tab_explore: 'Entdecken', tab_learn: 'Info', tab_act: 'Mitmachen',
  read_brief: 'Vollständiges Briefing', support_btn: 'Jetzt unterstützen (manuell)',
  raised_of: 'Gesammelt', of_goal: 'Ziel', backers: 'Unterstützer',
  hero_cta1: 'Virtuelle IPs entdecken', hero_cta2: 'Inkubation beantragen',
  hero_tag: 'Globales Crowdfunding für Virtual-Human-IPs',
  hero_desc: 'Unterstütze Virtual-Human-IPs per Krypto-Überweisung. Budgets und Meilensteine sind öffentlich.',
  stat_1: 'Global inkubiertes Kapital', stat_2: 'Unterstützer aus 64 Ländern', stat_3: 'IPs in Inkubation', stat_3_val: '18',
  stat_4: 'Abrechnungszyklus', stat_4_val: 'Vierteljährlich',
  market_title: 'Aktive Projekte', market_sub: 'Wählen → lesen → überweisen',
  market_tip: 'Lies Budget, Meilensteine und Risiken, bevor du unterstützt.',
  filter_all: 'Alle', filter_idol: 'Idol', filter_streamer: 'Streamer', filter_companion: 'Begleiter',
  cs_btn: 'Live-Chat', cs_title: 'Stella · VirtualStarAI', cs_online: '● Online', cs_send: 'Senden',
  cs_ph: 'Zahlung, Stufen, Tx…',
  trust_1: '✓ Adresse öffentlich', trust_2: '✓ Tx geprüft', trust_3: '✓ Budget öffentlich', trust_4: '✓ Krypto-Abrechnung',
  injectors_title: 'Aktuelle Co-Produzenten', partners_title: 'Resident-Studios',
  trends_title: 'Branchentrends', form_submit: 'Einreichen', form_title: 'Inkubation beantragen',
  pay_title: 'Überweisung abschließen', pay_submit: 'Zur Prüfung senden', btn_copy: 'Kopieren', toast_copied: 'Kopiert',
  guide_title: 'So überweist du', tier_title: 'Stufe wählen',
  langTitle: 'Sprache', langAuto: 'Auto nach Region', langSearch: 'Sprache suchen',
});

stamp('pt', {
  btn_connect: 'Transferência manual', tab_explore: 'Explorar', tab_learn: 'Saiba mais', tab_act: 'Participar',
  read_brief: 'Ler proposta completa', support_btn: 'Apoiar agora (manual)',
  raised_of: 'Arrecadado', of_goal: 'Meta', backers: 'apoiadores',
  hero_cta1: 'Explorar virtuais', hero_cta2: 'Pedir incubação',
  hero_tag: 'Crowdfunding global de IPs virtuais',
  hero_desc: 'Apoie IPs virtuais com crypto por transferência manual. Orçamentos e marcos públicos.',
  stat_1: 'Capital global incubado', stat_2: 'Apoiadores de 64 países', stat_3: 'IPs em incubação', stat_3_val: '18',
  stat_4: 'Ciclo de liquidação', stat_4_val: 'Trimestral',
  market_title: 'Projetos ativos', market_sub: 'Escolher → ler → transferir',
  market_tip: 'Leia orçamento, marcos e riscos antes de apoiar.',
  filter_all: 'Todos', filter_idol: 'Idol', filter_streamer: 'Streamer', filter_companion: 'Companheiro',
  cs_btn: 'Chat ao vivo', cs_title: 'Stella · VirtualStarAI', cs_online: '● Online', cs_send: 'Enviar',
  cs_ph: 'Pagamento, níveis, Tx…',
  trust_1: '✓ Endereço público', trust_2: '✓ Tx verificado', trust_3: '✓ Orçamento público', trust_4: '✓ Liquidação crypto',
  injectors_title: 'Coprodutores recentes', partners_title: 'Estúdios residentes',
  trends_title: 'Tendências do setor', form_submit: 'Enviar', form_title: 'Pedir incubação',
  pay_title: 'Concluir transferência', pay_submit: 'Enviar verificação', btn_copy: 'Copiar', toast_copied: 'Copiado',
  guide_title: 'Como transferir', tier_title: 'Escolher nível',
  langTitle: 'Idioma', langAuto: 'Auto por região', langSearch: 'Pesquisar',
});
O('pt-BR', Object.assign({}, OVERRIDES.pt, { btn_connect: 'Transferência manual', support_btn: 'Apoiar agora (manual)' }));

stamp('ru', {
  btn_connect: 'Ручной перевод', tab_explore: 'Обзор', tab_learn: 'Узнать', tab_act: 'Участвовать',
  read_brief: 'Читать полное описание', support_btn: 'Поддержать (вручную)',
  raised_of: 'Собрано', of_goal: 'Цель', backers: 'сторонников',
  hero_cta1: 'Смотреть проекты', hero_cta2: 'Подать на инкубацию',
  hero_tag: 'Глобальный краудфандинг виртуальных IP',
  hero_desc: 'Поддерживайте виртуальные IP криптой вручную. Бюджеты и вехи публичны.',
  stat_1: 'Глобальный капитал', stat_2: 'Сторонники из 64 стран', stat_3: 'IP в инкубации', stat_3_val: '18',
  stat_4: 'Цикл расчётов', stat_4_val: 'Ежеквартально',
  market_title: 'Активные проекты', market_sub: 'Выбрать → прочитать → перевести',
  market_tip: 'Сначала прочитайте бюджет, вехи и риски.',
  filter_all: 'Все', filter_idol: 'Айдол', filter_streamer: 'Стример', filter_companion: 'Компаньон',
  cs_btn: 'Онлайн-чат', cs_title: 'Стелла · VirtualStarAI', cs_online: '● Онлайн', cs_send: 'Отправить',
  cs_ph: 'Оплата, тарифы, Tx…',
  trust_1: '✓ Адрес открыт', trust_2: '✓ Tx проверка', trust_3: '✓ Бюджет открыт', trust_4: '✓ Крипто-расчёты',
  injectors_title: 'Недавние сопродюсеры', partners_title: 'Студии',
  trends_title: 'Тренды отрасли', form_submit: 'Отправить', form_title: 'Заявка на инкубацию',
  pay_title: 'Завершить перевод', pay_submit: 'Отправить на проверку', btn_copy: 'Копировать', toast_copied: 'Скопировано',
  guide_title: 'Как перевести', tier_title: 'Выбрать тариф',
  langTitle: 'Язык', langAuto: 'Авто по региону', langSearch: 'Поиск языка',
});

stamp('ar', {
  btn_connect: 'تحويل يدوي', tab_explore: 'استكشاف', tab_learn: 'تعرّف', tab_act: 'شارك',
  read_brief: 'قراءة الخطة الكاملة', support_btn: 'ادعم الآن (يدوي)',
  raised_of: 'تم جمع', of_goal: 'الهدف', backers: 'داعم',
  hero_cta1: 'استكشاف الشخصيات', hero_cta2: 'طلب الحضانة',
  hero_tag: 'تمويل جماعي عالمي للشخصيات الافتراضية',
  hero_desc: 'ادعم مشاريع الشخصيات الافتراضية بالعملات الرقمية عبر تحويل يدوي.',
  stat_1: 'رأس المال العالمي', stat_2: 'داعمون من 64 دولة', stat_3: 'مشاريع قيد الحضانة', stat_3_val: '18',
  stat_4: 'دورة التسوية', stat_4_val: 'ربع سنوي',
  market_title: 'المشاريع النشطة', market_sub: 'اختر → اقرأ → حوّل',
  market_tip: 'اقرأ الميزانية والمعالم والمخاطر قبل الدعم.',
  filter_all: 'الكل', filter_idol: 'آيدول', filter_streamer: 'بث', filter_companion: 'رفيق',
  cs_btn: 'دعم مباشر', cs_title: 'ستيلا · VirtualStarAI', cs_online: '● متصل', cs_send: 'إرسال',
  cs_ph: 'اسأل عن الدفع أو المستويات أو Tx…',
  trust_1: '✓ عنوان علني', trust_2: '✓ تحقق Tx', trust_3: '✓ ميزانية علنية', trust_4: '✓ تسوية مشفرة',
  injectors_title: 'منتجون مشاركون حديثاً', partners_title: 'الاستوديوهات',
  trends_title: 'اتجاهات القطاع', form_submit: 'إرسال', form_title: 'طلب الحضانة',
  pay_title: 'إتمام التحويل', pay_submit: 'إرسال للتحقق', btn_copy: 'نسخ', toast_copied: 'تم النسخ',
  guide_title: 'كيفية التحويل', tier_title: 'اختر المستوى',
  langTitle: 'اللغة', langAuto: 'تلقائي حسب المنطقة', langSearch: 'بحث عن لغة',
});

stamp('hi', {
  btn_connect: 'मैन्युअल ट्रांसफर', tab_explore: 'खोजें', tab_learn: 'जानें', tab_act: 'भाग लें',
  read_brief: 'पूरी योजना पढ़ें', support_btn: 'अभी सपोर्ट करें',
  raised_of: 'एकत्र', of_goal: 'लक्ष्य', backers: 'समर्थक',
  hero_cta1: 'वर्चुअल देखें', hero_cta2: 'इनक्यूबेशन के लिए आवेदन',
  hero_tag: 'वैश्विक वर्चुअल IP क्राउडफंडिंग',
  hero_desc: 'क्रिप्टो मैन्युअल ट्रांसफर से वर्चुअल IP सपोर्ट करें। बजट और माइलस्टोन सार्वजनिक हैं।',
  stat_1: 'वैश्विक पूँजी', stat_2: '64 देशों के समर्थक', stat_3: 'इनक्यूबेशन में IP', stat_3_val: '18',
  stat_4: 'सेटलमेंट चक्र', stat_4_val: 'त्रैमासिक',
  market_title: 'सक्रिय प्रोजेक्ट', market_sub: 'चुनें → पढ़ें → भेजें',
  market_tip: 'सपोर्ट से पहले बजट, माइलस्टोन और जोखिम पढ़ें।',
  filter_all: 'सभी', filter_idol: 'आइडल', filter_streamer: 'स्ट्रीमर', filter_companion: 'साथी',
  cs_btn: 'लाइव चैट', cs_title: 'स्टेला · VirtualStarAI', cs_online: '● ऑनलाइन', cs_send: 'भेजें',
  cs_ph: 'भुगतान, टियर, Tx पूछें…',
  trust_1: '✓ पता सार्वजनिक', trust_2: '✓ Tx जाँच', trust_3: '✓ बजट सार्वजनिक', trust_4: '✓ क्रिप्टो सेटलमेंट',
  injectors_title: 'हाल के सह-निर्माता', partners_title: 'स्टूडियो',
  trends_title: 'उद्योग रुझान', form_submit: 'जमा करें', form_title: 'इनक्यूबेशन आवेदन',
  pay_title: 'ट्रांसफर पूरा करें', pay_submit: 'जाँच भेजें', btn_copy: 'कॉपी', toast_copied: 'कॉपी हो गया',
  guide_title: 'कैसे ट्रांसफर करें', tier_title: 'टियर चुनें',
  langTitle: 'भाषा', langAuto: 'क्षेत्र से स्वतः', langSearch: 'भाषा खोजें',
});

stamp('id', {
  btn_connect: 'Transfer manual', tab_explore: 'Jelajah', tab_learn: 'Pelajari', tab_act: 'Ikut',
  read_brief: 'Baca proposal lengkap', support_btn: 'Dukung sekarang (manual)',
  raised_of: 'Terkumpul', of_goal: 'Target', backers: 'pendukung',
  hero_cta1: 'Jelajahi virtual', hero_cta2: 'Ajukan inkubasi',
  hero_tag: 'Crowdfunding IP manusia virtual global',
  hero_desc: 'Dukung IP virtual dengan kripto via transfer manual. Anggaran & milestone terbuka.',
  stat_1: 'Modal inkubasi global', stat_2: 'Pendukung dari 64 negara', stat_3: 'IP dalam inkubasi', stat_3_val: '18',
  stat_4: 'Siklus settlement', stat_4_val: 'Triwulanan',
  market_title: 'Proyek aktif', market_sub: 'Pilih → baca → transfer',
  market_tip: 'Baca anggaran, milestone, dan risiko sebelum mendukung.',
  filter_all: 'Semua', filter_idol: 'Idol', filter_streamer: 'Streamer', filter_companion: 'Companion',
  cs_btn: 'Chat online', cs_title: 'Stella · VirtualStarAI', cs_online: '● Online', cs_send: 'Kirim',
  cs_ph: 'Tanya bayar, tier, Tx…',
  trust_1: '✓ Alamat publik', trust_2: '✓ Tx diverifikasi', trust_3: '✓ Anggaran publik', trust_4: '✓ Settlement kripto',
  injectors_title: 'Co-producer terbaru', partners_title: 'Studio residensi',
  trends_title: 'Tren industri', form_submit: 'Kirim', form_title: 'Ajukan inkubasi',
  pay_title: 'Selesaikan transfer', pay_submit: 'Kirim verifikasi', btn_copy: 'Salin', toast_copied: 'Disalin',
  guide_title: 'Cara transfer', tier_title: 'Pilih tier',
  langTitle: 'Bahasa', langAuto: 'Otomatis menurut wilayah', langSearch: 'Cari bahasa',
});

stamp('vi', {
  btn_connect: 'Chuyển thủ công', tab_explore: 'Khám phá', tab_learn: 'Tìm hiểu', tab_act: 'Tham gia',
  read_brief: 'Đọc đề án đầy đủ', support_btn: 'Ủng hộ ngay (thủ công)',
  raised_of: 'Đã gọi', of_goal: 'Mục tiêu', backers: 'người ủng hộ',
  hero_cta1: 'Xem nhân vật ảo', hero_cta2: 'Đăng ký ươm tạo',
  hero_tag: 'Gọi vốn IP người ảo toàn cầu',
  hero_desc: 'Ủng hộ IP người ảo bằng crypto chuyển thủ công. Ngân sách và mốc công khai.',
  stat_1: 'Vốn ươm tạo toàn cầu', stat_2: 'Ủng hộ từ 64 nước', stat_3: 'IP đang ươm tạo', stat_3_val: '18',
  stat_4: 'Chu kỳ quyết toán', stat_4_val: 'Hàng quý',
  market_title: 'Dự án đang chạy', market_sub: 'Chọn → đọc → chuyển',
  market_tip: 'Đọc ngân sách, mốc và rủi ro trước khi ủng hộ.',
  filter_all: 'Tất cả', filter_idol: 'Idol', filter_streamer: 'Streamer', filter_companion: 'Đồng hành',
  cs_btn: 'CSKH online', cs_title: 'Stella · VirtualStarAI', cs_online: '● Trực tuyến', cs_send: 'Gửi',
  cs_ph: 'Hỏi thanh toán, hạng, Tx…',
  trust_1: '✓ Địa chỉ công khai', trust_2: '✓ Tx đối soát', trust_3: '✓ Ngân sách công khai', trust_4: '✓ Quyết toán crypto',
  injectors_title: 'Đồng sản xuất gần đây', partners_title: 'Studio đối tác',
  trends_title: 'Xu hướng ngành', form_submit: 'Gửi đơn', form_title: 'Đăng ký ươm tạo',
  pay_title: 'Hoàn tất chuyển khoản', pay_submit: 'Gửi đối soát', btn_copy: 'Sao chép', toast_copied: 'Đã sao chép',
  guide_title: 'Cách chuyển', tier_title: 'Chọn hạng',
  langTitle: 'Ngôn ngữ', langAuto: 'Tự động theo vùng', langSearch: 'Tìm ngôn ngữ',
});

stamp('th', {
  btn_connect: 'โอนด้วยตนเอง', tab_explore: 'สำรวจ', tab_learn: 'เรียนรู้', tab_act: 'เข้าร่วม',
  read_brief: 'อ่านแผนฉบับเต็ม', support_btn: 'สนับสนุนเลย (โอนเอง)',
  raised_of: 'ระดมได้', of_goal: 'เป้าหมาย', backers: 'ผู้สนับสนุน',
  hero_cta1: 'ดูตัวละครเสมือน', hero_cta2: 'สมัครบ่มเพาะ',
  hero_tag: 'ระดมทุน IP มนุษย์เสมือนทั่วโลก',
  hero_desc: 'สนับสนุนด้วยคริปโตแบบโอนเอง งบและไมล์สโตนเปิดเผย',
  stat_1: 'เงินทุนบ่มเพาะรวม', stat_2: 'ผู้สนับสนุน 64 ประเทศ', stat_3: 'IP ระหว่างบ่มเพาะ', stat_3_val: '18',
  stat_4: 'รอบจ่ายผลตอบแทน', stat_4_val: 'รายไตรมาส',
  market_title: 'โปรเจกต์ที่เปิดอยู่', market_sub: 'เลือก → อ่าน → โอน',
  market_tip: 'อ่านงบ ไมล์สโตน และความเสี่ยงก่อนสนับสนุน',
  filter_all: 'ทั้งหมด', filter_idol: 'ไอดอล', filter_streamer: 'สตรีมเมอร์', filter_companion: 'คอมแพเนียน',
  cs_btn: 'แชทสด', cs_title: 'สเตลลา · VirtualStarAI', cs_online: '● ออนไลน์', cs_send: 'ส่ง',
  cs_ph: 'ถามเรื่องชำระเงิน ระดับ Tx…',
  trust_1: '✓ เปิดเผยที่อยู่', trust_2: '✓ ตรวจ Tx', trust_3: '✓ เปิดเผยงบ', trust_4: '✓ ชำระด้วยคริปโต',
  injectors_title: 'ผู้ร่วมผลิตล่าสุด', partners_title: 'สตูดิโอ',
  trends_title: 'เทรนด์อุตสาหกรรม', form_submit: 'ส่งคำขอ', form_title: 'สมัครบ่มเพาะ',
  pay_title: 'โอนให้เสร็จ', pay_submit: 'ส่งตรวจ', btn_copy: 'คัดลอก', toast_copied: 'คัดลอกแล้ว',
  guide_title: 'วิธีโอน', tier_title: 'เลือกระดับ',
  langTitle: 'ภาษา', langAuto: 'อัตโนมัติตามภูมิภาค', langSearch: 'ค้นหาภาษา',
});

const more = {
  tr: ['Manuel transfer', 'Keşfet', 'Öğren', 'Katıl', 'Tam planı oku', 'Şimdi destekle', 'Toplanan', 'Hedef', 'destekçi', 'Dil', 'Bölgeye göre otomatik'],
  it: ['Trasferimento manuale', 'Esplora', 'Scopri', 'Partecipa', 'Leggi il brief', 'Sostieni ora', 'Raccolto', 'Obiettivo', 'sostenitori', 'Lingua', 'Auto per regione'],
  nl: ['Handmatige overboeking', 'Ontdekken', 'Info', 'Meedoen', 'Volledig brief lezen', 'Nu steunen', 'Opgehaald', 'Doel', 'backers', 'Taal', 'Auto per regio'],
  pl: ['Przelew ręczny', 'Odkrywaj', 'Poznaj', 'Dołącz', 'Czytaj brief', 'Wesprzyj teraz', 'Zebrano', 'Cel', 'wspierających', 'Język', 'Auto według regionu'],
  uk: ['Ручний переказ', 'Огляд', 'Дізнатися', 'Долучитися', 'Читати бриф', 'Підтримати', 'Зібрано', 'Ціль', 'прихильників', 'Мова', 'Авто за регіоном'],
  ms: ['Pemindahan manual', 'Teroka', 'Ketahui', 'Sertai', 'Baca cadangan penuh', 'Sokong sekarang', 'Dikumpul', 'Sasaran', 'penyokong', 'Bahasa', 'Auto ikut wilayah'],
  bn: ['ম্যানুয়াল স্থানান্তর', 'অন্বেষণ', 'জানুন', 'অংশ নিন', 'সম্পূর্ণ পরিকল্পনা পড়ুন', 'এখনই সাপোর্ট', 'সংগৃহীত', 'লক্ষ্য', 'সমর্থক', 'ভাষা', 'অঞ্চল অনুযায়ী স্বয়ং'],
  fa: ['انتقال دستی', 'کاوش', 'آشنایی', 'مشارکت', 'خواندن طرح کامل', 'همین حالا حمایت', 'جمع‌شده', 'هدف', 'حامی', 'زبان', 'خودکار بر اساس منطقه'],
  he: ['העברה ידנית', 'גלה', 'למד', 'השתתף', 'קרא את התקציר', 'תמכו עכשיו', 'גויס', 'יעד', 'תומכים', 'שפה', 'אוטומטי לפי אזור'],
  sv: ['Manuell överföring', 'Utforska', 'Lär dig', 'Delta', 'Läs hela briefen', 'Stöd nu', 'Insamlat', 'Mål', 'backare', 'Språk', 'Auto efter region'],
  ro: ['Transfer manual', 'Explorează', 'Află', 'Participă', 'Citește brief-ul', 'Susține acum', 'Strâns', 'Țintă', 'susținători', 'Limbă', 'Auto după regiune'],
  cs: ['Manuální převod', 'Prozkoumat', 'Zjistit', 'Zapojit se', 'Číst brief', 'Podpořit teď', 'Vybráno', 'Cíl', 'podporovatelů', 'Jazyk', 'Auto podle regionu'],
  el: ['Χειροκίνητη μεταφορά', 'Εξερεύνηση', 'Μάθετε', 'Συμμετοχή', 'Διαβάστε το brief', 'Υποστηρίξτε τώρα', 'Συγκεντρώθηκαν', 'Στόχος', 'υποστηρικτές', 'Γλώσσα', 'Αυτόματα ανά περιοχή'],
  hu: ['Kézi átutalás', 'Fedezd fel', 'Tudj meg', 'Csatlakozz', 'Teljes brief', 'Támogatás most', 'Összegyűjtve', 'Cél', 'támogató', 'Nyelv', 'Auto régió szerint'],
  fi: ['Manuaalinen siirto', 'Tutki', 'Opi', 'Osallistu', 'Lue brief', 'Tue nyt', 'Kerätty', 'Tavoite', 'tukijaa', 'Kieli', 'Auto alueen mukaan'],
  da: ['Manuel overførsel', 'Udforsk', 'Lær', 'Deltag', 'Læs brief', 'Støt nu', 'Indsamlet', 'Mål', 'støtter', 'Sprog', 'Auto efter region'],
  no: ['Manuell overføring', 'Utforsk', 'Lær', 'Delta', 'Les brief', 'Støtt nå', 'Samlet', 'Mål', 'støttespillere', 'Språk', 'Auto etter region'],
  tl: ['Manual na transfer', 'Tuklasin', 'Alamin', 'Sumali', 'Basahin ang brief', 'Support ngayon', 'Nakolekta', 'Goal', 'tagasuporta', 'Wika', 'Auto ayon sa rehiyon'],
  sw: ['Uhamisho wa mkono', 'Chunguza', 'Jifunze', 'Shiriki', 'Soma brief kamili', 'Saidia sasa', 'Imekusanywa', 'Lengo', 'wafuasi', 'Lugha', 'Otomatiki kwa eneo'],
  ur: ['دستی ٹرانسفر', 'دریافت', 'جانیں', 'شامل ہوں', 'مکمل منصوبہ پڑھیں', 'اب سپورٹ کریں', 'جمع', 'ہدف', 'حامی', 'زبان', 'علاقے کے مطابق خودکار'],
};

for (const [code, a] of Object.entries(more)) {
  stamp(code, {
    btn_connect: a[0], tab_explore: a[1], tab_learn: a[2], tab_act: a[3],
    read_brief: a[4], support_btn: a[5], raised_of: a[6], of_goal: a[7], backers: a[8],
    hero_cta1: a[1], hero_cta2: a[5],
    market_title: a[1], filter_all: 'All',
    cs_btn: a[5], cs_send: 'OK', cs_title: 'Stella · VirtualStarAI', cs_online: '● Online',
    pay_title: a[0], pay_submit: a[5], btn_copy: 'Copy', toast_copied: 'OK',
    guide_title: a[0], tier_title: a[5], form_submit: a[5], form_title: a[5],
    stat_1: en.stat_1, stat_2: en.stat_2, stat_3: en.stat_3, stat_3_val: '18',
    stat_4: en.stat_4, stat_4_val: en.stat_4_val,
    langTitle: a[9], langAuto: a[10], langSearch: a[9],
    lang_picker_title: a[9], lang_auto: a[10], lang_search: a[9],
  });
}

// Ensure every lang has lang_* keys; merge packs
const I18N = { en: { ...en, lang_picker_title: 'Choose language', lang_auto: 'Auto by region', lang_search: 'Search languages' } };
I18N.zh = { ...zh, lang_picker_title: '选择语言', lang_auto: '按地区自动', lang_search: '搜索语言' };

for (const { code } of WORLD_LANGS) {
  if (code === 'en' || code === 'zh') continue;
  const base = code === 'zh-TW' ? { ...zh } : { ...en };
  I18N[code] = Object.assign(base, OVERRIDES[code] || {});
  if (!I18N[code].lang_picker_title) I18N[code].lang_picker_title = (OVERRIDES[code] && OVERRIDES[code].langTitle) || 'Language';
  if (!I18N[code].lang_auto) I18N[code].lang_auto = (OVERRIDES[code] && OVERRIDES[code].langAuto) || 'Auto by region';
  if (!I18N[code].lang_search) I18N[code].lang_search = (OVERRIDES[code] && OVERRIDES[code].langSearch) || 'Search';
}

const out = `/* VirtualStarAI — 36 world languages (IP region match never displays IP) */
window.VSTAR_WORLD_LANGS = ${JSON.stringify(WORLD_LANGS)};
window.VSTAR_COUNTRY_TO_LANG = ${JSON.stringify(COUNTRY_TO_LANG)};
window.VSTAR_I18N = ${JSON.stringify(I18N)};
`;

fs.writeFileSync(__dirname + '/langs.js', out);
console.log('Wrote langs.js', (out.length / 1024).toFixed(1) + 'KB', 'langs', Object.keys(I18N).length);
