const L = require('./lib.js');
const { T, card, img, circleNum, pill, stat, bar, HEX } = L;
const { pres, C } = L.makeDeck('회사소개서 2026', '임픽스 회사소개서 2026');
const S = (k, t) => L.content(pres, C, k, t);

// ---------- 1. 표지 ----------
pres.addSection({ title: '표지' });
{
  const s = pres.addSlide({ masterName: 'DARK' });
  s.addShape('ellipse', { x: 8.0, y: -2.2, w: 8.5, h: 8.5, fill: { color: C.accent1, transparency: 82 }, line: { type: 'none' }, objectName: 'deco-1' });
  s.addShape('ellipse', { x: 10.2, y: 3.4, w: 6.5, h: 6.5, fill: { color: C.accent2, transparency: 86 }, line: { type: 'none' }, objectName: 'deco-2' });
  T(s, 'COMPANY PROFILE 2026', 0.8, 1.2, 8, 0.35, { fontSize: 14, bold: true, color: C.accent2, charSpacing: 3 });
  T(s, '제조 기업의 성공적인 AX 전환을 위한\n맞춤형 성공 파트너', 0.8, 1.9, 10.8, 2.0, { fontSize: 42, bold: true, color: C.background1, valign: 'top', objectName: 'cover-title' });
  T(s, '26년 업력의 제조 AI 전문기업, 임픽스', 0.8, 4.2, 9, 0.5, { fontSize: 20, color: C.accent5 });
  s.addImage({ path: L_ASSET('logo_white_on_navy.png'), x: 0.8, y: 5.75, w: 2.1, h: 1.21, objectName: 'logo', altText: 'IMPIX 로고' });
  T(s, 'Intelligent Information System', 3.3, 6.5, 5, 0.3, { fontSize: 12, color: C.accent5 });
}
function L_ASSET(n) { return require('path').join(__dirname, '..', 'assets', n); }

// ---------- 2. CEO 인사말 ----------
pres.addSection({ title: '회사 소개' });
{
  const s = pres.addSlide({ masterName: 'CONTENT' });
  L.kicker(s, C, 'CEO GREETING');
  s.addText('CEO 인사말', { placeholder: 'title' });
  s.addShape('roundRect', { x: 0.6, y: 1.75, w: 4.3, h: 5.0, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: 'none' }, objectName: 'quote-panel' });
  T(s, '제조 현장의 AX를 선도하는\nAI 자율제어 전문 기업', 0.95, 2.2, 3.7, 1.8, { fontSize: 26, bold: true, color: C.background1 });
  T(s, '기술을 넘어 함께 성장하는\n전략적 성공 파트너', 0.95, 4.3, 3.7, 1.0, { fontSize: 16, color: C.accent5 });
  T(s, '주식회사 임픽스\n대표이사 이상호', 0.95, 5.65, 3.7, 0.8, { fontSize: 14, bold: true, color: C.background1 });
  const p = (t, last) => ({ text: t, options: { breakLine: !last, paraSpaceAfter: 10 } });
  T(s, [
    p('안녕하십니까.'),
    p('임픽스는 IT와 산업 제조 현장에서 축적한 26년의 기술력과 노하우를 바탕으로, 제조·에너지·공공 인프라 산업의 AX(AI Transformation) 전환을 선도하는 AI 자율제어 전문 기업입니다.'),
    p('당사는 다양한 산업군과의 협업을 통해, 자사의 데이터 기반 AI 플랫폼 A²Lab을 중심으로 제조 현장의 자율성과 연결성을 강화함으로써 공정·설비·운영이 유기적으로 통합되는 \'AI 자율 제조 환경\'을 구현해 왔습니다. 나아가 RE100 이행과 탄소중립 실현을 위한 에너지 전환 분야로도 사업을 확장하고 있습니다.'),
    p('임픽스는 첨단 기술과 현장 실용성의 융합, 그리고 신뢰와 협업의 조직문화를 바탕으로 지속 가능한 산업 생태계를 만들어감으로써 글로벌 경쟁력을 확보할 수 있는 전략적 성공 파트너가 되겠습니다.'),
    p('감사합니다.', true),
  ], 5.4, 1.75, 7.33, 5.0, { fontSize: 14, lineSpacingMultiple: 1.15 });
}

// ---------- 3. 숫자로 보는 임픽스 ----------
{
  const s = S('AT A GLANCE', '숫자로 보는 임픽스');
  const items = [
    ['26', '년', '제조 현장 업력', '2000년 설립, 2026년 기준'],
    ['68', '명', '임직원', '2025년 기준, 1인당 매출액 약 2.1억 원'],
    ['154', '개사', '고객사', '이 중 34%가 3년 이상 거래, 최장 14년 (2025년 기준)'],
    ['약 700', '건', '누적 구축·공급 실적', '2000년 이후, 유지보수 계약 포함'],
    ['145.2', '억 원', '2025년 매출액', '3기 연속 최종 흑자 (2023~2025)'],
    ['10', '곳', '국내외 거점', '국내 8곳, 해외 2곳(중국 우시·충칭)'],
  ];
  items.forEach((it, i) => stat(s, C, 0.6 + (i % 3) * 4.14, 1.8 + Math.floor(i / 3) * 2.5, 3.85, 2.3, ...it));
  T(s, '출처: 임픽스 회사소개서 2026 (재무는 국세청 표준재무제표증명 기준)', 0.6, 6.72, 9, 0.25, { fontSize: 10, color: C.accent3 });
}

// ---------- 4. 임픽스의 강점 ----------
{
  const s = S('WHY IMPIX', '임픽스가 선택받는 이유');
  const cols = [
    ['제조 현장에서 쌓은 26년', '2000년 설립 이래 SK hynix 등 대기업부터 중소·중견 제조사까지 현장 중심으로 사업을 이어 왔습니다.', '고객사 154개사 중 34%가 3년 이상 거래, 최장 14년'],
    ['규제 업종의 도메인 노하우', 'GMP·HACCP 등 까다로운 규제 업종과 자동차·정밀기계까지 업종별 MES·AI 구축 경험을 갖췄습니다.', '누적 구축·공급 약 700건 (유지보수 포함)'],
    ['데이터 표준 + AI 자체 기술', '표준 데이터 기반 위에 AI를 올리는 플랫폼을 기업부설연구소에서 직접 개발합니다.', '지식재산 88건, 기업부설연구소 2008년 인증'],
    ['검증된 품질과 신뢰', '국제 인증과 공급기업 평가로 기술 성숙도와 사업 안정성을 확인받았습니다.', '스마트공장 우수 공급기업 Level 3+ (TRL 9), 3기 연속 흑자'],
  ];
  cols.forEach((c, i) => {
    const x = 0.6 + i * 3.1;
    card(s, C, x, 1.8, 2.93, 4.85);
    circleNum(s, C, i + 1, x + 0.28, 2.05);
    T(s, c[0], x + 0.28, 2.85, 2.4, 0.85, { fontSize: 17, bold: true, color: C.text2 });
    T(s, c[1], x + 0.28, 3.75, 2.4, 1.85, { fontSize: 13.5 });
    T(s, [{ text: '근거', options: { bold: true, color: C.accent1, breakLine: true, fontSize: 11 } }, { text: c[2], options: { fontSize: 12.5, color: C.accent3 } }], x + 0.28, 5.65, 2.4, 0.9, {});
  });
}

// ---------- 5. 회사 개요 ----------
{
  const s = S('COMPANY OVERVIEW', '회사 개요');
  const rows = [
    ['회사명', '주식회사 임픽스 (IMPIX Co., Ltd.)'],
    ['대표이사', '이상호'],
    ['설립일', '2000년 1월 10일'],
    ['자본금', '5.5억 원'],
    ['매출액', '145.2억 원 (2025년)'],
    ['임직원', '68명 (2025년)'],
    ['본사', '서울특별시 동대문구 천호대로 375, 3층 (학인빌딩 3F)'],
    ['연구소', '기업부설연구소 (2008년 인증)'],
    ['주요 인증', 'ISO 9001, ISO/IEC 27001, 이노비즈 A등급, 메인비즈, 벤처기업'],
  ];
  const tr = rows.map(r => [
    { text: r[0], options: { bold: true, color: HEX.navy, fill: { color: HEX.tint } } },
    { text: r[1], options: { color: HEX.ink } },
  ]);
  s.addTable(tr, { x: 0.6, y: 1.75, w: 7.5, colW: [1.6, 5.9], fontSize: 15, fontFace: L.FONT, border: { type: 'solid', pt: 0.5, color: HEX.line }, valign: 'middle', rowH: 0.52, margin: [0.04, 0.12, 0.04, 0.12], objectName: 'overview-table' });
  s.addShape('roundRect', { x: 8.5, y: 1.75, w: 4.23, h: 4.7, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: 'none' }, objectName: 'brand-panel' });
  T(s, 'BRAND STORY', 8.85, 2.05, 3.6, 0.3, { fontSize: 11, bold: true, color: C.accent2, charSpacing: 2 });
  T(s, '고객을 위한 최대의 가치, 가족을 위한 최고의 가치, 사회를 위한 최선의 가치를 제공하며 채움과 나눔을 실천하는 자율제조 전문 기업', 8.85, 2.45, 3.55, 2.2, { fontSize: 15, color: C.background1, lineSpacingMultiple: 1.15 });
  T(s, '기술을 넘어 함께 성장하는 철학을 실현합니다.', 8.85, 4.55, 3.55, 0.6, { fontSize: 13, color: C.accent5 });
  T(s, [{ text: 'SLOGAN', options: { bold: true, color: C.accent2, fontSize: 11, breakLine: true } }, { text: 'Good Data Pipeline으로 완성하는 자율제조', options: { color: C.background1, fontSize: 14.5, bold: true } }], 8.85, 5.35, 3.55, 0.95, {});
}

// ---------- 6. 사업 분야 ----------
{
  const s = S('BUSINESS DOMAIN', '사업 분야');
  const items = [
    ['스마트 제조 혁신 서비스', '데이터 수집부터 AI 적용까지 설계하고 구축합니다.'],
    ['제조 AX 전략 컨설팅', '데이터 성숙도를 진단하고 AX 로드맵을 수립합니다.'],
    ['제조 빅데이터 분석', '설비·공정 데이터를 수집·표준화해 분석합니다.'],
    ['스마트 팩토리 구축·시스템 통합', 'MES, SCADA, 설비 인터페이스를 통합 구축합니다.'],
    ['정부지원사업 기획·수행', '정부 지원사업을 기획하고 수행합니다.'],
    ['사후지원', '모델 재학습과 운영·유지보수를 지원합니다.'],
  ];
  items.forEach((it, i) => {
    const x = 0.6 + (i % 3) * 4.14, y = 1.8 + Math.floor(i / 3) * 2.5;
    card(s, C, x, y, 3.85, 2.3);
    circleNum(s, C, i + 1, x + 0.3, y + 0.3);
    T(s, it[0], x + 0.3, y + 0.95, 3.3, 0.65, { fontSize: 16, bold: true, color: C.text2, valign: 'middle' });
    T(s, it[1], x + 0.3, y + 1.62, 3.3, 0.6, { fontSize: 13 });
  });
}

// ---------- 7. 성장 ----------
pres.addSection({ title: '성장과 이력' });
{
  const s = S('GROWTH', '꾸준히 성장하는 임픽스');
  const chips = [['3기 연속', '최종 흑자 (2023~2025)'], ['12.1%', '매출 CAGR (2023~2025)'], ['35.9억 원', '자기자본 (2025년)'], ['3.5배', 'SW 유지보수 수주 (2019~2025, CAGR 23.5%)']];
  chips.forEach((c, i) => {
    const x = 0.6 + i * 3.1;
    card(s, C, x, 1.75, 2.93, 1.15);
    T(s, c[0], x + 0.25, 1.85, 2.5, 0.5, { fontSize: 22, bold: true, color: C.text2 });
    T(s, c[1], x + 0.25, 2.35, 2.5, 0.5, { fontSize: 11.5, color: C.accent3 });
  });
  bar(pres, s, { x: 0.6, y: 3.1, w: 4.6, h: 3.6, title: '매출액 (억 원)', labels: ['2023', '2024', '2025'], values: [115.6, 130.0, 145.2], fmt: '0.0' });
  bar(pres, s, { x: 5.5, y: 3.1, w: 7.23, h: 3.6, title: '연도별 사업·프로젝트 수 (건, 누적 174건)', labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'], values: [8, 12, 24, 20, 28, 24, 18, 25, 15], color: HEX.cyan });
  T(s, '출처: 국세청 표준재무제표증명, 임픽스 회사소개서 2026 (2026년은 10월 1일 기준)', 0.6, 6.72, 11, 0.25, { fontSize: 10, color: C.accent3 });
}

// ---------- 8. 연혁 ----------
{
  const s = S('HISTORY', '연혁');
  const eras = [
    { name: '기반 구축', range: '2000 – 2014', x: 0.6, w: 3.3, rows: [
      ['2000', '설립'], ['2008', '법인명 변경, 기업부설연구소 인증'], ['2012', 'SK hynix 첫 수주 (이후 2026년까지 매년 수주)'], ['2013', '이노비즈·ISO 9001 인증, RFID 태그 특허 등록']] },
    { name: '현장 확장', range: '2015 – 2021', x: 4.07, w: 3.3, rows: [
      ['2015', '중국 우시·충칭 지사 개설'], ['2018', '정부 스마트공장 지원사업 참여, 제약·화장품 공장 MES 구축 본격화'], ['2019', 'HKC 수주 시작 (2026년까지 매년 수주)']] },
    { name: 'AI 전환', range: '2022 – 2026', x: 7.54, w: 5.19, rows: [
      ['2022', 'A²Lab BI GS인증 1등급, 제조 AI 품질 예측·공정 최적화 사업 확대'],
      ['2023', '3D 디지털 트윈 공장 구축, 정부 제조로봇 보급 실증사업 수행'],
      ['2024', '멕시코 공장 MES 구축, 중소벤처기업부 장관 표창, 온프레미스 sLM 제약사 도입'],
      ['2025', '스마트공장 우수 공급기업 선정 (Level 3+)'],
      ['2026', 'M.AX 전문기업 지정, AI 응용제품 신속 상용화 지원 3건 선정, 한국일보 디지털 이노베이션 대상'] ] },
  ];
  eras.forEach((e, ei) => {
    card(s, C, e.x, 1.75, e.w, 5.0, { fill: { color: ei === 2 ? C.text2 : C.background2 } });
    const dark = ei === 2;
    T(s, e.range, e.x + 0.28, 1.95, e.w - 0.5, 0.3, { fontSize: 12, bold: true, color: dark ? C.accent2 : C.accent1 });
    T(s, e.name, e.x + 0.28, 2.27, e.w - 0.5, 0.45, { fontSize: 20, bold: true, color: dark ? C.background1 : C.text2 });
    const runs = [];
    e.rows.forEach((r, i) => {
      runs.push({ text: r[0] + '  ', options: { bold: true, color: dark ? C.accent2 : C.accent1, fontSize: 13 } });
      runs.push({ text: r[1], options: { color: dark ? C.background1 : C.text1, fontSize: 13, breakLine: i < e.rows.length - 1, paraSpaceAfter: 9 } });
    });
    T(s, runs, e.x + 0.28, 2.95, e.w - 0.5, 3.7, {});
  });
}

// ---------- 9. 주요 구축 이력 ----------
{
  const s = S('TRACK RECORD', '주요 구축 이력 (2020 – 2024)');
  const yrs = [
    ['2020', ['SK바이오텍 빅데이터/MES', '코렌스 빅데이터/AI 자동제어', '종근당제약 빅데이터/REMS', '유한킴벌리 MES', '한국기능공사 빅데이터/MES 고도화']],
    ['2021', ['소야그린텍 빅데이터/MES', '한국기능공사 PLM/TMS', '대상웰라이프 Smart HACCP', '휴온스N 빅데이터/Smart HACCP', '대동기어 빅데이터/MES']],
    ['2022', ['한국기능공사 뿌리공정 품질 예측 AI', '코렌스 EGR 제조공정 설계지능화·검사지능화', '광진기계 예지보전', '대현하이텍 사출공정 최적화', '충무타올 제직 설비운전 최적화']],
    ['2023', ['종근당 메타버스 팩토리 구축', '종근당건강 출하이력시스템 구축', '대동기어 MES 구축', '코스맥스 POP 시스템 고도화', '대동도어 선도형 스마트공장/MES 구축']],
    ['2024', ['이차전지 모듈팩 전주기 통합 시스템 개발', '선도형 스마트공장 구축사업', '대동도어 멕시코 해외공장 MES 구축', '코렌스 자율형공장 구축 사업', '제조데이터 표준화 사업']],
  ];
  yrs.forEach((y, i) => {
    const x = 0.6 + i * 2.45;
    card(s, C, x, 1.75, 2.3, 4.95);
    T(s, y[0], x + 0.22, 1.9, 1.9, 0.5, { fontSize: 26, bold: true, color: C.accent1 });
    const runs = y[1].map((t, k) => ({ text: t, options: { breakLine: k < y[1].length - 1, paraSpaceAfter: 8, bullet: { indent: 12 } } }));
    T(s, runs, x + 0.22, 2.55, 1.9, 4.05, { fontSize: 12.5 });
  });
  T(s, '대표 사례를 발췌한 것으로 전체 이력은 별도 문의 바랍니다.', 0.6, 6.75, 8, 0.25, { fontSize: 10, color: C.accent3 });
}

// ---------- 10-11. 고객사 ----------
pres.addSection({ title: '고객과 사례' });
for (const [k, file, ttl] of [['CUSTOMERS 1/2', 'partners1.jpg', '제약·바이오, 식품·화장품, 자동차'], ['CUSTOMERS 2/2', 'partners2.jpg', '반도체·2차전지·첨단소재, 기타']]) {
  const s = S(k, '주요 고객사 | ' + ttl);
  img(s, file, 0.6, 1.8, 9.5, 4.75);
  card(s, C, 10.35, 1.8, 2.38, 2.25);
  T(s, [{ text: '154', options: { fontSize: 38, bold: true, color: C.text2 } }, { text: '개사', options: { fontSize: 18, bold: true, color: C.accent1 } }], 10.55, 2.0, 2.0, 0.8, { valign: 'middle' });
  T(s, '고객사 (2025년 기준)\n대·중·소 기업 전반', 10.55, 2.95, 2.05, 0.9, { fontSize: 12.5 });
  card(s, C, 10.35, 4.3, 2.38, 2.25);
  T(s, [{ text: '약 700', options: { fontSize: 34, bold: true, color: C.text2 } }, { text: '건', options: { fontSize: 18, bold: true, color: C.accent1 } }], 10.55, 4.5, 2.0, 0.8, { valign: 'middle' });
  T(s, '스마트팩토리·자율제조 구축 및 솔루션 공급 누적 실적', 10.55, 5.45, 2.05, 1.0, { fontSize: 12.5 });
}

// ---------- 12. 도입 성과 ----------
{
  const s = S('RESULTS', '현장에서 확인된 도입 성과');
  const items = [
    ['자동차 사출 비전검사', '불량률', '8% → 4%', '비전 기반 검사 도입으로 공정 불량률을 절반으로 낮췄습니다.'],
    ['자동차 사출 라인 자동화', '분당 생산량', '+121%', '라인 자동화로 분당 생산량이 121% 증가하고 불량률이 11%에서 2%로 감소했습니다.'],
    ['다중 공정 품질 예측', '정품 생산량', '+13%', '사출·열처리·용접 공정 품질 예측으로 불량 손실액 560만 원을 줄였습니다.'],
  ];
  items.forEach((it, i) => {
    const x = 0.6 + i * 4.14;
    card(s, C, x, 1.8, 3.85, 4.7);
    T(s, it[0], x + 0.3, 2.05, 3.3, 0.45, { fontSize: 16, bold: true, color: C.text2 });
    T(s, it[1], x + 0.3, 2.85, 3.3, 0.35, { fontSize: 13, color: C.accent3 });
    T(s, it[2], x + 0.3, 3.2, 3.3, 1.0, { fontSize: 40, bold: true, color: C.accent1, valign: 'middle' });
    T(s, it[3], x + 0.3, 4.5, 3.3, 1.8, { fontSize: 13.5 });
  });
  T(s, '출처: 임픽스 도입 사례 (고객사 비공개)', 0.6, 6.72, 8, 0.25, { fontSize: 10, color: C.accent3 });
}

// ---------- 13. 장기 파트너십 ----------
{
  const s = S('LONG-TERM PARTNERSHIP', '한 번의 구축이 아닌, 함께 고도화하는 파트너');
  T(s, '같은 고객사와 MES에서 AI 자율화까지 단계적으로 이어 온 대표 사례입니다.', 0.6, 1.6, 11, 0.4, { fontSize: 15, color: C.accent3 });
  const cases = [
    ['자동차 부품 고객사 A', [['2018', 'MES'], ['2020', 'AI 자동제어'], ['2022', '설계·검사 지능화'], ['2024', '자율화 고도화']]],
    ['제약·건강식품 고객사 B', [['2019', 'REMS'], ['2020', 'MES'], ['2022', '제조 AI 분석'], ['2023', '3D 디지털 트윈']]],
  ];
  cases.forEach((c, ci) => {
    const y = 2.25 + ci * 2.25;
    T(s, c[0], 0.6, y, 4, 0.4, { fontSize: 17, bold: true, color: C.text2 });
    c[1].forEach((st, i) => {
      const x = 0.6 + i * 3.1;
      s.addShape('roundRect', { x, y: y + 0.55, w: 2.85, h: 1.3, rectRadius: 0.1, fill: { color: i === 3 ? C.text2 : C.background2 }, line: { type: 'none' }, objectName: 'step' });
      T(s, st[0], x + 0.25, y + 0.68, 2.4, 0.35, { fontSize: 14, bold: true, color: i === 3 ? C.accent2 : C.accent1 });
      T(s, st[1], x + 0.25, y + 1.08, 2.4, 0.6, { fontSize: 17, bold: true, color: i === 3 ? C.background1 : C.text2 });
      if (i < 3) s.addShape('rightArrow', { x: x + 2.88, y: y + 1.05, w: 0.2, h: 0.28, fill: { color: C.accent3 }, line: { type: 'none' }, objectName: 'arrow' });
    });
  });
  T(s, '고객사 비공개 사례', 0.6, 6.72, 8, 0.25, { fontSize: 10, color: C.accent3 });
}

// ---------- 14-17. 구축 사례 ----------
const stories = [
  ['제약·바이오', [
    ['ss_pharma1.jpg', '종근당 메타버스 팩토리', '클린룸으로 구성된 공정을 가상 환경으로 구축하고 이상 발생 시 실시간 원격 제어할 수 있는 메타버스 팩토리 환경을 구축하여 통합 모니터링 및 설비 자율 제어 시스템을 구현'],
    ['ss_pharma2.jpg', '휴온스 지능형 공장', '수기로 진행하던 공정의 전 과정을 전산화하여 빅데이터 솔루션을 도입함으로써, 데이터 자동 수집·기록 및 공정 전후 과정이 품질에 미치는 영향을 예측 분석하는 지능형 공장 구축'],
    ['ss_pharma3.jpg', 'SK바이오텍 전자제조지시기록 시스템', '과도한 문서 작업을 디지털 변환하여 레시피 생성에서 배치 적격성 평가에 이르기까지 모든 기록을 유지 관리할 수 있도록 디지털 문서화 프로세스를 가속화'],
  ]],
  ['식품·화장품', [
    ['ss_food1.jpg', '코스맥스 생산이력관리 시스템', '수기 기록 기반의 작업 공유 방식에서 벗어나 실시간 공정 데이터 수집, 압력 이탈 감지·알람, LOT 추적 기반 품질관리 및 설비 이력 기반 점검주기 최적화 구현'],
    ['ss_food2.jpg', '휴온스N 스마트 HACCP', '원재료 구입·생산·판매에 스마트 HACCP 모니터링을 구축하여 중요관리점(CCP)을 자동 기록하고, 조치 사항을 변경 불가능한 방식으로 관리하는 비가역성 시스템 구현'],
    ['ss_food3.jpg', '한국콜마 품질분석 시스템', '제조탱크 내에서 연속적으로 수행되는 세부 공정을 AI로 자동 분류하고, 각 세부 공정의 제조 이력 분석을 통해 공정 개선 및 원인 분석을 가능하게 하는 AI 시스템'],
  ]],
  ['자동차', [
    ['ss_auto1.jpg', '코렌스 자율형공장', 'AAS 기반 관리 모델 및 디지털트윈·AI 자율제어 시스템을 구축하고 ESG 통합 관제실을 포함한 자율형 공장 표준 체계를 구현해 자율 제조 환경 실현'],
    ['ss_auto2.jpg', '한국기능공사 지능형 공장', '수기로 진행하던 공정의 전 과정을 전산화하고 빅데이터 솔루션을 도입하여, 데이터 자동 수집·기록 및 공정 전후 과정이 품질에 미치는 영향을 예측 분석'],
    ['ss_auto3.jpg', '우성정공 K-스마트 등대공장', 'EDM·절삭 공정 통합 무인 자동화를 위한 FMS 시스템 구축과 AI 기반 운전 최적화, 설비 상태 시뮬레이션으로 사전 대응과 예측이 가능한 스마트 공장 실현'],
  ]],
  ['반도체·소재·기타', [
    ['ss_etc1.jpg', 'SK hynix 데이터 레이크', '고대역폭 메모리 제조공정에 데이터 레이크 솔루션을 납품하여 AI 기반 데이터 수집·분석·활용 환경을 구현하고, 표준통신 미지원 장비에는 Non-SECS Box를 설치해 통합 수집'],
    ['ss_etc2.jpg', '엘앤에프 지능형 공장', '수기로 진행하던 공정의 전 과정을 전산화하고 빅데이터 솔루션을 도입하여, 데이터 자동 수집·기록 및 공정 전후 과정이 품질에 미치는 영향을 예측 분석'],
    ['ss_etc3.jpg', '대림비앤코 AI 품질 예측 시스템', '설비·환경 데이터를 활용해 위생도기 성형·건조 공정의 최적 조건을 추론하고, 건조 위치별 예상 품질을 실시간으로 확인할 수 있는 지능형 공정 관리 구성'],
  ]],
];
stories.forEach(([ind, cs], si) => {
  const s = S('SUCCESS STORY ' + (si + 1) + '/4', '대표 구축 사례 | ' + ind);
  cs.forEach((c, i) => {
    const x = 0.6 + i * 4.14;
    card(s, C, x, 1.75, 3.85, 2.55, { fill: { color: 'FFFFFF' }, line: { color: HEX.line, width: 0.75 } });
    img(s, c[0], x + 0.1, 1.85, 3.65, 2.35);
    T(s, c[1], x, 4.45, 3.85, 0.7, { fontSize: 16, bold: true, color: C.text2, valign: 'middle' });
    T(s, c[2], x, 5.25, 3.85, 1.7, { fontSize: 13 });
  });
});

// ---------- 18. 인증·수상 ----------
pres.addSection({ title: '기술과 신뢰' });
{
  const s = S('CERTIFICATION', '인증·지정·수상');
  const grp = (h, lines) => [{ text: h, options: { bold: true, color: C.accent1, fontSize: 14, breakLine: true, paraSpaceAfter: 3 } }, ...lines.map((l, i) => ({ text: l, options: { fontSize: 14, breakLine: true, paraSpaceAfter: i === lines.length - 1 ? 14 : 4 } }))];
  const runs = [
    ...grp('국제·국내 인증', ['ISO 9001, ISO/IEC 27001', '이노비즈 A등급, 메인비즈, 벤처기업', 'GS인증 1등급 4건']),
    ...grp('지정·선정', ['스마트공장 우수 공급기업 (2025.12, Level 3+, 829점/1,000점, TRL 9)', 'M.AX 전문기업 지정 (2026.8, AI 솔루션 분과)', 'AI 응용제품 신속 상용화 지원 3건 동시 선정 (2026)', 'AI 팩토리 전문기업 확인 (2025.8)']),
    ...grp('수상', ['중소벤처기업부 장관 표창 (2024.8, 종근당건강 스마트공장 구축)', '제21회 한국일보 디지털 이노베이션 대상 (2026, A²Lab)']),
  ];
  runs[runs.length - 1].options.breakLine = false;
  T(s, runs, 0.6, 1.75, 6.0, 5.0, {});
  card(s, C, 6.95, 1.75, 5.78, 3.85, { fill: { color: 'FFFFFF' }, line: { color: HEX.line, width: 0.75 } });
  img(s, 'certs.jpg', 7.05, 1.85, 5.58, 3.65);
  T(s, '인증서·확인서 원본은 요청 시 제공해 드립니다.', 6.95, 5.75, 5.78, 0.3, { fontSize: 11, color: C.accent3 });
}

// ---------- 19. 연구개발 ----------
{
  const s = S('R&D', '연구개발과 지식재산');
  [['2008', '년', '기업부설연구소 인증', ''], ['21', '건', '국가 연구개발 참여', '이 중 주관기관 10건'], ['88', '건', '지식재산 (출원 중 포함)', '']].forEach((a, i) => {
    const x = 0.6, y = 1.75 + i * 1.62;
    card(s, C, x, y, 3.6, 1.47);
    T(s, [{ text: a[0], options: { fontSize: 34, bold: true, color: C.text2 } }, { text: a[1], options: { fontSize: 18, bold: true, color: C.accent1 } }], x + 0.25, y + 0.12, 3.1, 0.7, { valign: 'middle' });
    T(s, a[2] + (a[3] ? '\n' + a[3] : ''), x + 0.25, y + 0.82, 3.2, 0.6, { fontSize: 12.5 });
  });
  bar(pres, s, { x: 4.45, y: 1.7, w: 3.6, h: 5.05, dir: 'bar', title: '지식재산 구성 (건)', labels: ['상표·디자인', '소프트웨어', '특허 출원 중', '저작권', '특허 등록'], values: [7, 13, 15, 24, 29], color: HEX.blue });
  card(s, C, 8.35, 1.75, 4.38, 4.95);
  T(s, '주요 보유 기술', 8.6, 1.95, 3.9, 0.4, { fontSize: 16, bold: true, color: C.text2 });
  const tech = ['AI 기반 에너지 자립형 융복합 메가스테이션 시스템', '인공지능 기반 플라스틱 사출 공정 이상 탐지', 'AI 기반 태양광 모듈 품질 예측', 'OPC-UA·PubSub 동시 지원 엣지 게이트웨이', 'AAS 구축 운영 방법', '제조 환경을 위한 연합학습 시스템', '산업용 IoT 시계열 DB 원시 데이터 복구'];
  T(s, tech.map((t, i) => ({ text: t, options: { breakLine: i < tech.length - 1, paraSpaceAfter: 8, bullet: { indent: 12 } } })), 8.6, 2.5, 3.95, 4.1, { fontSize: 13.5 });
}

// ---------- 20. 거점 ----------
{
  const s = S('NETWORK', '국내외 거점');
  T(s, '국내 8곳', 0.6, 1.75, 4, 0.4, { fontSize: 18, bold: true, color: C.text2 });
  const dom = ['서울 (본사)', '이천', '청주', '천안', '양산', '창원', '광주', '부산'];
  dom.forEach((d, i) => pill(s, C, d, 0.6 + (i % 4) * 1.95, 2.35 + Math.floor(i / 4) * 0.8, 1.8, 0.55, { fill: i === 0 ? C.text2 : C.accent1, size: 14 }));
  T(s, '해외 2곳', 0.6, 4.3, 4, 0.4, { fontSize: 18, bold: true, color: C.text2 });
  ['중국 우시', '중국 충칭'].forEach((d, i) => pill(s, C, d, 0.6 + i * 1.95, 4.9, 1.8, 0.55, { fill: C.accent2, color: C.text2, size: 14 }));
  T(s, '중국 지사는 2015년 개설했습니다.', 0.6, 5.65, 6, 0.35, { fontSize: 12, color: C.accent3 });
  card(s, C, 8.45, 1.75, 4.28, 4.95);
  T(s, '해외 구축 실적', 8.75, 1.95, 3.7, 0.4, { fontSize: 17, bold: true, color: C.text2 });
  const ov = [['2015', '충칭 신공장 공정자동화·무선 바코드 시스템 구축'], ['2024–2025', '멕시코 고객사 공장 MES 구축'], ['2025–2026', '해외법인 ERP 구축']];
  const r = [];
  ov.forEach((o, i) => { r.push({ text: o[0], options: { bold: true, color: C.accent1, fontSize: 13, breakLine: true } }); r.push({ text: o[1], options: { fontSize: 14, breakLine: i < ov.length - 1, paraSpaceAfter: 14 } }); });
  T(s, r, 8.75, 2.5, 3.7, 3.9, {});
}

// ---------- 21. 솔루션 개요 ----------
pres.addSection({ title: '솔루션' });
{
  const s = S('SOLUTIONS', '임픽스 솔루션 한눈에 보기');
  const layers = [
    ['가시화', '디지털 트윈 · 메타버스 팩토리'],
    ['AI', 'A²Lab · Consense Bot · AI 오케스트레이션'],
    ['업무 시스템', 'MES · POP · EBRS · REMS · ARCFORGE'],
    ['데이터 기반', 'B²Lab (표준 온톨로지 기반 제조 빅데이터)'],
  ];
  layers.forEach((l, i) => {
    const y = 1.8 + i * 1.12;
    s.addShape('roundRect', { x: 0.6, y, w: 2.2, h: 0.98, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: 'none' }, objectName: 'layer-label-bg' });
    T(s, l[0], 0.6, y, 2.2, 0.98, { align: 'center', valign: 'middle', fontSize: 16, bold: true, color: C.background1 });
    s.addShape('roundRect', { x: 2.95, y, w: 6.0, h: 0.98, rectRadius: 0.1, fill: { color: C.background2 }, line: { type: 'none' }, objectName: 'layer-body' });
    T(s, l[1], 3.2, y, 5.6, 0.98, { valign: 'middle', fontSize: 15, bold: true, color: C.text2 });
  });
  s.addShape('roundRect', { x: 9.2, y: 1.8, w: 3.53, h: 4.34, rectRadius: 0.1, fill: { color: C.accent1 }, line: { type: 'none' }, objectName: 'energy-bg' });
  T(s, '에너지 효율화', 9.5, 2.05, 3.0, 0.4, { fontSize: 17, bold: true, color: C.background1 });
  T(s, 'A.ESG\nAI 에이전트 기반 에너지 관리, 탄소배출·RE100 대응\n\nA.Station\nAI 기반 에너지 자립 인프라', 9.5, 2.65, 3.0, 3.3, { fontSize: 15, color: C.background1 });
  T(s, '솔루션별 상세 내용은 「임픽스 제품소개서」를 참고해 주세요.', 0.6, 6.4, 9, 0.35, { fontSize: 14, bold: true, color: C.accent1 });
}

// ---------- 22. 마무리 ----------
{
  const s = pres.addSlide({ masterName: 'DARK' });
  s.addShape('ellipse', { x: 8.6, y: -2.6, w: 8.5, h: 8.5, fill: { color: C.accent1, transparency: 82 }, line: { type: 'none' }, objectName: 'deco-1' });
  T(s, 'THANK YOU', 0.8, 1.2, 6, 0.35, { fontSize: 14, bold: true, color: C.accent2, charSpacing: 3 });
  T(s, '제조 현장의 AX,\n임픽스와 함께 시작하세요', 0.8, 1.85, 9, 1.8, { fontSize: 38, bold: true, color: C.background1 });
  s.addImage({ path: L_ASSET('logo_white_on_navy.png'), x: 0.8, y: 4.3, w: 2.1, h: 1.21, objectName: 'logo', altText: 'IMPIX 로고' });
  T(s, [
    { text: '서울특별시 동대문구 천호대로 375, 3층 (학인빌딩 3F)', options: { breakLine: true, bold: true } },
    { text: 'TEL 02-745-8324    FAX 02-745-8327', options: { breakLine: true } },
    { text: 'www.impix.co.kr', options: { breakLine: true } },
    { text: 'impix@impix.co.kr', options: {} },
  ], 0.8, 5.75, 9, 1.25, { fontSize: 14, color: C.accent5, paraSpaceAfter: 3 });
}

L.save(pres, require('path').join(__dirname, '..', '임픽스_회사소개서_2026.pptx')).then(() => console.log('saved company'));
