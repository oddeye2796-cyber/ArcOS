const L = require('./lib.js');
const path = require('path');
const { T, card, img, circleNum, pill, stat, HEX } = L;
const { pres, C } = L.makeDeck('제품소개서 2026', '임픽스 제품소개서 2026');
const S = (k, t) => L.content(pres, C, k, t);
const A = n => path.join(__dirname, '..', 'assets', n);

const tw = t => [...t].reduce((a, c) => a + (c.charCodeAt(0) > 255 ? 0.17 : 0.1), 0);
const chip = (s, text, x, y, w, h = 0.5, o = {}) => {
  s.addShape('roundRect', { x, y, w, h, rectRadius: 0.1, fill: { color: o.fill || C.background1 }, line: o.nolIne ? { type: 'none' } : { color: o.line || HEX.line, width: 1 }, objectName: 'chip-bg' });
  T(s, text, x, y, w, h, { align: 'center', valign: 'middle', fontSize: o.size || 13, bold: true, color: o.color || C.text2, objectName: 'chip' });
};
const line = (s, x1, y1, x2, y2, color) => s.addShape('line', { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1), flipH: x2 < x1 && y2 > y1 ? false : false, line: { color: color || C.accent3, width: 1.5 }, objectName: 'connector' });
const statement = (s, text, y = 1.55, h = 0.8) => T(s, text, 0.6, y, 12.13, h, { fontSize: 15, color: C.text1, lineSpacingMultiple: 1.1, objectName: 'statement' });
const bullets = (arr, o = {}) => arr.map((t, i) => ({ text: t, options: { breakLine: i < arr.length - 1, paraSpaceAfter: o.gap || 5, bullet: { indent: 12 } } }));

// 3-up card with screenshot, title, subtitle, bullets
function shotCards(s, y, h, items, imgH = 1.9) {
  const n = items.length, gap = 0.29, w = (12.13 - gap * (n - 1)) / n;
  items.forEach((it, i) => {
    const x = 0.6 + i * (w + gap);
    card(s, C, x, y, w, h, { fill: { color: 'FFFFFF' }, line: { color: HEX.line, width: 0.75 } });
    img(s, it.img, x + 0.12, y + 0.12, w - 0.24, imgH);
    T(s, it.title, x + 0.2, y + imgH + 0.3, w - 0.4, 0.4, { fontSize: 17, bold: true, color: C.text2 });
    T(s, it.sub, x + 0.2, y + imgH + 0.72, w - 0.4, 0.55, { fontSize: 11, color: C.accent3 });
    T(s, bullets(it.bul), x + 0.2, y + imgH + 1.3, w - 0.4, h - imgH - 1.4, { fontSize: 11.5 });
  });
}

// ---------- 1. 표지 ----------
pres.addSection({ title: '표지' });
{
  const s = pres.addSlide({ masterName: 'DARK' });
  s.addShape('ellipse', { x: 8.0, y: -2.2, w: 8.5, h: 8.5, fill: { color: C.accent1, transparency: 82 }, line: { type: 'none' }, objectName: 'deco-1' });
  s.addShape('ellipse', { x: 10.2, y: 3.4, w: 6.5, h: 6.5, fill: { color: C.accent2, transparency: 86 }, line: { type: 'none' }, objectName: 'deco-2' });
  T(s, 'PRODUCT GUIDE 2026', 0.8, 1.2, 8, 0.35, { fontSize: 14, bold: true, color: C.accent2, charSpacing: 3 });
  T(s, '제조 AX를 완성하는\n임픽스 솔루션', 0.8, 1.9, 10.8, 2.0, { fontSize: 44, bold: true, color: C.background1, objectName: 'cover-title' });
  T(s, '데이터 표준화에서 AI 자율제어까지, 하나로 잇는 제품소개서', 0.8, 4.2, 10, 0.5, { fontSize: 20, color: C.accent5 });
  s.addImage({ path: A('logo_white_on_navy.png'), x: 0.8, y: 5.75, w: 2.1, h: 1.21, objectName: 'logo', altText: 'IMPIX 로고' });
  T(s, 'Intelligent Information System', 3.3, 6.5, 5, 0.3, { fontSize: 12, color: C.accent5 });
}

// ---------- 2. 목차 ----------
{
  const s = S('CONTENTS', '목차');
  const items = [
    ['솔루션 개요', '고객 과제, 솔루션 맵, 제품 라인업'],
    ['데이터 기반', 'B²Lab, 데이터 표준화, ARCFORGE'],
    ['스마트 제조', 'Smart GMP · HACCP · M Factory'],
    ['AI', 'A²Lab, Consense Bot, AI 오케스트레이션'],
    ['가시화와 에너지', '디지털 트윈, A.ESG, A.Station'],
    ['도입과 성과', '도입 방식, 업종별 구성, 도입 성과, 검증된 기술'],
  ];
  items.forEach((it, i) => {
    const x = 0.6 + (i % 2) * 6.2, y = 1.8 + Math.floor(i / 2) * 1.65;
    card(s, C, x, y, 5.93, 1.45);
    circleNum(s, C, i + 1, x + 0.3, y + 0.43, 0.6);
    T(s, it[0], x + 1.15, y + 0.28, 4.5, 0.45, { fontSize: 19, bold: true, color: C.text2 });
    T(s, it[1], x + 1.15, y + 0.78, 4.5, 0.5, { fontSize: 13, color: C.accent3 });
  });
}

// ---------- 3. 문제와 해법 ----------
pres.addSection({ title: '솔루션 개요' });
{
  const s = S('CHALLENGE & SOLUTION', '흩어진 기술을 하나로 잇는 All-in-One');
  card(s, C, 0.6, 1.75, 5.93, 2.3);
  T(s, '고객이 당면한 문제', 0.9, 1.95, 5.3, 0.4, { fontSize: 17, bold: true, color: C.accent1 });
  T(s, 'AX(AI Transformation)가 필수 경쟁력으로 부상했지만, 현장은 여전히 복잡한 시스템과 개별적으로 운영되는 기술 탓에 데이터 수집·분석·제어가 통합되지 못하고 있습니다.', 0.9, 2.4, 5.35, 1.55, { fontSize: 13.5 });
  s.addShape('roundRect', { x: 6.8, y: 1.75, w: 5.93, h: 2.3, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: 'none' }, objectName: 'solution-bg' });
  T(s, '임픽스의 해결방안', 7.1, 1.95, 5.3, 0.4, { fontSize: 17, bold: true, color: C.accent2 });
  T(s, '26년간 쌓은 노하우로 제조 산업 특화 All-in-One 서비스를 구축했습니다. 빅데이터 구축부터 AI 모델 구축·활용까지, 중소·중견기업의 AX 전환에 필요한 전 과정을 End-to-End로 제공합니다.', 7.1, 2.4, 5.35, 1.55, { fontSize: 13.5, color: C.background1 });
  const dom = [
    ['데이터 플랫폼', '제조 빅데이터, 실시간 엣지 데이터 처리'],
    ['제조 인공지능', '품질 최적화, 설비 예지정비, 머신비전, 자율 제어'],
    ['공장 자동화', '자동화 설비, 로봇, 센서'],
    ['디지털트윈 스튜디오', '3D 모델링과 디지털 트윈, AR/VR'],
    ['인프라 스트럭처', '하이퍼 컨버지드 컴퓨팅, 양방향 제어 엣지 디바이스'],
  ];
  dom.forEach((d, i) => {
    const x = 0.6 + i * 2.45;
    card(s, C, x, 4.35, 2.33, 2.35, { fill: { color: 'FFFFFF' }, line: { color: HEX.line, width: 1 } });
    circleNum(s, C, i + 1, x + 0.22, 4.55, 0.5);
    T(s, d[0], x + 0.22, 5.2, 1.95, 0.55, { fontSize: 13.5, bold: true, color: C.text2, valign: 'middle' });
    T(s, d[1], x + 0.22, 5.8, 1.95, 0.85, { fontSize: 12 });
  });
}

// ---------- 4. 솔루션 맵 ----------
{
  const s = S('SOLUTION MAP', '솔루션 맵');
  const layers = [
    ['가시화', [['디지털 트윈 · 메타버스 팩토리', 4.2]]],
    ['AI', [['A²Lab', 1.5], ['Consense Bot', 1.9], ['AI 오케스트레이션', 2.3]]],
    ['업무 시스템', [['MES', 0.9], ['POP', 0.9], ['EBRS', 1.0], ['REMS', 1.0], ['ARCFORGE', 1.6]]],
    ['데이터 기반', [['B²Lab · 표준 온톨로지 기반 제조 빅데이터', 5.3]]],
  ];
  layers.forEach((l, i) => {
    const y = 1.75 + i * 1.07;
    s.addShape('roundRect', { x: 0.6, y, w: 1.95, h: 0.95, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: 'none' }, objectName: 'layer-label-bg' });
    T(s, l[0], 0.6, y, 1.95, 0.95, { align: 'center', valign: 'middle', fontSize: 16, bold: true, color: C.background1 });
    s.addShape('roundRect', { x: 2.7, y, w: 6.65, h: 0.95, rectRadius: 0.1, fill: { color: C.background2 }, line: { type: 'none' }, objectName: 'layer-body' });
    let cx = 2.9;
    l[1].forEach(([t, w]) => { chip(s, t, cx, y + 0.23, w, 0.5); cx += w + 0.15; });
  });
  s.addShape('roundRect', { x: 0.6, y: 6.03, w: 8.75, h: 0.72, rectRadius: 0.1, fill: { color: 'FFFFFF' }, line: { color: HEX.line, width: 1, dashType: 'dash' }, objectName: 'legacy-bg' });
  T(s, [{ text: '레거시 시스템  ', options: { bold: true, color: C.text2 } }, { text: 'ERP · MES · SCADA · PLC · QMS · WMS  (교체 없이 연계)', options: { color: C.accent3 } }], 0.85, 6.03, 8.3, 0.72, { fontSize: 13.5, valign: 'middle' });
  s.addShape('roundRect', { x: 9.6, y: 1.75, w: 3.13, h: 5.0, rectRadius: 0.1, fill: { color: C.accent1 }, line: { type: 'none' }, objectName: 'energy-bg' });
  T(s, '에너지 효율화', 9.9, 1.98, 2.6, 0.4, { fontSize: 17, bold: true, color: C.background1 });
  chip(s, 'A.ESG', 9.9, 2.6, 2.55, 0.5, { nolIne: true });
  T(s, 'AI 에이전트 협업 기반 에너지 최적화, 탄소배출·RE100 대응', 9.9, 3.2, 2.55, 1.0, { fontSize: 13, color: C.background1 });
  chip(s, 'A.Station', 9.9, 4.45, 2.55, 0.5, { nolIne: true });
  T(s, 'AI로 설계·운영하는 에너지 자립형 인프라', 9.9, 5.05, 2.55, 1.0, { fontSize: 13, color: C.background1 });
}

// ---------- 4-2. 플랫폼 아키텍처 ----------
{
  const s = S('PLATFORM ARCHITECTURE', '임픽스 플랫폼 아키텍처');
  const X0 = 0.6, LW = 1.7, BX = 2.4, BW = 7.2, GAP = 0.1;
  const rows = [
    { l: '사용자 접점', sub: '웹 · 태블릿 · 모바일', h: 0.62, items: ['경영진', '공장 관리자', '현장 작업자', '품질 · 설비 담당'] },
    { l: '가시화', sub: 'Visualization', h: 0.72, items: ['디지털 트윈 · 메타버스 팩토리', 'A.ESG 통합관제'] },
    { l: 'AI', sub: 'Intelligence', h: 0.82, items: ['A²Lab', 'Consense Bot', 'AI 오케스트레이션'], note: '온프레미스 sLM · GPU 서버 (사내 구축)' },
    { l: '업무 시스템', sub: 'Applications', h: 0.88, items: ['Smart GMP', 'Smart HACCP', 'Smart M Factory', 'ARCFORGE'], note: 'MES · POP · EBRS · REMS · SCM · WMS · QMS' },
    { l: '데이터 기반', sub: 'B²Lab', h: 1.08, items: ['C²  수집 · 통합', 'D²  저장 · 처리', 'E²  모니터링'], note: 'AAS · OPC-UA · KS X 9101 표준 데이터 모델', flow: true },
    { l: '현장 · 설비', sub: 'Field', h: 0.62, items: ['PLC · 센서 · 설비', '로봇 · AGV', '기존 ERP · SCADA'] },
  ];
  let y = 1.6;
  rows.forEach((r, i) => {
    const dark = i === 4;
    s.addShape('roundRect', { x: X0, y, w: LW, h: r.h, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: 'none' }, objectName: 'arch-label-bg' });
    T(s, [{ text: r.l, options: { bold: true, fontSize: 14, color: C.background1, breakLine: true } }, { text: r.sub, options: { fontSize: 10.5, color: C.accent5 } }], X0, y, LW, r.h, { align: 'center', valign: 'middle' });
    s.addShape('roundRect', { x: BX, y, w: BW, h: r.h, rectRadius: 0.1, fill: { color: dark ? 'DCE8F6' : C.background2 }, line: { type: 'none' }, objectName: 'arch-body-bg' });
    const n = r.items.length, pad = 0.15, noteH = r.note ? 0.3 : 0;
    const cw = (BW - pad * 2 - 0.1 * (n - 1)) / n, ch = r.h - 0.24 - noteH;
    r.items.forEach((t, k) => {
      const cx = BX + pad + k * (cw + 0.1);
      chip(s, t, cx, y + 0.12, cw, ch, { size: 11, nolIne: true });
      if (r.flow && k < n - 1) T(s, '›', cx + cw - 0.02, y + 0.12, 0.14, ch, { fontSize: 14, bold: true, color: C.accent1, align: 'center', valign: 'middle' });
    });
    if (r.note) T(s, r.note, BX + pad, y + r.h - noteH - 0.05, BW - pad * 2, noteH, { fontSize: 11.5, color: C.accent3, align: 'center', valign: 'middle' });
    y += r.h + GAP;
  });
  const ey = 1.6, eh = y - GAP - 1.6;
  s.addShape('roundRect', { x: 9.8, y: ey, w: 2.93, h: eh, rectRadius: 0.1, fill: { color: C.accent1 }, line: { type: 'none' }, objectName: 'arch-energy-bg' });
  T(s, '에너지 효율화', 10.05, ey + 0.2, 2.45, 0.4, { fontSize: 15, bold: true, color: C.background1 });
  chip(s, 'A.ESG', 10.05, ey + 0.75, 2.43, 0.5, { nolIne: true, size: 12 });
  T(s, '설비별 AI 에이전트가 에너지 흐름을 예측 · 최적화', 10.05, ey + 1.32, 2.43, 0.95, { fontSize: 11.5, color: C.background1 });
  chip(s, 'A.Station', 10.05, ey + 2.4, 2.43, 0.5, { nolIne: true, size: 12 });
  T(s, 'AI로 설계 · 운영하는 에너지 자립형 인프라', 10.05, ey + 2.97, 2.43, 0.8, { fontSize: 11.5, color: C.background1 });
  T(s, '데이터 기반 · 업무 시스템과 연계해 공정 데이터와 에너지 데이터를 함께 분석합니다.', 10.05, ey + eh - 1.15, 2.43, 0.95, { fontSize: 11, color: C.background1, valign: 'bottom' });
}

// ---------- 5. 제품 라인업 ----------
{
  const s = S('PRODUCT LINEUP', '제품 라인업');
  const P = [
    ['데이터 기반', 'B²Lab', '정형·비정형·반정형 데이터를 수집·검증·매핑해 표준 온톨로지로 제공합니다.'],
    ['업무 시스템', 'ARCFORGE', '표준 데이터 개발 플랫폼. 노코드/로우코드로 업무 앱과 공정 화면을 직접 구축합니다.'],
    ['업무 시스템', 'Smart Factory 스위트', 'MES, POP, EBRS, REMS 등 업종별 모듈을 골라 구성합니다.'],
    ['AI', 'A²Lab', '설비 데이터로 품질(OK/NG)을 예측하고 공정 설정값을 제안하는 통합 자율제조 플랫폼입니다.'],
    ['AI', 'Consense Bot', '사내 규정·SOP·품질기록에서 출처를 달아 답하는 온프레미스 sLM 챗봇입니다.'],
    ['AI', 'AI 오케스트레이션', '여러 AI 에이전트의 판단을 교차 검증하고 공정 제어를 조율합니다.'],
    ['가시화', '디지털 트윈', '공장·라인·설비를 웹 브라우저의 3D 화면으로 실시간 가시화합니다.'],
    ['에너지', 'A.ESG', '에너지 흐름을 AI 에이전트가 예측·최적화하고 탄소배출과 RE100을 관리합니다.'],
    ['에너지', 'A.Station', 'AI로 설계·운영하는 에너지 자립형 인프라 플랫폼입니다.'],
  ];
  P.forEach((p, i) => {
    const x = 0.6 + (i % 3) * 4.14, y = 1.75 + Math.floor(i / 3) * 1.7;
    card(s, C, x, y, 3.85, 1.55);
    pill(s, C, p[0], x + 0.25, y + 0.17, 1.15, 0.3, { size: 11, fill: p[0] === '에너지' ? C.accent2 : p[0] === 'AI' ? C.accent1 : C.accent3, color: p[0] === '에너지' ? C.text2 : C.background1 });
    T(s, p[1], x + 0.25, y + 0.5, 3.4, 0.38, { fontSize: 16, bold: true, color: C.text2 });
    T(s, p[2], x + 0.25, y + 0.9, 3.4, 0.62, { fontSize: 11 });
  });
}

// ---------- 6. B²Lab ----------
pres.addSection({ title: '데이터 기반' });
{
  const s = S('DATA FOUNDATION', 'B²Lab | 제조 빅데이터 최적화 플랫폼');
  statement(s, '사용자가 보유한 데이터의 수집, 저장·처리, 모니터링을 지원합니다. 전사에서 발생하는 정형·비정형·반정형 데이터를 통합 연계해 Raw Data를 안정적으로 확보하고, 활용성을 높이는 모듈을 제공합니다.', 1.5, 0.85);
  pill(s, C, 'B²Lab  =  C²  +  D²  +  E²', 0.6, 2.6, 3.8, 0.5, { size: 16 });
  const cols = [
    ['C²', 'Complex × Collaboration', '데이터 수집·통합', ['표준 프로토콜 기반 실시간 수집', 'OPC-UA, Automation ML 지원', 'AAS 프로파일 구현', 'Kafka 기반 메시징 시스템', 'Edge 활용 데이터 전송', '산업용 표준 프로토콜 변환']],
    ['D²', 'Datalake × Dataflow', '데이터 저장·처리', ['다양한 데이터 유형 관리', '정형·비정형·시계열 데이터 저장', '데이터 카탈로그 관리', '대화식 쿼리와 샌드박스 환경', '목적별 데이터 변환 처리', '데이터 신뢰성 및 보안 관리']],
    ['E²', 'Enterprise Reporting × Expression', '데이터 모니터링', ['실시간 모니터링 시스템', '고속 데이터 시각화', '데이터 탐색 및 마이닝', 'ML/DL 모델 탐색', '직관적 사용자 인터페이스', 'UI 기반 분석 결과 시각화']],
  ];
  cols.forEach((c, i) => {
    const x = 0.6 + i * 4.14;
    card(s, C, x, 3.3, 3.85, 3.5);
    s.addShape('ellipse', { x: x + 0.25, y: 3.5, w: 0.62, h: 0.62, fill: { color: C.accent1 }, line: { type: 'none' }, objectName: 'mod-bg' });
    T(s, c[0], x + 0.25, 3.5, 0.62, 0.62, { align: 'center', valign: 'middle', fontSize: 16, bold: true, color: C.background1 });
    T(s, c[2], x + 1.05, 3.48, 2.6, 0.35, { fontSize: 16, bold: true, color: C.text2 });
    T(s, c[1], x + 1.05, 3.85, 2.7, 0.3, { fontSize: 10.5, color: C.accent3 });
    T(s, bullets(c[3], { gap: 4 }), x + 0.25, 4.35, 3.4, 2.4, { fontSize: 13 });
  });
}

// ---------- 7. B²Lab 주요 기능 ----------
{
  const s = S('DATA FOUNDATION', 'B²Lab 주요 기능');
  shotCards(s, 1.75, 5.0, [
    { img: 'b2_feat1.jpg', title: '데이터 수집·통합 (C²)', sub: '장비·센서 데이터를 빠르고 안정적으로 수집', bul: ['표준 프로토콜 기반 실시간 데이터 수집', 'AAS 기반 설비 데이터 구조화', 'Edge 기술 기반 IT 인프라 및 클라우드 연동'] },
    { img: 'b2_feat2.jpg', title: '데이터 저장·처리 (D²)', sub: '목적에 맞게 가공·표준화해 저장', bul: ['정형·시계열 데이터의 통합 가공 및 저장', 'AI·시각화·집계 등 목적별 자동 데이터셋 처리', '데이터 카탈로그 기반 메타데이터 관리'] },
    { img: 'b2_feat3.jpg', title: '데이터 모니터링 (E²)', sub: '현장 데이터를 직관적으로 시각화', bul: ['다양한 장비·센서 데이터의 실시간 통합 모니터링', '고속 데이터 시각화 및 직관적인 대시보드 UI', 'ML/DL 기반 이상 탐지 및 패턴 분석'] },
  ], 2.0);
}

// ---------- 8. 데이터 표준화 ----------
{
  const s = S('DATA FOUNDATION', '데이터 표준화 | AAS · OPC-UA · KS X 9101');
  statement(s, '표준 데이터 구조로 설비·시스템 간 단절된 데이터를 연결하고, AI 분석과 ESG 대응까지 이어질 수 있는 구조를 만듭니다.', 1.5, 0.6);
  const std = [
    ['AAS', '데이터 구조화 및 계층화', '데이터 정의', true],
    ['OPC-UA', '설비마다 다른 형식을 표준화 방식으로 통일', '설비 연결', true],
    ['KS X 9101', '이기종 시스템과 표준 연계', '표준 연계', false],
  ];
  std.forEach((d, i) => {
    const y = 2.3 + i * 1.5;
    card(s, C, 0.6, y, 5.5, 1.35);
    pill(s, C, d[0], 0.85, y + 0.22, 1.8, 0.5, { size: 15 });
    if (d[3]) pill(s, C, '특허 보유', 2.8, y + 0.3, 1.1, 0.34, { size: 11, fill: C.accent4, color: C.text2 });
    T(s, d[1], 0.85, y + 0.82, 5.0, 0.4, { fontSize: 13 });
    T(s, d[2], 4.45, y + 0.3, 1.5, 0.4, { fontSize: 15, bold: true, color: C.accent1, align: 'right' });
  });
  const f = [
    ['국제·국가 표준 기반', 'IEC·KS 등 공신력 있는 표준으로 설계해 글로벌 공급망과 국내 시스템 모두 호환'],
    ['솔루션 간 연결성', 'AAS 기반 자산 정보 구조화 템플릿으로 솔루션 간 연결성 보장'],
    ['쉬운 웹 모델링 UI', '드래그 앤 드롭 방식으로 전문 지식 없이도 AAS 생성 가능'],
    ['통신 자동 매핑', 'OPC-UA와 AAS ID를 자동 연동해 설비와 시스템 간 통신 연결 단순화'],
    ['메시지 표준 연계', 'KS X 9101 기반 메시지 적용으로 이기종 시스템 간 표준 연계'],
    ['글로벌 진출 기반', '다양한 산업에 연결 가능한 통합 운영체계로 글로벌 진출 기반 마련'],
  ];
  T(s, '특장점', 6.4, 2.3, 3, 0.4, { fontSize: 17, bold: true, color: C.text2 });
  f.forEach((d, i) => {
    const x = 6.4 + (i % 2) * 3.2, y = 2.8 + Math.floor(i / 2) * 1.35;
    card(s, C, x, y, 3.08, 1.25, { fill: { color: 'FFFFFF' }, line: { color: HEX.line, width: 1 } });
    T(s, d[0], x + 0.18, y + 0.1, 2.75, 0.32, { fontSize: 13.5, bold: true, color: C.accent1 });
    T(s, d[1], x + 0.18, y + 0.45, 2.75, 0.78, { fontSize: 11.5 });
  });
}

// ---------- 9. ARCFORGE ----------
{
  const s = S('DATA FOUNDATION', 'ARCFORGE | 표준 데이터 개발 플랫폼');
  statement(s, '자체 IT 인력을 보유한 기업이 기성 MES에 종속되지 않고, 노코드/로우코드(바이브 코딩)로 업무 앱과 공정 화면을 직접 구축·운영하는 플랫폼입니다. 기존 코드와 DB를 그대로 이어받아 마이그레이션할 수 있습니다.', 1.5, 0.9);
  const y = 2.75;
  [['B²Lab', '표준 온톨로지 데이터', C.background2, C.text2, C.accent3], ['ARCFORGE', '노코드/로우코드 · 바이브 코딩', C.text2, C.background1, C.accent5], ['업무 앱', '작업지시서 · 생산 공정 뷰 · 일별 현황판', C.background2, C.text2, C.accent3]].forEach((b, i) => {
    const x = 0.6 + i * 4.5;
    s.addShape('roundRect', { x, y, w: 3.13, h: 1.45, rectRadius: 0.1, fill: { color: b[2] }, line: { type: 'none' }, objectName: 'flow-bg' });
    T(s, b[0], x + 0.2, y + 0.2, 2.75, 0.45, { fontSize: 19, bold: true, color: b[3], align: 'center' });
    T(s, b[1], x + 0.2, y + 0.75, 2.75, 0.6, { fontSize: 12.5, color: b[4], align: 'center' });
    if (i < 2) s.addShape('rightArrow', { x: x + 3.3, y: y + 0.5, w: 0.9, h: 0.45, fill: { color: C.accent1 }, line: { type: 'none' }, objectName: 'flow-arrow' });
  });
  const cards = [
    ['누구에게 맞나요', '자체 IT·전산 인력을 보유해 현장 화면과 업무 로직을 직접 만들고 싶은 기업'],
    ['무엇을 만드나요', '표준 MES로 표현하기 어려운 고유 공정의 화면과 업무 로직을 사내에서 직접 구현'],
    ['어떤 점이 달라지나요', '현장 요구 변경을 외주 개발 대기 없이 반영하고, 태블릿과 대형 현황판을 같은 컴포넌트로 구성'],
  ];
  cards.forEach((c, i) => {
    const x = 0.6 + i * 4.14;
    card(s, C, x, 4.55, 3.85, 2.2);
    T(s, c[0], x + 0.28, 4.75, 3.3, 0.4, { fontSize: 16, bold: true, color: C.accent1 });
    T(s, c[1], x + 0.28, 5.25, 3.3, 1.4, { fontSize: 13.5 });
  });
}

// ---------- 10. Smart Factory 스위트 ----------
pres.addSection({ title: '스마트 제조' });
{
  const s = S('SMART MANUFACTURING', 'Smart Factory 스위트 | 업종에 맞춰 조합하는 제조 운영');
  statement(s, '제약·식품·일반 제조 등 업종별 규제와 품질 기준이 다르기 때문에, 범용 스마트팩토리와 함께 GMP·HACCP에 특화된 전문 솔루션을 모듈로 제공해 업종별로 최적화된 도입을 지원합니다.', 1.5, 0.9);
  const cols = [
    ['Smart GMP Factory', '제약 · 바이오 · 건강기능식품', 'GMP 대응 및 공정 최적화 통합 품질관리 플랫폼', ['EBRS', 'EBS', 'REMS']],
    ['Smart HACCP Factory', '식품 · 건강기능식품', '안전한 식품 생산 신뢰성 확보', ['MES', '공정관리·전자문서', '실시간 모니터링', 'LOT Tracking']],
    ['Smart M Factory', '제조 생산관리', '품질 최적화를 위한 제조 생산 관리 시스템', ['MES', 'N-POP', 'SCM', 'WMS', 'QMS']],
  ];
  cols.forEach((c, i) => {
    const x = 0.6 + i * 4.14;
    card(s, C, x, 2.65, 3.85, 3.25);
    s.addShape('roundRect', { x: x + 0.2, y: 2.85, w: 3.45, h: 0.6, rectRadius: 0.3, fill: { color: C.accent1 }, line: { type: 'none' }, objectName: 'title-pill' });
    T(s, c[0], x + 0.2, 2.85, 3.45, 0.6, { align: 'center', valign: 'middle', fontSize: 16, bold: true, color: C.background1 });
    T(s, c[1], x + 0.25, 3.6, 3.35, 0.3, { fontSize: 12.5, color: C.accent3, align: 'center' });
    T(s, c[2], x + 0.25, 3.95, 3.35, 0.65, { fontSize: 14, bold: true, color: C.text2, align: 'center' });
    let cx = x + 0.25, cy = 4.85;
    c[3].forEach(m => {
      const w = Math.max(0.85, tw(m) + 0.4);
      if (cx + w > x + 3.65) { cx = x + 0.25; cy += 0.55; }
      chip(s, m, cx, cy, w, 0.42, { size: 11.5 }); cx += w + 0.08;
    });
  });
  card(s, C, 0.6, 6.1, 12.13, 0.7, { fill: { color: C.text2 } });
  T(s, [{ text: 'MES 코어  ', options: { bold: true, color: C.accent2 } }, { text: '일반 제조 · 사출 특화 · 식품 특화 · 화장품 특화 중 업종에 맞는 MES를 선택하고, 품질·기록 모듈을 조합합니다.', options: { color: C.background1 } }], 0.9, 6.1, 11.6, 0.7, { fontSize: 13.5, valign: 'middle' });
}

// ---------- 11. Smart GMP ----------
{
  const s = S('SMART MANUFACTURING', 'Smart GMP Factory | 주요 기능');
  statement(s, 'EBRS를 포함해 품질 시스템(PQS) 전반을 디지털화하는 확장형 GMP 운영 플랫폼으로, 품질과 생산성을 동시에 높이는 AI 기반 실시간 품질 판단 및 공정 최적화 솔루션으로 진화합니다.', 1.5, 0.8);
  shotCards(s, 2.45, 4.35, [
    { img: 'gmp1.jpg', title: 'EBRS', sub: 'Electronic Batch Records System', bul: ['수기 문서를 전자화해 누락·오류 방지', '로그 분석과 재고 회전 향상으로 주기 시간 단축', '일련번호 시스템으로 위조 방지, 글로벌 규제 대응'] },
    { img: 'gmp2.jpg', title: 'EBS', sub: 'Enterprise Backup Solution', bul: ['추적이 어려웠던 제약 설비 데이터를 실시간 자동 수집', '표준 시간 기반 데이터 정규화', '정형화된 이력으로 설비 수명·유지보수 예측'] },
    { img: 'gmp3.jpg', title: 'REMS', sub: 'Room Environment Monitoring System', bul: ['실시간 환경 데이터 자동 수집 및 시각화', 'CFR Part 11, GAMP5 등 글로벌 GMP 기준 준수', '이력 관리와 이상 감지로 공정 안정성 향상'] },
  ], 1.5);
}

// ---------- 12. Smart HACCP ----------
{
  const s = S('SMART MANUFACTURING', 'Smart HACCP Factory | 주요 기능');
  statement(s, '공정설비 지능화를 위해 데이터 수집·분석 기술을 적용한 식음료업체 최적 기능 솔루션입니다. 제품 제조 이력을 확인하고 불량 원인을 추적하며, CCP 한계 기준을 벗어나면 즉시 알람을 전송합니다.', 1.5, 0.8);
  const m = [
    ['MES', '제조현장 생산과정 관리 및 제조 실행', ['제조설비 기준정보, 실시간 Tag, 설비 PV 값 자동 기록', '라인·공정별 생산 현황 실시간 집계', '계획-실적 비교 분석으로 생산관리 정밀도 향상']],
    ['공정관리 및 전자문서', '자료의 신뢰성과 활용성 확보', ['공정·설비·생산 데이터의 자동 수집·기록', '공정별 작업 상태 및 설정 값 확인', '전 공정 페이퍼리스화']],
    ['실시간 모니터링', '3D 영상과 현황판 기반', ['세부 설비별 실시간 상태 모니터링', '기간별 지시 대비 생산 실적 현황 분석', '생산 시작·종료 및 현장 호출 정보 자동 업데이트']],
    ['LOT Tracking', '생산 LOT 단위 추적을 위한 ID 부여·관리', ['입고·칭량 원료 QR 관리로 투입 원료 LOT 매칭', '모든 제품의 생산·공정·품질 데이터 확인', '완제품 출하 파렛트/개별 제품 LOT 추적']],
  ];
  m.forEach((c, i) => {
    const x = 0.6 + (i % 2) * 6.2, y = 2.5 + Math.floor(i / 2) * 2.2;
    card(s, C, x, y, 5.93, 2.05);
    circleNum(s, C, i + 1, x + 0.25, y + 0.2, 0.5);
    T(s, c[0], x + 0.95, y + 0.15, 4.8, 0.35, { fontSize: 16, bold: true, color: C.text2 });
    T(s, c[1], x + 0.95, y + 0.5, 4.8, 0.3, { fontSize: 12, color: C.accent3 });
    T(s, bullets(c[2], { gap: 2 }), x + 0.25, y + 0.9, 5.45, 1.1, { fontSize: 12.5 });
  });
}

// ---------- 13. Smart M Factory ----------
{
  const s = S('SMART MANUFACTURING', 'Smart M Factory | 주요 기능 (1/2)');
  statement(s, '임픽스의 스마트 팩토리 노하우를 집약한 생산관리 솔루션입니다. 생산성과 가동률을 높이고 원가를 절감하며, 실시간 품질 관리와 현장 모니터링으로 업무를 간소화합니다.', 1.5, 0.8);
  shotCards(s, 2.45, 4.35, [
    { img: 'mfac1.jpg', title: 'MES', sub: 'Manufacturing Execution System', bul: ['제조 설비 및 생산 공정 실시간 모니터링', '생산 전 과정의 데이터 기반 기록 관리', '생산성 개선과 품질 관리의 핵심 데이터 실시간 제공'] },
    { img: 'mfac2.jpg', title: 'N-POP', sub: 'Next generation-Point of Production', bul: ['설비 기준정보, 실시간 Tag, Preset·PV 값 자동 기록', '라인·공정별 생산 현황 실시간 집계', '계획-실적 비교 분석으로 생산관리 정밀도 향상'] },
    { img: 'mfac3.jpg', title: 'SCM', sub: 'Supply Chain Management', bul: ['원재료, 외주가공, 자재 등 공급망 전 과정 전산화', '발주서, 납품예정일, 품질관리 등 협력사 연계', '정확한 수급 관리와 납기 대응력 향상'] },
  ], 1.5);
}
{
  const s = S('SMART MANUFACTURING', 'Smart M Factory | 주요 기능 (2/2)');
  [['mfac_b1.jpg', 'WMS', 'Warehouse Management System', ['입·출고, 재고, LOT 추적 등 물류 프로세스를 체계적으로 관리', '바코드 정보와 출하 정보를 매핑해 실시간 전산 추적', '재고 정확도 향상 및 물류 운영 효율화']],
   ['mfac_b2.jpg', 'QMS', 'Quality Management System', ['생산 중 발생하는 품질 데이터를 표준화해 수집·분석', '품질 기준정보 및 검사 요소 관리로 불량률 감소', '일관된 품질 시스템 구축으로 제품 경쟁력 강화']]].forEach((c, i) => {
    const x = 0.6 + i * 6.2;
    card(s, C, x, 1.75, 5.93, 5.0, { fill: { color: 'FFFFFF' }, line: { color: HEX.line, width: 0.75 } });
    img(s, c[0], x + 0.15, 1.9, 5.63, 2.75);
    T(s, c[1], x + 0.3, 4.8, 1.4, 0.4, { fontSize: 18, bold: true, color: C.text2 });
    T(s, c[2], x + 1.5, 4.85, 4.3, 0.35, { fontSize: 12, color: C.accent3 });
    T(s, bullets(c[3], { gap: 4 }), x + 0.3, 5.3, 5.4, 1.4, { fontSize: 13 });
  });
}

// ---------- 14. A²Lab ----------
pres.addSection({ title: 'AI' });
{
  const s = S('AI PLATFORM', 'A²Lab | 통합 자율제조 플랫폼');
  pill(s, C, 'GS인증 1등급', 10.75, 0.78, 1.98, 0.38, { size: 12, fill: C.accent4, color: C.text2 });
  statement(s, '설비에서 들어오는 공정 데이터(온도·압력·진공·사이클타임 등)로 제품 품질을 미리 예측하고, 양품 확률이 높은 공정 설정값을 제안하며, 예측 모델의 성능까지 지표로 관리합니다.', 1.5, 0.8);
  [['품질 사전 예측', '1분 구간마다 OK/NG를 예측하고 PLC 판정과 대조해 정확도를 관리합니다.'], ['공정 설정값 제안', '같은 모델로 양품 확률이 가장 높은 공정 설정값을 유전알고리즘으로 찾아 제안합니다.'], ['예측 성능 관리', '5대 성능지표·혼동행렬·변수 중요도로 예측의 근거를 설명합니다.']].forEach((c, i) => {
    const x = 0.6 + i * 4.14;
    card(s, C, x, 2.5, 3.85, 1.85);
    circleNum(s, C, i + 1, x + 0.25, 2.68, 0.5);
    T(s, c[0], x + 0.95, 2.72, 2.8, 0.4, { fontSize: 16, bold: true, color: C.text2 });
    T(s, c[1], x + 0.25, 3.3, 3.4, 1.0, { fontSize: 12.5 });
  });
  T(s, '데이터에서 현장 활용까지 하나의 흐름', 0.6, 4.55, 8, 0.35, { fontSize: 15, bold: true, color: C.accent1 });
  const st = [
    ['제조설비 빅데이터 구축', ['데이터 수집: 설비의 비정형·정형 데이터 자동 수집', '데이터 저장: 표준화·최적화해 데이터 레이크에 저장']],
    ['AI 모델 구축', ['제조공정 데이터 전처리, AI 모델 학습·검증', '공정 맞춤형 AI 모델 구축·추론']],
    ['AI 현장 활용', ['설비 데이터 실시간 모니터링', '공정 품질 예측']],
  ];
  st.forEach((c, i) => {
    const x = 0.6 + i * 4.14;
    s.addShape('roundRect', { x, y: 5.0, w: 3.85, h: 1.78, rectRadius: 0.1, fill: { color: i === 2 ? C.text2 : 'FFFFFF' }, line: { color: i === 2 ? HEX.navy : HEX.line, width: 1 }, objectName: 'pipe-bg' });
    T(s, c[0], x + 0.25, 5.1, 3.4, 0.4, { fontSize: 15, bold: true, color: i === 2 ? C.accent2 : C.text2 });
    T(s, bullets(c[1], { gap: 3 }), x + 0.25, 5.55, 3.4, 1.2, { fontSize: 12, color: i === 2 ? C.background1 : C.text1 });
    if (i < 2) s.addShape('rightArrow', { x: x + 3.88, y: 5.72, w: 0.25, h: 0.35, fill: { color: C.accent1 }, line: { type: 'none' }, objectName: 'pipe-arrow' });
  });
}

// ---------- 15. Consense Bot ----------
{
  const s = S('AI PLATFORM', 'Consense Bot | 고규제 산업용 컴플라이언스 챗봇');
  statement(s, '사내 기준서와 제조 지침을 학습한 온프레미스 sLM이 폐쇄망 안에서 질의에 답하고, 감사 대응과 제조기록서 초안 작성을 지원합니다. 모든 답변에는 근거 문서 링크가 붙습니다.', 1.5, 0.8);
  T(s, '이렇게 활용합니다', 0.6, 2.55, 5, 0.4, { fontSize: 17, bold: true, color: C.text2 });
  [['감사·실사 대응', '식약처·FDA 실사 질의에 사내 SOP 근거를 붙여 답변 초안을 작성'], ['일탈 원인 분석', '배치 일탈 발생 시 관련 기준서 조항을 자동 대조해 원인 후보 제시'], ['작업 표준 질의', '신입 작업자가 표준 작업 절차를 자연어로 질의']].forEach((c, i) => {
    const y = 3.05 + i * 1.2;
    card(s, C, 0.6, y, 6.2, 1.07);
    T(s, c[0], 0.85, y + 0.12, 5.7, 0.35, { fontSize: 15, bold: true, color: C.accent1 });
    T(s, c[1], 0.85, y + 0.5, 5.7, 0.55, { fontSize: 13 });
  });
  s.addShape('roundRect', { x: 7.3, y: 2.55, w: 5.43, h: 4.2, rectRadius: 0.1, fill: { color: 'FFFFFF' }, line: { color: HEX.navy, width: 1.5, dashType: 'dash' }, objectName: 'secure-zone' });
  T(s, '방화벽 내부 · 외부 클라우드 전송 없음', 7.55, 2.68, 4.9, 0.35, { fontSize: 13, bold: true, color: C.accent1, align: 'center' });
  chip(s, '사내 규정 · SOP · 품질기록', 7.8, 3.2, 4.43, 0.75, { fill: C.background2, nolIne: true, size: 14 });
  s.addShape('downArrow', { x: 9.7, y: 4.0, w: 0.6, h: 0.45, fill: { color: C.accent1 }, line: { type: 'none' }, objectName: 'down-arrow-1' });
  s.addShape('roundRect', { x: 7.8, y: 4.5, w: 4.43, h: 0.85, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: 'none' }, objectName: 'slm-bg' });
  T(s, '온프레미스 sLM (사내 GPU 서버)', 7.8, 4.5, 4.43, 0.85, { align: 'center', valign: 'middle', fontSize: 14, bold: true, color: C.background1 });
  s.addShape('downArrow', { x: 9.7, y: 5.4, w: 0.6, h: 0.45, fill: { color: C.accent1 }, line: { type: 'none' }, objectName: 'down-arrow-2' });
  chip(s, '출처 링크가 붙은 답변 · 기록서 초안', 7.8, 5.9, 4.43, 0.65, { fill: C.background2, nolIne: true, size: 13 });
}

// ---------- 16. AI 오케스트레이션 ----------
{
  const s = S('AI PLATFORM', 'AI 오케스트레이션 | 다중 AI 에이전트 슈퍼바이저');
  statement(s, 'A²Lab에 오케스트레이션 모듈을 더한 플랫폼입니다. 품질·설비·에너지 등 여러 AI 에이전트의 상충하는 제어 판단을 교차 검증하고, 안전 임계치를 넘는 명령은 사람의 승인을 거치도록 중재합니다.', 1.5, 0.8);
  s.addShape('roundRect', { x: 0.6, y: 2.6, w: 7.4, h: 4.15, rectRadius: 0.1, fill: { color: C.background2 }, line: { type: 'none' }, objectName: 'arch-bg' });
  s.addShape('roundRect', { x: 2.5, y: 2.85, w: 3.6, h: 0.85, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: 'none' }, objectName: 'sup-bg' });
  T(s, '슈퍼바이저 에이전트', 2.5, 2.85, 3.6, 0.85, { align: 'center', valign: 'middle', fontSize: 15, bold: true, color: C.background1 });
  [0, 1, 2].forEach(i => {
    const cx = 1.0 + i * 2.35;
    line(s, 4.3, 3.7, cx + 1.05, 4.55, C.accent3);
  });
  [['품질 예측\n에이전트'], ['설비 예지\n에이전트'], ['에너지 제어\n에이전트']].forEach((a, i) => {
    const x = 1.0 + i * 2.35;
    s.addShape('roundRect', { x, y: 4.55, w: 2.1, h: 1.0, rectRadius: 0.1, fill: { color: 'FFFFFF' }, line: { color: C.accent1, width: 1.5 }, objectName: 'agent-bg' });
    T(s, a[0], x, 4.55, 2.1, 1.0, { align: 'center', valign: 'middle', fontSize: 13.5, bold: true, color: C.text2 });
  });
  T(s, '에이전트 간 충돌을 막고 상호 의존성을 조율합니다', 0.9, 5.85, 6.8, 0.4, { fontSize: 13, color: C.accent3, align: 'center' });
  [['상호 교차 검증', '에이전트의 판단을 서로 대조해 충돌하는 제어 결정을 중재'], ['사람 승인 게이트', '안전 임계치를 넘는 고위험 명령은 승인 후에만 발령'], ['판단 근거 감사 기록', '자동 제어 결정의 근거를 기록해 사후 추적과 원인 규명']].forEach((c, i) => {
    const y = 2.6 + i * 1.42;
    card(s, C, 8.3, y, 4.43, 1.3);
    circleNum(s, C, i + 1, 8.55, y + 0.4, 0.5);
    T(s, c[0], 9.25, y + 0.15, 3.3, 0.35, { fontSize: 15, bold: true, color: C.text2 });
    T(s, c[1], 9.25, y + 0.55, 3.35, 0.7, { fontSize: 12.5 });
  });
}

// ---------- 17. 디지털 트윈 ----------
pres.addSection({ title: '가시화와 에너지' });
{
  const s = S('VISUALIZATION', '디지털 트윈 | 3D 공정 가시화');
  statement(s, '공장 설비 배치와 실시간 가동 상태, 병목 구간을 3차원 공간에서 한눈에 파악합니다. 생산 라인의 센서 값, 불량 알람, 물류 AGV 위치를 웹 3D 화면에 실시간으로 보여 줍니다.', 1.5, 0.8);
  [['ss_pharma1.jpg', '종근당 메타버스 팩토리'], ['ss_auto3.jpg', '우성정공 K-스마트 등대공장'], ['ss_etc2.jpg', '엘앤에프 지능형 공장']].forEach((c, i) => {
    const x = 0.6 + i * 4.14;
    card(s, C, x, 2.5, 3.85, 2.55, { fill: { color: 'FFFFFF' }, line: { color: HEX.line, width: 0.75 } });
    img(s, c[0], x + 0.1, 2.6, 3.65, 2.1);
    T(s, c[1], x + 0.15, 4.72, 3.55, 0.3, { fontSize: 12.5, bold: true, color: C.accent3, align: 'center' });
  });
  [['실시간 3D 가시화', '센서 값, 불량 알람, 물류 AGV 위치를 3D 화면에 실시간 렌더링'], ['웹 브라우저로 접속', '고가의 별도 클라이언트 설치 없이 현장 가상 순찰이 가능'], ['원격 통합 관제', '흩어진 사업장의 라인 가동률을 본사에서 관제하고, 설비 배치 변경을 시공 전에 시뮬레이션']].forEach((c, i) => {
    const x = 0.6 + i * 4.14;
    card(s, C, x, 5.25, 3.85, 1.55);
    T(s, c[0], x + 0.25, 5.38, 3.4, 0.35, { fontSize: 15, bold: true, color: C.accent1 });
    T(s, c[1], x + 0.25, 5.8, 3.4, 0.95, { fontSize: 12.5 });
  });
}

// ---------- 18. A.ESG 구조 ----------
{
  const s = S('ENERGY', 'A.ESG | Agentic Eco Smart Grid');
  statement(s, '생산·소비·예측·저장 등의 역할을 가진 AI 에이전트를 설비별로 배치해, 공장 전체의 에너지 흐름을 실시간으로 예측·최적화하는 자율형 에너지 관리 시스템입니다.', 1.5, 0.7);
  s.addShape('roundRect', { x: 4.9, y: 2.35, w: 3.5, h: 0.8, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: 'none' }, objectName: 'sup-bg' });
  T(s, '슈퍼바이저 에이전트', 4.9, 2.35, 3.5, 0.45, { align: 'center', valign: 'middle', fontSize: 15, bold: true, color: C.background1 });
  T(s, '최적화 전략 수립 · 에이전트 간 조정', 4.9, 2.78, 3.5, 0.3, { align: 'center', fontSize: 11.5, color: C.accent5 });
  const ag = [
    ['공정 제어', ['생산계획 관리', '피크 전력 제어', '설비 가동 제어']],
    ['태양광 예측', ['기상데이터 분석', '환경변화 대응', '발전량 예측']],
    ['수요 관리', ['공정 유연성 평가', '스케줄링 최적화', '소비 예측']],
    ['저장 관리', ['ESS 충방전 전략', '잉여 전력 활용', '비상전력 관리']],
    ['RE100 모니터링', ['RE100 사용률 추적', '목표 달성 분석', '개선 방안 제안']],
  ];
  ag.forEach((a, i) => {
    const x = 0.6 + i * 2.45;
    line(s, 6.65, 3.15, x + 1.165, 3.55, C.accent3);
    card(s, C, x, 3.55, 2.33, 2.25);
    T(s, a[0], x + 0.15, 3.68, 2.05, 0.55, { fontSize: 14.5, bold: true, color: C.accent1, valign: 'middle' });
    T(s, bullets(a[1], { gap: 3 }), x + 0.15, 4.3, 2.1, 1.4, { fontSize: 12.5 });
  });
  card(s, C, 0.6, 6.0, 12.13, 0.8, { fill: { color: C.text2 } });
  T(s, [{ text: 'FEMS ', options: { bold: true, color: C.accent2 } }, { text: '설비 단위 고정 알고리즘 제어   →   ', options: { color: C.accent5 } }, { text: 'A.ESG ', options: { bold: true, color: C.accent2 } }, { text: 'AI 에이전트 협업으로 공장 전체 에너지 흐름을 최적화하고 RE100 실행을 지원', options: { color: C.background1 } }], 0.9, 6.0, 11.6, 0.8, { fontSize: 13.5, valign: 'middle' });
}

// ---------- 19. A.ESG 주요 기능 ----------
{
  const s = S('ENERGY', 'A.ESG | 주요 기능');
  const f = [
    ['esg_twin.jpg', '통합관제', '디지털 트윈 기반 통합관제로 전력 흐름과 설비 간 에너지 교환을 실시간 시각화해 모니터링·제어'],
    ['esg_rt.jpg', '실시간 모니터링', '생산·에너지 흐름을 통합 모니터링해 비효율 설비와 낭비 구간을 조기에 식별'],
    ['esg_ai.jpg', 'AI 에너지 관리', '전력 사용 패턴을 분석해 피크 전력 관리와 설비 부하 분산을 최적화, 기본요금 절감'],
    ['esg_carbon.jpg', '탄소배출 관리', '탄소배출량을 공정·설비 단위로 분석하고 직접·간접 배출원을 구분해 고배출 요인을 선제 관리'],
    ['esg_esg.jpg', 'ESG 분석', '설비 단위 활동 이력과 에너지·탄소지표를 통합 관리해 ESG 대응 기반 데이터 제공'],
  ];
  f.forEach((c, i) => {
    const x = 0.6 + i * 2.45;
    card(s, C, x, 1.75, 2.33, 5.0, { fill: { color: 'FFFFFF' }, line: { color: HEX.line, width: 0.75 } });
    img(s, c[0], x + 0.1, 1.87, 2.13, 1.35);
    T(s, c[1], x + 0.15, 3.4, 2.05, 0.4, { fontSize: 15, bold: true, color: C.text2 });
    T(s, c[2], x + 0.15, 3.9, 2.05, 2.75, { fontSize: 12.5 });
  });
}

// ---------- 20. A.Station ----------
{
  const s = S('ENERGY', 'A.Station | AI 기반 에너지 자립 인프라');
  pill(s, C, '특허 보유', 11.45, 0.78, 1.28, 0.38, { size: 12, fill: C.accent4, color: C.text2 });
  statement(s, '도시 에너지를 AI로 설계·운영·최적화하는 에너지 자립형 인프라 플랫폼입니다. 에너지 통합 AI 엔진, 탄소배출 관리 모듈, 디지털 트윈 시뮬레이션을 결합해 설계부터 운영·분석까지 하나의 플랫폼에서 진행합니다.', 1.5, 0.8);
  card(s, C, 0.6, 2.55, 5.9, 4.2, { fill: { color: 'FFFFFF' }, line: { color: HEX.line, width: 0.75 } });
  img(s, 'astation.jpg', 0.7, 2.65, 5.7, 3.2);
  T(s, [{ text: '구성: ', options: { bold: true, color: C.accent1 } }, { text: '태양광 발전 · ESS · 전기차 충전 · 편의·문화 공간 · AI 에너지 모니터링', options: {} }], 0.85, 5.95, 5.6, 0.7, { fontSize: 12.5 });
  T(s, '특징', 6.9, 2.55, 3, 0.4, { fontSize: 17, bold: true, color: C.text2 });
  [['AI 자율제어 최적화', '수요 예측과 알고리즘으로 에너지를 실시간 최적 제어'], ['실시간 에너지 흐름 분석', '설비·센서 데이터 기반 모니터링 및 이상 감지'], ['ESS·설비 안전관리', '열폭주와 효율 저하를 조기에 감지해 안전 확보'], ['디지털 트윈 시뮬레이션', '가상 환경 기반으로 설비 운영 최적화를 예측'], ['공공 복합 플랫폼', '충전·문화·정보 기능이 결합된 차세대 복합 스마트공간']].forEach((c, i) => {
    const y = 3.05 + i * 0.75;
    circleNum(s, C, i + 1, 6.9, y + 0.05, 0.45);
    T(s, c[0], 7.55, y, 5.1, 0.3, { fontSize: 14, bold: true, color: C.accent1 });
    T(s, c[1], 7.55, y + 0.3, 5.15, 0.4, { fontSize: 12.5 });
  });
}

// ---------- 21. 도입 방식 ----------
pres.addSection({ title: '도입과 성과' });
{
  const s = S('ADOPTION', '현장에 맞게, 필요한 모듈부터 도입합니다');
  [['데이터는 현장 안에', '현장 데이터를 외부로 내보내지 않는 하이브리드 구성입니다. 온프레미스·엣지에서 설비 데이터를 처리하고, 문서 기반 AI도 사내 GPU 서버에서 동작합니다.'],
   ['표준으로 연결', 'AAS · OPC-UA · KS X 9101 표준 온톨로지가 기존 ERP·MES·PLC를 중계합니다. 새 모듈을 추가해도 기존 시스템 코드를 바꿀 필요가 없습니다.'],
   ['필요한 만큼 확장', '모듈형 구조라 제조 환경에 따라 유연하게 도입하고 부분 확장할 수 있습니다. 데이터 기반(B²Lab)만 먼저 단독으로 쓸 수도 있습니다.']].forEach((c, i) => {
    const x = 0.6 + i * 4.14;
    card(s, C, x, 1.75, 3.85, 2.7);
    circleNum(s, C, i + 1, x + 0.28, 1.95, 0.5);
    T(s, c[0], x + 0.28, 2.6, 3.3, 0.4, { fontSize: 17, bold: true, color: C.text2 });
    T(s, c[1], x + 0.28, 3.1, 3.3, 1.3, { fontSize: 12.5 });
  });
  T(s, '도입 여정', 0.6, 4.7, 4, 0.35, { fontSize: 16, bold: true, color: C.accent1 });
  ['진단·컨설팅|데이터 성숙도 진단, AX 로드맵 수립', '구축·통합|데이터 기반, MES 등 시스템 구축', 'AI 적용|품질 예측·공정 최적화 모델 적용', '운영·고도화|모델 재학습, 유지보수'].forEach((t, i) => {
    const [h, d] = t.split('|'), x = 0.6 + i * 3.1;
    s.addShape('roundRect', { x, y: 5.15, w: 2.93, h: 1.1, rectRadius: 0.1, fill: { color: i === 3 ? C.text2 : C.background2 }, line: { type: 'none' }, objectName: 'journey-bg' });
    T(s, h, x + 0.2, 5.25, 2.55, 0.35, { fontSize: 15, bold: true, color: i === 3 ? C.accent2 : C.text2 });
    T(s, d, x + 0.2, 5.65, 2.55, 0.55, { fontSize: 12, color: i === 3 ? C.background1 : C.text1 });
  });
  T(s, '온프레미스 AI 인프라: 고성능 GPU 서버와 경량 sLM을 활용해, 데이터가 현장 밖으로 나가지 않는 구조로 구성합니다.', 0.6, 6.45, 12.13, 0.4, { fontSize: 12.5, color: C.accent3 });
}

// ---------- 22. 업종별 추천 구성 ----------
{
  const s = S('RECOMMENDED SETS', '업종별 추천 구성');
  const R = [
    ['제약·바이오', 'GMP 밸리데이션, 전자서명, 일탈 대응', ['EBRS', 'REMS', 'Consense Bot']],
    ['식품·화장품', 'HACCP 자동 기록, 원료 역추적, 공급망 연계', ['식품/화장품 MES', 'SCM', 'LOT Tracking']],
    ['자동차·정밀기계', '가동률 분석, 불량 예측, 설비 원격 관제', ['MES', 'A²Lab', '디지털 트윈']],
    ['에너지 다소비·뿌리공정', '피크 전력 제어, 온실가스 인벤토리', ['A.ESG', 'B²Lab']],
    ['스마트공장 첫걸음', 'LOT 바코드 실적 집계, 핵심 설비 가동 상태 디지털화', ['일반 제조 MES', 'N-POP']],
  ];
  R.forEach((r, i) => {
    const y = 1.75 + i * 1.02;
    s.addShape('roundRect', { x: 0.6, y, w: 2.9, h: 0.9, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: 'none' }, objectName: 'row-label' });
    T(s, r[0], 0.6, y, 2.9, 0.9, { align: 'center', valign: 'middle', fontSize: 15, bold: true, color: C.background1 });
    card(s, C, 3.65, y, 9.08, 0.9);
    T(s, r[1], 3.9, y, 4.2, 0.9, { fontSize: 13, valign: 'middle' });
    let cx = 8.2;
    r[2].forEach(m => { const w = Math.max(0.9, tw(m) * 1.1 + 0.4); chip(s, m, cx, y + 0.22, w, 0.46, { size: 12.5 }); cx += w + 0.08; });
  });
  T(s, '구성은 고객사의 공정과 규제 요건에 따라 달라집니다. 상세 구성은 진단 후 제안드립니다.', 0.6, 6.85, 12, 0.25, { fontSize: 11, color: C.accent3 });
}

// ---------- 23. 도입 성과 ----------
{
  const s = S('RESULTS', '현장에서 확인된 도입 성과');
  [['자동차 사출 비전검사', '불량률', '8% → 4%', '비전 기반 검사 도입으로 공정 불량률을 절반으로 낮췄습니다.'], ['자동차 사출 라인 자동화', '분당 생산량', '+121%', '라인 자동화로 분당 생산량이 121% 증가하고 불량률이 11%에서 2%로 감소했습니다.'], ['다중 공정 품질 예측', '정품 생산량', '+13%', '사출·열처리·용접 공정 품질 예측으로 불량 손실액 560만 원을 줄였습니다.']].forEach((it, i) => {
    const x = 0.6 + i * 4.14;
    card(s, C, x, 1.8, 3.85, 4.7);
    T(s, it[0], x + 0.3, 2.05, 3.3, 0.45, { fontSize: 16, bold: true, color: C.text2 });
    T(s, it[1], x + 0.3, 2.85, 3.3, 0.35, { fontSize: 13, color: C.accent3 });
    T(s, it[2], x + 0.3, 3.2, 3.3, 1.0, { fontSize: 40, bold: true, color: C.accent1, valign: 'middle' });
    T(s, it[3], x + 0.3, 4.5, 3.3, 1.8, { fontSize: 13.5 });
  });
  T(s, '출처: 임픽스 도입 사례 (고객사 비공개)', 0.6, 6.72, 8, 0.25, { fontSize: 10, color: C.accent3 });
}

// ---------- 24. 검증된 기술 ----------
{
  const s = S('TRUST', '검증된 기술과 신뢰');
  [['GS인증 1등급', 'A²Lab BI (2022)', '국가 소프트웨어 품질인증 1등급을 4건 보유'], ['스마트공장 우수 공급기업', '2025년 12월 선정', 'Level 3+, 829점/1,000점, 기술성숙도 TRL 9'], ['AI 응용제품 신속 상용화', '2026년 3건 동시 선정', 'AI 응용제품의 시장 출시를 정부가 지원'], ['디지털 이노베이션 대상', '제21회 한국일보 (2026)', '제조 특화 자율제조 솔루션 A²Lab 수상']].forEach((c, i) => {
    const x = 0.6 + (i % 2) * 6.2, y = 1.8 + Math.floor(i / 2) * 2.35;
    card(s, C, x, y, 5.93, 2.15);
    circleNum(s, C, i + 1, x + 0.3, y + 0.3, 0.55);
    T(s, c[0], x + 1.1, y + 0.22, 4.6, 0.45, { fontSize: 19, bold: true, color: C.text2 });
    T(s, c[1], x + 1.1, y + 0.72, 4.6, 0.35, { fontSize: 13, bold: true, color: C.accent1 });
    T(s, c[2], x + 0.3, y + 1.3, 5.3, 0.7, { fontSize: 13.5 });
  });
  T(s, 'AAS·OPC-UA 관련 특허 보유, ISO 9001 · ISO/IEC 27001 인증 보유', 0.6, 6.6, 12, 0.3, { fontSize: 13, color: C.accent3 });
}

// ---------- 25. 마무리 ----------
{
  const s = pres.addSlide({ masterName: 'DARK' });
  s.addShape('ellipse', { x: 8.6, y: -2.6, w: 8.5, h: 8.5, fill: { color: C.accent1, transparency: 82 }, line: { type: 'none' }, objectName: 'deco-1' });
  T(s, 'CONTACT', 0.8, 1.2, 6, 0.35, { fontSize: 14, bold: true, color: C.accent2, charSpacing: 3 });
  T(s, '우리 현장에 맞는 구성,\n임픽스와 함께 설계하세요', 0.8, 1.85, 10, 1.8, { fontSize: 38, bold: true, color: C.background1 });
  s.addImage({ path: A('logo_white_on_navy.png'), x: 0.8, y: 4.3, w: 2.1, h: 1.21, objectName: 'logo', altText: 'IMPIX 로고' });
  T(s, [
    { text: '서울특별시 동대문구 천호대로 375, 3층 (학인빌딩 3F)', options: { breakLine: true, bold: true } },
    { text: 'TEL 02-745-8324    FAX 02-745-8327', options: { breakLine: true } },
    { text: 'www.impix.co.kr', options: { breakLine: true } },
    { text: 'impix@impix.co.kr', options: {} },
  ], 0.8, 5.75, 9, 1.25, { fontSize: 14, color: C.accent5, paraSpaceAfter: 3 });
}

L.save(pres, path.join(__dirname, '..', '임픽스_제품소개서_2026.pptx')).then(() => console.log('saved product'));
