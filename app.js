const designs = [
  {
    id: 'quan-au-nam',
    label: 'Quần âu nam',
    title: 'Rập Quần Âu Nam Cơ Bản',
    pieces: [
      { name: 'Thân trước', symbol: 'A' },
      { name: 'Thân sau', symbol: 'B' },
      { name: 'Cạp quần', symbol: 'C' },
      { name: 'Túi xéo', symbol: 'D' },
    ],
    fields: [
      { key: 'waist', label: 'Vòng eo (cm)', value: 82 },
      { key: 'hip', label: 'Vòng mông (cm)', value: 96 },
      { key: 'rise', label: 'Đũng quần (cm)', value: 27 },
      { key: 'outseam', label: 'Dài quần (cm)', value: 100 },
      { key: 'thigh', label: 'Vòng đùi (cm)', value: 57 },
    ],
  },
  {
    id: 'ao-so-mi-nu',
    label: 'Áo sơ mi nữ',
    title: 'Rập Áo Sơ Mi Nữ',
    pieces: [
      { name: 'Thân trước', symbol: 'A' },
      { name: 'Thân sau', symbol: 'B' },
      { name: 'Tay áo', symbol: 'C' },
      { name: 'Cổ áo', symbol: 'D' },
    ],
    fields: [
      { key: 'bust', label: 'Vòng ngực (cm)', value: 88 },
      { key: 'waist', label: 'Vòng eo (cm)', value: 70 },
      { key: 'shirtLength', label: 'Dài áo (cm)', value: 62 },
      { key: 'shoulder', label: 'Ngang vai (cm)', value: 37 },
      { key: 'sleeve', label: 'Dài tay (cm)', value: 56 },
    ],
  },
  {
    id: 'vay-chu-a',
    label: 'Váy chữ A',
    title: 'Rập Váy Chữ A',
    pieces: [
      { name: 'Thân trước', symbol: 'A' },
      { name: 'Thân sau', symbol: 'B' },
      { name: 'Cạp váy', symbol: 'C' },
    ],
    fields: [
      { key: 'waist', label: 'Vòng eo (cm)', value: 68 },
      { key: 'hip', label: 'Vòng mông (cm)', value: 94 },
      { key: 'skirtLength', label: 'Dài váy (cm)', value: 72 },
      { key: 'hem', label: 'Rộng gấu (cm)', value: 120 },
    ],
  },
];

const state = {
  activeDesignId: designs[0].id,
  values: Object.fromEntries(
    designs.map((d) => [
      d.id,
      Object.fromEntries(d.fields.map((f) => [f.key, f.value])),
    ]),
  ),
};

const els = {
  tabs: document.getElementById('tabs'),
  title: document.getElementById('designTitle'),
  form: document.getElementById('measurementForm'),
  canvas: document.getElementById('patternCanvas'),
  inputTemplate: document.getElementById('inputTemplate'),
  renderBtn: document.getElementById('renderBtn'),
  exportPdfBtn: document.getElementById('exportPdfBtn'),
  trueSizeMode: document.getElementById('trueSizeMode'),
};

function getActiveDesign() {
  return designs.find((d) => d.id === state.activeDesignId);
}

function renderTabs() {
  els.tabs.innerHTML = '';
  designs.forEach((design) => {
    const btn = document.createElement('button');
    btn.className = `tab ${design.id === state.activeDesignId ? 'active' : ''}`;
    btn.textContent = design.label;
    btn.setAttribute('role', 'tab');
    btn.onclick = () => {
      state.activeDesignId = design.id;
      render();
    };
    els.tabs.appendChild(btn);
  });
}

function renderForm() {
  const design = getActiveDesign();
  const data = state.values[design.id];
  els.form.innerHTML = '';

  design.fields.forEach((field) => {
    const node = els.inputTemplate.content.cloneNode(true);
    const label = node.querySelector('span');
    const input = node.querySelector('input');

    label.textContent = field.label;
    input.name = field.key;
    input.value = data[field.key];

    input.oninput = (event) => {
      data[field.key] = Number(event.target.value);
    };

    els.form.appendChild(node);
  });
}

function pieceRect(idx) {
  const baseX = 35 + (idx % 2) * 220;
  const baseY = 45 + Math.floor(idx / 2) * 220;
  return { x: baseX, y: baseY, w: 170, h: 180 };
}

function generatePatternSvg() {
  const design = getActiveDesign();
  const data = state.values[design.id];
  const valueText = Object.entries(data)
    .map(([key, value]) => `${key}: ${value}cm`)
    .join(' • ');

  const pieceMarkup = design.pieces
    .map((piece, idx) => {
      const r = pieceRect(idx);
      return `
      <g>
        <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="8" fill="#eef3ff" stroke="#4968d9" stroke-width="2" />
        <text x="${r.x + 12}" y="${r.y + 28}" fill="#1b2f70" font-size="15" font-weight="600">${piece.symbol}. ${piece.name}</text>
        <text x="${r.x + 12}" y="${r.y + 55}" fill="#495c9d" font-size="13">Canh sợi // Grainline ↑</text>
        <line x1="${r.x + r.w - 22}" y1="${r.y + 70}" x2="${r.x + r.w - 22}" y2="${r.y + r.h - 20}" stroke="#2c4ed0" stroke-width="2" />
        <polygon points="${r.x + r.w - 22},${r.y + 70} ${r.x + r.w - 27},${r.y + 80} ${r.x + r.w - 17},${r.y + 80}" fill="#2c4ed0" />
      </g>`;
    })
    .join('');

  return `
  <svg viewBox="0 0 520 520" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="500" height="500" rx="14" fill="#fff" stroke="#b8c8f8"/>
    <text x="25" y="34" font-size="20" fill="#16307a" font-weight="700">${design.title}</text>
    ${pieceMarkup}
    <text x="25" y="485" font-size="13" fill="#415289">Số đo: ${valueText}</text>
    <text x="25" y="505" font-size="12" fill="#7f8bb5">Cho phép in A4 để xem hoặc in tỉ lệ thật để làm rập.</text>
  </svg>`;
}

function renderPattern() {
  els.canvas.innerHTML = generatePatternSvg();
}

function render() {
  const design = getActiveDesign();
  els.title.textContent = design.title;
  renderTabs();
  renderForm();
  renderPattern();
}

els.renderBtn.addEventListener('click', () => {
  renderPattern();
});

els.exportPdfBtn.addEventListener('click', () => {
  const { jsPDF } = window.jspdf;
  const trueSize = els.trueSizeMode.checked;
  const orientation = trueSize ? 'portrait' : 'landscape';
  const pdf = new jsPDF({ orientation, unit: 'mm', format: 'a4' });
  const svgNode = els.canvas.querySelector('svg');

  if (!svgNode) return;

  const svgData = new XMLSerializer().serializeToString(svgNode);
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  const image = new Image();
  image.onload = () => {
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const targetW = trueSize ? Math.min(pageWidth - 20, 190) : pageWidth - 20;
    const targetH = (image.height * targetW) / image.width;

    pdf.setFontSize(12);
    pdf.text(
      trueSize
        ? 'Mẫu in tỉ lệ thật (cm) - kiểm tra bằng thước trước khi cắt rập.'
        : 'Mẫu xem nhanh A4 - dùng để duyệt và chỉnh sửa số đo.',
      10,
      10,
    );

    pdf.addImage(image, 'PNG', 10, 14, targetW, Math.min(targetH, pageHeight - 20));
    pdf.save(`${state.activeDesignId}.pdf`);
    URL.revokeObjectURL(url);
  };

  image.src = url;
});

render();
