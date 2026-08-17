// src/notes.js
// Lb.Palilight - Note Workspace & Export Controller

import { saveNote, fetchNotes, deleteNote } from './sync.js';

export class NoteManager {
  constructor(textareaEl, noteListContainerEl, exportBtnEl) {
    this.textarea = textareaEl;
    this.noteListContainer = noteListContainerEl;
    this.exportBtn = exportBtnEl;
    this.autoSaveTimer = null;

    this.initEvents();
  }

  initEvents() {
    if (this.textarea) {
      // Auto-Save ทุก 3 วินาทีเมื่อหยุดพิมพ์
      this.textarea.addEventListener('input', () => {
        clearTimeout(this.autoSaveTimer);
        this.autoSaveTimer = setTimeout(() => {
          this.autoSaveCurrentNote();
        }, 2000);
      });
    }

    if (this.exportBtn) {
      this.exportBtn.addEventListener('click', () => {
        this.showExportModal();
      });
    }
  }

  async autoSaveCurrentNote() {
    if (!this.textarea) return;
    const content = this.textarea.value.trim();
    if (!content) return;

    // ดึง tag จากข้อความ เช่น #ไวยากรณ์ #คำยาก
    const tags = content.match(/#[^\s#]+/g) || [];

    const notePayload = {
      id: 'main_workspace_note',
      book_id: 'dhammapada_1',
      content: content,
      tags: tags,
      updated_at: new Date().toISOString()
    };

    await saveNote(notePayload);
    this.renderNoteList();
  }

  async renderNoteList() {
    if (!this.noteListContainer) return;
    const notes = await fetchNotes();

    if (notes.length === 0) {
      this.noteListContainer.innerHTML = `
        <div class="text-center text-slate-400 py-6 text-xs">
          ยังไม่มีโน้ตส่วนตัว พิมพ์ข้อความในกล่องด้านบนเพื่อเริ่มบันทึก
        </div>
      `;
      return;
    }

    this.noteListContainer.innerHTML = notes.map(note => `
      <div class="p-3 bg-amber-50/80 rounded-lg border border-amber-200/70 text-xs relative group">
        <div class="font-medium text-amber-950 line-clamp-3 whitespace-pre-wrap">${note.content}</div>
        <div class="flex items-center justify-between mt-2 pt-2 border-t border-amber-200/50 text-[10px] text-amber-800">
          <div class="flex gap-1 flex-wrap">
            ${(note.tags || []).map(t => `<span class="px-1.5 py-0.5 bg-amber-200/60 rounded text-amber-900 font-semibold">${t}</span>`).join('')}
          </div>
          <span>${new Date(note.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <button class="absolute top-2 right-2 text-slate-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition" onclick="window.deleteNoteHandler('${note.id}')">✕</button>
      </div>
    `).join('');
  }

  /**
   * ส่งออกโน้ตเป็นไฟล์ TXT / Markdown หรือสั่ง Print เป็น PDF
   */
  exportAsFile(format = 'markdown') {
    const content = this.textarea ? this.textarea.value : '';
    const dateStr = new Date().toISOString().split('T')[0];
    const filename = `Lb_Palilight_Notes_${dateStr}.${format === 'markdown' ? 'md' : 'txt'}`;

    const header = `# 🩵 Lb.Palilight - โน้ตสรุปความ\nวันที่: ${new Date().toLocaleDateString('th-TH')}\n-----------------------------------\n\n`;
    const fullText = header + content;

    const blob = new Blob([fullText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  showExportModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-sky-100 text-slate-800">
        <h3 class="text-lg font-bold text-sky-900 mb-2 flex items-center gap-2">
          <span>📤</span> ส่งออกโน้ตส่วนตัว
        </h3>
        <p class="text-xs text-slate-500 mb-4">เลือกรูปแบบไฟล์ที่ต้องการนำไปใช้งานต่อ</p>
        
        <div class="space-y-2 mb-6">
          <button id="exp-pdf" class="w-full py-2.5 px-4 bg-sky-50 hover:bg-sky-100 text-sky-800 rounded-xl font-semibold text-sm flex items-center gap-3 transition border border-sky-200">
            <span>📄</span> ส่งออกเป็น PDF (สั่งพิมพ์)
          </button>
          <button id="exp-md" class="w-full py-2.5 px-4 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-xl font-semibold text-sm flex items-center gap-3 transition border border-slate-200">
            <span>📝</span> ส่งออกเป็น Markdown (.md)
          </button>
          <button id="exp-txt" class="w-full py-2.5 px-4 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-xl font-semibold text-sm flex items-center gap-3 transition border border-slate-200">
            <span>🗒️</span> ส่งออกเป็น Text File (.txt)
          </button>
        </div>

        <button id="close-exp-modal" class="w-full py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-sm font-semibold">ยกเลิก</button>
      </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector('#exp-pdf').addEventListener('click', () => {
      window.print();
      modal.remove();
    });
    modal.querySelector('#exp-md').addEventListener('click', () => {
      this.exportAsFile('markdown');
      modal.remove();
    });
    modal.querySelector('#exp-txt').addEventListener('click', () => {
      this.exportAsFile('txt');
      modal.remove();
    });
    modal.querySelector('#close-exp-modal').addEventListener('click', () => modal.remove());
  }
}
