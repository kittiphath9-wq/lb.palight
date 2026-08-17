// src/search.js
// Lb.Palilight - Advanced Search Panel & Full-Text Search Engine

export class SearchEngine {
  constructor() {
    this.searchIndex = [
      {
        bookId: "dhammapada_1",
        bookTitle: "ธัมมปทัฏฐกถา ภาค ๑",
        chapter: "ยมกวรรค วรรณนา",
        page: 1,
        paliText: "มโนปุพฺพงฺคมา ธมฺมา มโนเสฏฺฐา มโนมยา, มนสา เจ ปทุฏฺเฐน ภาสติ วา กโรติ วา.",
        thaiText: "ธรรมทั้งหลายมีใจเป็นหัวหน้า มีใจเป็นใหญ่ สำเร็จด้วยใจ ถ้าบุคคลมีใจประทุษร้ายแล้ว พูดอยู่ก็ดี ทำอยู่ก็ดี..."
      },
      {
        bookId: "dhammapada_1",
        bookTitle: "ธัมมปทัฏฐกถา ภาค ๑",
        chapter: "อปฺปมาทวรรค วรรณนา",
        page: 15,
        paliText: "อปฺปมาโท อมตปทํ ปมาโท มจฺจุโน ปทํ, อปฺปมตฺตา น มียนฺติ เย ปมตฺตา ยถา มตา.",
        thaiText: "ความไม่ประมาทเป็นทางไม่ตาย ความประมาทเป็นทางแห่งความตาย ผู้ไม่ประมาทแล้วย่อมไม่ตาย ผู้ประมาทแล้วเหมือนคนตายแล้ว."
      },
      {
        bookId: "kaccayana_1",
        bookTitle: "กจฺจายนพยากรณ์",
        chapter: "สนฺธิกปฺป",
        page: 5,
        paliText: "อตฺโถ อกฺขรสญฺญาโต. อกฺขราปาทโย เอกจตฺตาฬีสํ.",
        thaiText: "เนื้อความอันบุคคลย่อมรู้ได้ด้วยอักษร. อักษรทั้งหลายมีอเป็นต้น มี ๔๑ ตัว."
      }
    ];
  }

  search(query, scope = 'all', levelFilter = 'all') {
    if (!query || query.trim().length === 0) return [];

    const q = query.trim().toLowerCase();

    return this.searchIndex.filter(item => {
      const matchPali = item.paliText.toLowerCase().includes(q);
      const matchThai = item.thaiText.toLowerCase().includes(q);
      const matchTitle = item.bookTitle.toLowerCase().includes(q);
      return matchPali || matchThai || matchTitle;
    }).map(item => {
      // Highlight matching word
      const regex = new RegExp(`(${q})`, 'gi');
      return {
        ...item,
        highlightedPali: item.paliText.replace(regex, `<mark class="bg-amber-200 text-amber-950 px-1 rounded font-bold">$1</mark>`),
        highlightedThai: item.thaiText.replace(regex, `<mark class="bg-amber-200 text-amber-950 px-1 rounded font-bold">$1</mark>`)
      };
    });
  }

  showSearchPanel(onSelectResultCallback) {
    let panel = document.getElementById('advanced-search-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'advanced-search-panel';
      panel.className = 'fixed inset-0 z-50 flex items-start justify-center pt-16 bg-slate-900/60 backdrop-blur-sm p-4';
      document.body.appendChild(panel);
    }

    panel.innerHTML = `
      <div class="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-sky-100 overflow-hidden flex flex-col max-h-[80vh]">
        <!-- Search Input Bar -->
        <div class="p-4 bg-sky-900 text-white flex items-center gap-3">
          <span class="text-xl">🔍</span>
          <input type="text" id="adv-search-input" placeholder="พิมพ์คำบาลี หรือ คำแปลไทยที่ต้องการค้นหา..."
            class="flex-1 bg-sky-800 text-white placeholder-sky-300 text-base px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400" autofocus>
          <button id="close-adv-search" class="w-8 h-8 flex items-center justify-center text-sky-200 hover:text-white rounded-lg hover:bg-sky-800">✕</button>
        </div>

        <!-- Filter Controls -->
        <div class="px-4 py-2 bg-sky-50 border-b border-sky-100 flex items-center justify-between text-xs text-slate-600 gap-2">
          <div class="flex items-center gap-2">
            <span>ขอบเขต:</span>
            <select id="search-scope-select" class="bg-white border border-sky-200 rounded-md px-2 py-1 focus:outline-none">
              <option value="all">ทุกเล่มในระบบ</option>
              <option value="current">เล่มที่กำลังอ่าน</option>
              <option value="shelf">คลังหนังสือส่วนตัว</option>
            </select>
          </div>
          <div class="flex items-center gap-2">
            <span>ระดับชั้น:</span>
            <select id="search-level-select" class="bg-white border border-sky-200 rounded-md px-2 py-1 focus:outline-none">
              <option value="all">ทุกระดับชั้น</option>
              <option value="grammar">บาลีไวยากรณ์</option>
              <option value="p12">ประโยค 1-2</option>
              <option value="p3">ประโยค ป.ธ.3</option>
            </select>
          </div>
        </div>

        <!-- Search Results List -->
        <div id="adv-search-results" class="flex-1 p-4 overflow-y-auto space-y-3">
          <div class="text-center text-slate-400 py-12 text-xs">
            พิมพ์คำค้นหาด้านบน เพื่อค้นหาบาลีหรือคำแปลไทย
          </div>
        </div>
      </div>
    `;

    const input = panel.querySelector('#adv-search-input');
    const resultsContainer = panel.querySelector('#adv-search-results');
    const closeBtn = panel.querySelector('#close-adv-search');

    const executeSearch = () => {
      const query = input.value;
      const results = this.search(query);

      if (results.length === 0 && query.trim().length > 0) {
        resultsContainer.innerHTML = `<div class="text-center text-slate-400 py-8 text-xs">ไม่พบคำว่า "${query}" ในระบบ</div>`;
        return;
      }

      resultsContainer.innerHTML = results.map(r => `
        <div class="p-3 bg-slate-50 hover:bg-sky-50 rounded-xl border border-slate-200 hover:border-sky-200 cursor-pointer transition" onclick="window.selectSearchResult('${r.bookId}', ${r.page})">
          <div class="flex items-center justify-between text-xs font-bold text-sky-900 mb-1">
            <span>📖 ${r.bookTitle} — ${r.chapter}</span>
            <span class="px-2 py-0.5 bg-sky-100 text-sky-800 rounded-full text-[10px]">หน้า ${r.page}</span>
          </div>
          <div class="text-sm text-slate-800 font-serif mb-1">${r.highlightedPali}</div>
          <div class="text-xs text-slate-600">${r.highlightedThai}</div>
        </div>
      `).join('');
    };

    input.addEventListener('input', executeSearch);
    closeBtn.addEventListener('click', () => panel.remove());

    window.selectSearchResult = (bookId, page) => {
      if (onSelectResultCallback) onSelectResultCallback(bookId, page);
      panel.remove();
    };
  }
}
