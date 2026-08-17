// src/reader.js
// Lb.Palilight - GoodNotes Reader Controller & Dual-Document Split View Manager

import { showDictionaryPopover } from './dictionary.js';

// Preloaded Books Database for Instant Dual Reader Rendering
const booksDatabase = {
  "dhammapada_1": {
    title: "ธัมมปทัฏฐกถา ภาค ๑",
    subtitle: "ประโยค 1-2 (ภาคที่ 1 ยมกวรรค)",
    paliContent: `นโม ตสฺส ภควโต อรหโต สมฺมาสมฺพุทฺธสฺส.
มโนปุพฺพงฺคมา ธมฺมา มโนเสฏฺฐา มโนมยา,
มนสา เจ ปทุฏฺเฐน ภาสติ วา กโรติ วา,
ตโต นํ ทุกฺขมนฺเวติ จกฺกํว วหโต ปทํ.`,
    thaiContent: `ขอนอบน้อมแด่พระผู้มีพระภาคเจ้า อรหันตสัมมาสัมพุทธเจ้าพระองค์นั้น.
ธรรมทั้งหลายมีใจเป็นหัวหน้า มีใจเป็นใหญ่ สำเร็จด้วยใจ,
ถ้าบุคคลมีใจประทุษร้ายแล้ว พูดอยู่ก็ดี ทำอยู่ก็ดี,
เพราะทุจริตนั้น ดุจเกวียนหมุนตามรอยเท้าโคผู้พาไป.`
  },
  "dhammapada_1_thai": {
    title: "ธัมมปทัฏฐกถา ภาค ๑ (ฉบับแปลไทย)",
    subtitle: "ฉบับแปลโดยพยัญชนะ",
    paliContent: `ขอนอบน้อมแด่พระผู้มีพระภาคเจ้า อรหันตสัมมาสัมพุทธเจ้าพระองค์นั้น.
ธรรมทั้งหลาย มีใจเป็นธรรมนำหน้า มีใจเป็นใหญ่ สำเร็จแล้วด้วยใจ,
ถ้าว่า บุคคล มีใจอันโทษประทุษร้ายแล้ว ย่อมพูดก็ตาม ย่อมทำก็ตาม,
เพราะเหตุนั้น ทุกข์ ย่อมไปตามซึ่งบุคคลนั้น ดุจล้ออันหมุนไปตามอยู่ซึ่งรอยเท้าแห่งโคผู้นำไปอยู่.`,
    thaiContent: `(ฉบับแปลโดยอรรถ)
ความสุขย่อมตามบุคคลผู้มีใจเลื่อมใสแล้ว ดุจเงาตามตัว.`
  },
  "kaccayana_1": {
    title: "กจฺจายนพยากรณ์",
    subtitle: "คัมภีร์ไวยากรณ์บาลี",
    paliContent: `อตฺโถ อกฺขรสญฺญาโต. อกฺขราปาทโย เอกจตฺตาฬีสํ.
ตตฺถ อการาทโย อฏฺฐ สรา. ลหุมตฺตา ปญฺจ.
เญยฺยา ฐิตา สเรน วิโยชิเต.`,
    thaiContent: `เนื้อความอันบุคคลย่อมรู้ได้ด้วยอักษร. อักษรทั้งหลายมี อ เป็นต้น มี ๔๑ ตัว.
ในอักษรเหล่านั้น อักษรมี อ เป็นต้น ๘ ตัว ชื่อว่า สระ. สระมีมาตราเบา ๕ ตัว.
ผู้ศึกษาพึงทราบอักษรที่พยัญชนะแยกออกจากสระแล้ว.`
  },
  "dhammapada_2": {
    title: "ธัมมปทัฏฐกถา ภาค ๒",
    subtitle: "อัปปมาทวรรค วรรณนา",
    paliContent: `อปฺปมาโท อมตปทํ ปมาโท มจฺจุโน ปทํ,
อปฺปมตฺตา น มียนฺติ เย ปมตฺตา ยถา มตา.
เอตํ วิเสสโต ญตฺวา อปฺปมาทมฺหิ ปณฺฑิตา,
อปฺปมาเท ปโมทนฺติ อริยานํ โคจเร รตา.`,
    thaiContent: `ความไม่ประมาท เป็นทางไม่ตาย ความประมาท เป็นทางแห่งความตาย,
ผู้ไม่ประมาทแล้ว ย่อมไม่ตาย ผู้ประมาทแล้ว เหมือนคนตายแล้ว.
บัณฑิตทั้งหลาย รู้ความแปลกกันนี้แล้ว ตั้งอยู่ในความไม่ประมาท,
ย่อมบันเทิงในความไม่ประมาท ยินดีแล้วในอารมณ์อันเป็นโคจรของพระอริยเจ้า.`
  },
  "user_pdf_sample": {
    title: "เอกสารประกอบการเรียนบาลี.pdf",
    subtitle: "ไฟล์ PDF ส่วนตัว",
    paliContent: `[PDF Viewer Render Mode]
บทเรียนเสริมบาลีไวยากรณ์ เรื่อง สมาส และ อาขยาต
ปุริโส = บุรุษ, กญฺญา = นางสาวน้อย, รตฺตนฺธการ = ความมืดในราตรี`,
    thaiContent: `สรุปย่อไวยากรณ์บาลีสำหรับสอบสนามหลวง.`
  }
};

export class ReaderManager {
  constructor(singlePaneEl, leftPaneEl, rightPaneEl, splitContainerEl) {
    this.singlePane = singlePaneEl;
    this.leftPane = leftPaneEl;
    this.rightPane = rightPaneEl;
    this.splitContainer = splitContainerEl;

    this.isSplitView = true;
    this.isSyncScroll = true;
    this.fontSize = 18;
    this.activeBookId = 'dhammapada_1';
    this.openTabs = ['dhammapada_1'];

    this.leftBookId = 'dhammapada_1';
    this.rightBookId = 'dhammapada_1_thai';

    this.initEvents();
  }

  initEvents() {
    // Sync Scroll
    if (this.leftPane && this.rightPane) {
      let isSyncingLeft = false;
      let isSyncingRight = false;

      this.leftPane.addEventListener('scroll', () => {
        if (this.isSyncScroll && !isSyncingRight) {
          isSyncingLeft = true;
          const percentage = this.leftPane.scrollTop / (this.leftPane.scrollHeight - this.leftPane.clientHeight);
          this.rightPane.scrollTop = percentage * (this.rightPane.scrollHeight - this.rightPane.clientHeight);
          setTimeout(() => isSyncingLeft = false, 50);
        }
      });

      this.rightPane.addEventListener('scroll', () => {
        if (this.isSyncScroll && !isSyncingLeft) {
          isSyncingRight = true;
          const percentage = this.rightPane.scrollTop / (this.rightPane.scrollHeight - this.rightPane.clientHeight);
          this.leftPane.scrollTop = percentage * (this.leftPane.scrollHeight - this.leftPane.clientHeight);
          setTimeout(() => isSyncingRight = false, 50);
        }
      });
    }
  }

  openBook(bookId, onAddNoteCallback) {
    this.activeBookId = bookId;
    this.leftBookId = bookId;

    if (!this.openTabs.includes(bookId)) {
      this.openTabs.push(bookId);
    }

    this.renderTabs();
    this.loadBookContent(onAddNoteCallback);
  }

  renderTabs() {
    const tabsContainer = document.getElementById('document-tabs-bar');
    if (!tabsContainer) return;

    tabsContainer.innerHTML = this.openTabs.map(tabId => {
      const bookData = booksDatabase[tabId] || { title: tabId };
      const isActive = tabId === this.activeBookId;
      return `
        <div class="doc-tab-item ${isActive ? 'active bg-sky-900 text-sky-100 border-t-2 border-sky-400 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} px-3 py-1 rounded-t-lg text-xs flex items-center gap-2 cursor-pointer" onclick="window.switchTabHandler('${tabId}')">
          <span>📖 ${bookData.title}</span>
          <span class="text-slate-400 hover:text-white font-bold" onclick="event.stopPropagation(); window.closeTabHandler('${tabId}')">✕</span>
        </div>
      `;
    }).join('');
  }

  closeTab(tabId) {
    this.openTabs = this.openTabs.filter(id => id !== tabId);
    if (this.activeBookId === tabId && this.openTabs.length > 0) {
      this.activeBookId = this.openTabs[this.openTabs.length - 1];
    }
    this.renderTabs();
    this.loadBookContent();
  }

  loadBookContent(onAddNoteCallback) {
    const leftData = booksDatabase[this.leftBookId] || booksDatabase['dhammapada_1'];
    const rightData = booksDatabase[this.rightBookId] || booksDatabase['dhammapada_1_thai'];

    // Left Pane
    this.renderPaliText(document.getElementById('left-reader-content'), leftData.paliContent, onAddNoteCallback);

    // Right Pane
    const rightContentEl = document.getElementById('right-reader-content');
    if (rightContentEl) {
      if (rightData.paliContent && rightData.paliContent !== rightData.thaiContent) {
        this.renderPaliText(rightContentEl, rightData.paliContent, onAddNoteCallback);
      } else {
        rightContentEl.innerText = rightData.thaiContent || rightData.paliContent;
      }
    }

    // Single Pane
    this.renderPaliText(document.getElementById('single-reader-content'), leftData.paliContent, onAddNoteCallback);
  }

  setLeftBook(bookId, onAddNoteCallback) {
    this.leftBookId = bookId;
    this.loadBookContent(onAddNoteCallback);
  }

  setRightBook(bookId, onAddNoteCallback) {
    this.rightBookId = bookId;
    this.loadBookContent(onAddNoteCallback);
  }

  toggleSplitView(enableSplit) {
    this.isSplitView = enableSplit;
    if (enableSplit) {
      this.singlePane?.classList.add('hidden');
      this.splitContainer?.classList.remove('hidden');
      this.splitContainer?.classList.add('flex');
    } else {
      this.splitContainer?.classList.add('hidden');
      this.splitContainer?.classList.remove('flex');
      this.singlePane?.classList.remove('hidden');
    }
  }

  toggleSyncScroll() {
    this.isSyncScroll = !this.isSyncScroll;
    return this.isSyncScroll;
  }

  setFontSize(newSize) {
    this.fontSize = Math.min(28, Math.max(14, newSize));
    document.querySelectorAll('.pali-text').forEach(el => {
      el.style.fontSize = `${this.fontSize}px`;
    });
  }

  increaseFontSize() {
    this.setFontSize(this.fontSize + 2);
  }

  decreaseFontSize() {
    this.setFontSize(this.fontSize - 2);
  }

  renderPaliText(containerElement, rawText, onAddNoteCallback) {
    if (!containerElement || !rawText) return;

    const words = rawText.split(/(\s+)/);
    const htmlContent = words.map(w => {
      if (w.trim().length === 0) return w;
      return `<span class="pali-word" data-word="${w.trim()}">${w}</span>`;
    }).join('');

    containerElement.innerHTML = `<div class="pali-text">${htmlContent}</div>`;

    containerElement.querySelectorAll('.pali-word').forEach(wordEl => {
      wordEl.addEventListener('click', (e) => {
        e.stopPropagation();
        const word = wordEl.getAttribute('data-word');
        showDictionaryPopover(word, e, onAddNoteCallback);
      });
    });
  }
}
