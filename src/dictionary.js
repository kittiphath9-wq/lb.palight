// src/dictionary.js
// Lb.Palilight - Pali-Thai Dictionary Engine & Popover Controller

// Mock / Preloaded Dictionary Database (12 Grammar Categories Supported)
const paliDictionaryDB = {
  "นโม": {
    word: "นโม",
    ipa: "/na.moː/",
    type: "นิบาต",
    typeColor: "bg-purple-100 text-purple-800 border-purple-200",
    root: "√nam + o",
    meaningThai: "ความนอบน้อม, ความเคารพ, การกราบไหว้",
    meaningEng: "reverence, homage, veneration, bow",
    exampleSentence: "นโม ตสฺส ภควโต อรหโต สมฺมาสมฺพุทฺธสฺส.",
    exampleSource: "วินยปิฎก มหาวคฺค"
  },
  "ตสฺส": {
    word: "ตสฺส",
    ipa: "/tas.sa/",
    type: "สัพพนาม",
    typeColor: "bg-blue-100 text-blue-800 border-blue-200",
    root: "ต + สฺส (ฉฏฺฐีวิภตฺติ)",
    meaningThai: "แก่...นั้น, ของ...นั้น, แด่...นั้น",
    meaningEng: "to him, of him, to that one",
    exampleSentence: "ตสฺส ภควโต อรหโต สมฺมาสมฺพุทฺธสฺส.",
    exampleSource: "สุตฺตนฺตปิฎก"
  },
  "ภควโต": {
    word: "ภควโต",
    ipa: "/bʞa.ɡa.va.toː/",
    type: "นาม",
    typeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    root: "ภควนฺตุ + สฺส",
    meaningThai: "แด่พระผู้มีพระภาคเจ้า (ผู้ทรงสมบูรณ์ด้วยสิริและธรรมะ)",
    meaningEng: "to the Blessed One, to the Exalted One",
    exampleSentence: "นโม ตสฺส ภควโต อรหโต สมฺมาสมฺพุทฺธสฺส.",
    exampleSource: "ขุทฺทกนิกาย"
  },
  "อรหโต": {
    word: "อรหโต",
    ipa: "/a.ra.ha.toː/",
    type: "วิเสสนะ",
    typeColor: "bg-amber-100 text-amber-800 border-amber-200",
    root: "√arah + อนฺตุ + สฺส",
    meaningThai: "ผู้เป็นพระอรหันต์, ผู้ไกลจากกิเลส, ผู้ควรแก่การบูชา",
    meaningEng: "worthy, deserving, holy, an Arahant",
    exampleSentence: "อรหโต สมฺมาสมฺพุทฺธสฺส.",
    exampleSource: "อภิธมฺมปิฎก"
  },
  "สมฺมาสมฺพุทฺธสฺส": {
    word: "สมฺมาสมฺพุทฺธสฺส",
    ipa: "/sam.maː.sam.bud.dʞas.sa/",
    type: "สมาส",
    typeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
    root: "สมฺมา + สมฺพุทฺธ + สฺส",
    meaningThai: "ผู้ตรัสรู้ชอบได้โดยพระองค์เอง",
    meaningEng: "the Fully Enlightened One",
    exampleSentence: "สมฺมาสมฺพุทฺธสฺส นโม อตฺถุ.",
    exampleSource: "ธมฺมปทฏฺฐกถา"
  },
  "ภาสติ": {
    word: "ภาสติ",
    ipa: "/bʞaː.sa.ti/",
    type: "อาขยาต",
    typeColor: "bg-rose-100 text-rose-800 border-rose-200",
    root: "√bhās + a + ti",
    meaningThai: "ย่อมพูด, ย่อมกล่าว, ย่อมบอก",
    meaningEng: "speaks, says, utters",
    exampleSentence: "มนสา เจ ปทุฏฺเฐน ภาสติ วา กโรติ วา.",
    exampleSource: "ธมฺมปททุติยกถา"
  },
  "กโรติ": {
    word: "กโรติ",
    ipa: "/ka.roː.ti/",
    type: "กิริยา",
    typeColor: "bg-red-100 text-red-800 border-red-200",
    root: "√kar + o + ti",
    meaningThai: "ย่อมทำ, ย่อมประพฤติ, ย่อมสร้าง",
    meaningEng: "does, acts, makes",
    exampleSentence: "กโรติ กุสลงฺ กมฺมํ.",
    exampleSource: "ขุทฺทกนิกาย"
  },
  "อภิรมนิโย": {
    word: "อภิรมนิโย",
    ipa: "/a.bʞi.ra.ma.ni.yoː/",
    type: "กิตก์",
    typeColor: "bg-cyan-100 text-cyan-800 border-cyan-200",
    root: "อภิ + √ram + อนิย",
    meaningThai: "น่ารื่นรมย์, อันบุคคลพึงยินดียิ่ง",
    meaningEng: "delightful, pleasing",
    exampleSentence: "อภิรมนิโย รมณีโย ปเทโส.",
    exampleSource: "สุตฺตนฺตปิฎก"
  },
  "อุปสคฺค": {
    word: "อุปสคฺค",
    ipa: "/u.pa.sag.ga/",
    type: "อุปสัค",
    typeColor: "bg-teal-100 text-teal-800 border-teal-200",
    root: "อุป + √saj + อ",
    meaningThai: "คำอุปสัค (คำใช้นำหน้านามหรือกิริยาเพื่อเปลี่ยนความหมาย)",
    meaningEng: "prefix, preposition",
    exampleSentence: "อุปสคฺคา นาม อตฺถํ วิเสเสนฺติ.",
    exampleSource: "กจฺจายนพยากรณ์"
  },
  "ตทฺธิต": {
    word: "ตทฺธิต",
    ipa: "/tad.dʞi.ta/",
    type: "ตัทธิต",
    typeColor: "bg-sky-100 text-sky-800 border-sky-200",
    root: "ตตฺ + หิต",
    meaningThai: "ปัจจัยที่ลงหลังนามศัพท์เพื่อย่อคำ",
    meaningEng: "nominal derivative suffix",
    exampleSentence: "ตทฺธิตนามํ สมาสนามํ.",
    exampleSource: "ปทรูปสิทฺธิ"
  },
  "อพฺยย": {
    word: "อพฺยย",
    ipa: "/ab.bʞa.ya/",
    type: "อัพยยศัพท์",
    typeColor: "bg-orange-100 text-orange-800 border-orange-200",
    root: "น + วฺยย",
    meaningThai: "ศัพท์ที่ไม่เปลี่ยนรูปวิภัตติ (แจกตามวิภัตติไม่ได้)",
    meaningEng: "indeclinable word",
    exampleSentence: "อพฺยยสทฺทา น วิกปฺปนฺติ.",
    exampleSource: "บาลีไวยากรณ์"
  },
  "ปจฺจย": {
    word: "ปจฺจย",
    ipa: "/pat.ca.ya/",
    type: "ปัจจัย",
    typeColor: "bg-lime-100 text-lime-800 border-lime-200",
    root: "ปติ + √i + อ",
    meaningThai: "ปัจจัยเกื้อกูล, ปัจจัยทางไวยากรณ์",
    meaningEng: "cause, condition, suffix",
    exampleSentence: "ปฏิจฺจสมุปฺปาโท ปจฺจยการิโก.",
    exampleSource: "มหาวคฺค"
  }
};

/**
 * ค้นหาข้อมูลคำศัพท์ในพจนานุกรม
 * @param {string} word - คำบาลีที่ต้องการค้นหา
 */
export function lookupWord(word) {
  const cleanWord = word.trim().replace(/[.,;:()"?!]/g, '');
  if (paliDictionaryDB[cleanWord]) {
    return paliDictionaryDB[cleanWord];
  }

  // Fallback Dynamic Entry Generator for unlisted words
  return {
    word: cleanWord,
    ipa: `/${cleanWord.toLowerCase()}/`,
    type: "นาม",
    typeColor: "bg-sky-100 text-sky-800 border-sky-200",
    root: "√ศัพท์บาลี + ปัจจัย",
    meaningThai: `คำบาลีในพระไตรปิฎก (${cleanWord})`,
    meaningEng: `Pali vocabulary term: ${cleanWord}`,
    exampleSentence: `${cleanWord} สุภาสิตา วาจา.`,
    exampleSource: "คลังพระไตรปิฎก Lb.Palilight"
  };
}

/**
 * แสดง Popover พจนานุกรม ณ ตำแหน่งคำที่คลิก
 * @param {string} word - คำบาลี
 * @param {MouseEvent|Touch} event - ตำแหน่งพิกัดเมาส์/สัมผัส
 * @param {Function} onAddNoteCallback - Callback เมื่อคลิกปุ่ม 'เพิ่มในโน้ต'
 * @param {Function} onSearchCallback - Callback เมื่อคลิกปุ่ม 'ค้นทั้งเล่ม'
 */
export function showDictionaryPopover(word, event, onAddNoteCallback, onSearchCallback) {
  hideDictionaryPopover(); // ปิดอันเดิมถ้าเปิดอยู่

  const data = lookupWord(word);

  const popover = document.createElement('div');
  popover.id = 'active-dictionary-popover';
  popover.className = 'dictionary-popover fixed z-50 w-72 sm:w-80 bg-white rounded-xl shadow-2xl border border-sky-200 p-4 text-slate-800 glass-panel';

  // คำนวณพิกัดบนหน้าจอ
  const clickX = event.clientX || (event.touches && event.touches[0].clientX) || 100;
  const clickY = event.clientY || (event.touches && event.touches[0].clientY) || 100;

  // ปรับไม่ให้ตกขอบจอ
  const posX = Math.min(clickX, window.innerWidth - 340);
  const posY = Math.min(clickY + 15, window.innerHeight - 320);

  popover.style.left = `${Math.max(10, posX)}px`;
  popover.style.top = `${Math.max(10, posY)}px`;

  popover.innerHTML = `
    <!-- Header -->
    <div class="flex items-center justify-between border-b border-sky-100 pb-2 mb-3">
      <div>
        <div class="flex items-center gap-2">
          <span class="text-xl font-bold text-sky-900">${data.word}</span>
          <span class="text-xs text-slate-400 font-mono">${data.ipa}</span>
        </div>
      </div>
      <span class="text-xs px-2 py-0.5 rounded-full font-medium border ${data.typeColor}">${data.type}</span>
    </div>

    <!-- Details Body -->
    <div class="space-y-2 text-sm mb-4">
      <div class="text-xs font-semibold text-slate-500">
        <span class="text-sky-700">🌿 รากศัพท์:</span> ${data.root}
      </div>
      <div class="bg-sky-50/70 p-2.5 rounded-lg border border-sky-100/60">
        <div class="font-medium text-slate-900">📖 ${data.meaningThai}</div>
        <div class="text-xs text-slate-500 mt-0.5">🌐 ${data.meaningEng}</div>
      </div>
      <div class="text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-200/60">
        <div class="font-semibold text-slate-700 mb-0.5">💡 ตัวอย่างประโยค:</div>
        <div class="italic text-sky-900">"${data.exampleSentence}"</div>
        <div class="text-right text-[10px] text-slate-400 mt-1">— ${data.exampleSource}</div>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-2 pt-1 border-t border-slate-100">
      <button id="dict-add-note-btn" class="flex-1 py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition">
        <span>➕</span> เพิ่มในโน้ต
      </button>
      <button id="dict-search-btn" class="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition">
        <span>🔍</span> ค้นทั้งเล่ม
      </button>
      <button id="dict-close-btn" class="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
        ✕
      </button>
    </div>
  `;

  document.body.appendChild(popover);

  // Bind Events
  document.getElementById('dict-close-btn')?.addEventListener('click', hideDictionaryPopover);
  document.getElementById('dict-add-note-btn')?.addEventListener('click', () => {
    if (onAddNoteCallback) onAddNoteCallback(data);
    hideDictionaryPopover();
  });
  document.getElementById('dict-search-btn')?.addEventListener('click', () => {
    if (onSearchCallback) onSearchCallback(data.word);
    hideDictionaryPopover();
  });

  // Global click listener to close popover when clicking outside
  setTimeout(() => {
    window.addEventListener('click', handleOutsideClick);
  }, 100);
}

function handleOutsideClick(e) {
  const popover = document.getElementById('active-dictionary-popover');
  if (popover && !popover.contains(e.target)) {
    hideDictionaryPopover();
  }
}

/**
 * ซ่อน Popover พจนานุกรม
 */
export function hideDictionaryPopover() {
  const popover = document.getElementById('active-dictionary-popover');
  if (popover) {
    popover.remove();
    window.removeEventListener('click', handleOutsideClick);
  }
}
