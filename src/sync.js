// src/sync.js
// Lb.Palilight - Data Sync Engine (Auto-Save Notes & User Bookshelf Sync with Supabase)

import { getSupabase } from './supabaseClient.js';
import { getCurrentUser } from './auth.js';

// LocalStorage Keys
const LOCAL_STORAGE_NOTES_KEY = 'lb_palilight_notes';
const LOCAL_STORAGE_BOOKSHELF_KEY = 'lb_palilight_bookshelf';

/* ==========================================
 * 📝 ระบบจัดการ Auto-Save โน้ต (notes Table)
 * ========================================== */

/**
 * บันทึกหรืออัปเดตโน้ต (Auto-Save)
 * @param {Object} noteData - { id, book_id, content, tags, sticky_notes, updated_at }
 */
export async function saveNote(noteData) {
  const user = await getCurrentUser();
  const timestamp = new Date().toISOString();

  const noteToSave = {
    ...noteData,
    id: noteData.id || `note_${Date.now()}`,
    updated_at: timestamp,
  };

  // 1. บันทึกลง LocalStorage เสมอเป็นอันดับแรก (Offline & Instant Performance)
  saveNoteToLocalStorage(noteToSave);

  // 2. ถ้าผู้ใช้ล็อกอินอยู่ ให้ ซิงค์/Upsert ลงตาราง `notes` บน Supabase
  if (user) {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const payload = {
          id: noteToSave.id,
          user_id: user.id,
          book_id: noteToSave.book_id || null,
          content: noteToSave.content || '',
          tags: noteToSave.tags || [],
          sticky_notes: noteToSave.sticky_notes || [],
          updated_at: timestamp
        };

        const { data, error } = await supabase
          .from('notes')
          .upsert(payload, { onConflict: 'id' });

        if (error) {
          console.error("Supabase note sync error:", error.message);
        } else {
          console.log("Note synced to Supabase successfully:", noteToSave.id);
        }
      } catch (err) {
        console.error("Failed to sync note to Supabase:", err);
      }
    }
  }

  return noteToSave;
}

/**
 * ดึงรายการโน้ตทั้งหมด (จาก Supabase หากล็อกอิน หรือดึงจาก LocalStorage)
 */
export async function fetchNotes(bookId = null) {
  const user = await getCurrentUser();

  if (user) {
    const supabase = getSupabase();
    if (supabase) {
      try {
        let query = supabase.from('notes').select('*').eq('user_id', user.id);
        if (bookId) {
          query = query.eq('book_id', bookId);
        }

        const { data, error } = await query.order('updated_at', { ascending: false });

        if (!error && data) {
          // อัปเดต LocalStorage ด้วยข้อมูลล่าสุดจาก Cloud
          localStorage.setItem(LOCAL_STORAGE_NOTES_KEY, JSON.stringify(data));
          return data;
        }
      } catch (err) {
        console.warn("Could not fetch notes from Supabase, falling back to LocalStorage:", err);
      }
    }
  }

  // Fallback: ดึงจาก LocalStorage
  const localNotes = getNotesFromLocalStorage();
  if (bookId) {
    return localNotes.filter(n => n.book_id === bookId);
  }
  return localNotes;
}

/**
 * ลบโน้ต
 * @param {string} noteId 
 */
export async function deleteNote(noteId) {
  // ลบจาก LocalStorage
  let localNotes = getNotesFromLocalStorage();
  localNotes = localNotes.filter(n => n.id !== noteId);
  localStorage.setItem(LOCAL_STORAGE_NOTES_KEY, JSON.stringify(localNotes));

  // ลบจาก Supabase ถ้าล็อกอินอยู่
  const user = await getCurrentUser();
  if (user) {
    const supabase = getSupabase();
    if (supabase) {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', noteId)
        .eq('user_id', user.id);

      if (error) console.error("Supabase note delete error:", error.message);
    }
  }

  return true;
}


/* ==================================================
 * 📚 ระบบจัดการคลังหนังสือส่วนตัว (user_bookshelf Table)
 * ================================================== */

/**
 * เพิ่มหนังสือเข้าคลังส่วนตัว (My Shelf)
 * @param {Object} bookData - { book_id, title, category, cover_url, total_pages, last_read_page, progress }
 */
export async function addToBookshelf(bookData) {
  const user = await getCurrentUser();
  const timestamp = new Date().toISOString();

  const item = {
    ...bookData,
    added_at: timestamp,
    last_read_at: timestamp,
    last_read_page: bookData.last_read_page || 1,
    progress: bookData.progress || 0
  };

  // 1. บันทึกลง LocalStorage
  addBookToLocalStorage(item);

  // 2. ถ้าล็อกอินอยู่ ให้ ซิงค์/Upsert ลงตาราง `user_bookshelf` บน Supabase
  if (user) {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const payload = {
          user_id: user.id,
          book_id: item.book_id,
          title: item.title || '',
          category: item.category || 'บาลีไวยากรณ์',
          cover_url: item.cover_url || '',
          last_read_page: item.last_read_page,
          progress: item.progress,
          updated_at: timestamp
        };

        const { data, error } = await supabase
          .from('user_bookshelf')
          .upsert(payload, { onConflict: 'user_id, book_id' });

        if (error) {
          console.error("Supabase bookshelf sync error:", error.message);
        } else {
          console.log("Book added to Supabase bookshelf:", item.book_id);
        }
      } catch (err) {
        console.error("Failed to sync book to Supabase:", err);
      }
    }
  }

  return item;
}

/**
 * อัปเดตตำแหน่งอ่านล่าสุด (Last Read Location & Progress)
 * @param {string} bookId 
 * @param {number} page 
 * @param {number} progress 
 */
export async function updateReadLocation(bookId, page, progress = 0) {
  const user = await getCurrentUser();
  const timestamp = new Date().toISOString();

  // 1. อัปเดต LocalStorage
  let localBooks = getBookshelfFromLocalStorage();
  const index = localBooks.findIndex(b => b.book_id === bookId);
  if (index !== -1) {
    localBooks[index].last_read_page = page;
    localBooks[index].progress = progress;
    localBooks[index].last_read_at = timestamp;
    localStorage.setItem(LOCAL_STORAGE_BOOKSHELF_KEY, JSON.stringify(localBooks));
  }

  // 2. อัปเดต Supabase
  if (user) {
    const supabase = getSupabase();
    if (supabase) {
      const { error } = await supabase
        .from('user_bookshelf')
        .update({
          last_read_page: page,
          progress: progress,
          updated_at: timestamp
        })
        .eq('user_id', user.id)
        .eq('book_id', bookId);

      if (error) console.error("Supabase read location update error:", error.message);
    }
  }
}

/**
 * ดึงรายการคลังหนังสือส่วนตัวทั้งหมด
 */
export async function fetchBookshelf() {
  const user = await getCurrentUser();

  if (user) {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('user_bookshelf')
          .select('*')
          .eq('user_id', user.id)
          .order('updated_at', { ascending: false });

        if (!error && data) {
          localStorage.setItem(LOCAL_STORAGE_BOOKSHELF_KEY, JSON.stringify(data));
          return data;
        }
      } catch (err) {
        console.warn("Could not fetch bookshelf from Supabase, using LocalStorage:", err);
      }
    }
  }

  return getBookshelfFromLocalStorage();
}

/**
 * ลบหนังสือออกจากคลังส่วนตัว
 * @param {string} bookId 
 */
export async function removeFromBookshelf(bookId) {
  // ลบใน LocalStorage
  let localBooks = getBookshelfFromLocalStorage();
  localBooks = localBooks.filter(b => b.book_id !== bookId);
  localStorage.setItem(LOCAL_STORAGE_BOOKSHELF_KEY, JSON.stringify(localBooks));

  // ลบใน Supabase
  const user = await getCurrentUser();
  if (user) {
    const supabase = getSupabase();
    if (supabase) {
      const { error } = await supabase
        .from('user_bookshelf')
        .delete()
        .eq('user_id', user.id)
        .eq('book_id', bookId);

      if (error) console.error("Supabase bookshelf remove error:", error.message);
    }
  }

  return true;
}


/* ==========================================
 * 🔄 Sync Engine Helpers (Offline → Cloud)
 * ========================================== */

/**
 * ซิงค์ข้อมูลออฟไลน์ค้างอยู่จาก LocalStorage ขึ้น Supabase ทั้งหมด (เมื่อเปิดแอปหรือล็อกอินสำเร็จ)
 */
export async function syncOfflineDataToCloud() {
  const user = await getCurrentUser();
  if (!user) return;

  const supabase = getSupabase();
  if (!supabase) return;

  console.log("Starting offline data sync to Supabase Cloud...");

  // 1. ซิงค์ Notes
  const localNotes = getNotesFromLocalStorage();
  if (localNotes.length > 0) {
    const notesPayload = localNotes.map(n => ({
      id: n.id,
      user_id: user.id,
      book_id: n.book_id || null,
      content: n.content || '',
      tags: n.tags || [],
      sticky_notes: n.sticky_notes || [],
      updated_at: n.updated_at || new Date().toISOString()
    }));

    await supabase.from('notes').upsert(notesPayload, { onConflict: 'id' });
  }

  // 2. ซิงค์ Bookshelf
  const localBooks = getBookshelfFromLocalStorage();
  if (localBooks.length > 0) {
    const bookshelfPayload = localBooks.map(b => ({
      user_id: user.id,
      book_id: b.book_id,
      title: b.title || '',
      category: b.category || '',
      cover_url: b.cover_url || '',
      last_read_page: b.last_read_page || 1,
      progress: b.progress || 0,
      updated_at: b.last_read_at || new Date().toISOString()
    }));

    await supabase.from('user_bookshelf').upsert(bookshelfPayload, { onConflict: 'user_id, book_id' });
  }

  console.log("Offline data sync completed.");
}


/* LocalStorage Helper Functions */

function getNotesFromLocalStorage() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_NOTES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveNoteToLocalStorage(note) {
  const notes = getNotesFromLocalStorage();
  const idx = notes.findIndex(n => n.id === note.id);
  if (idx !== -1) {
    notes[idx] = note;
  } else {
    notes.unshift(note);
  }
  localStorage.setItem(LOCAL_STORAGE_NOTES_KEY, JSON.stringify(notes));
}

function getBookshelfFromLocalStorage() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_BOOKSHELF_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function addBookToLocalStorage(book) {
  const books = getBookshelfFromLocalStorage();
  const idx = books.findIndex(b => b.book_id === book.book_id);
  if (idx !== -1) {
    books[idx] = { ...books[idx], ...book };
  } else {
    books.unshift(book);
  }
  localStorage.setItem(LOCAL_STORAGE_BOOKSHELF_KEY, JSON.stringify(books));
}
