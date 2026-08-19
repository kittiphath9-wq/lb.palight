// src/app.js
// Lb.Palilight - Main Application Hub (GoodNotes Digital Notebook Style Flow)

import { getSupabase } from './supabaseClient.js';
import * as auth from './auth.js';
import * as sync from './sync.js';
import { ReaderManager } from './reader.js';
import { CanvasAnnotationEngine, createStickyNote } from './canvas.js';
import { showDictionaryPopover } from './dictionary.js';
import { NoteManager } from './notes.js';
import { ReadingStatsEngine } from './stats.js';
import { SearchEngine } from './search.js';
import { initPWA, showToast } from './pwa.js';

document.addEventListener('DOMContentLoaded', async () => {
  console.log("🩵 Initializing Lb.Palilight GoodNotes Digital Notebook Suite...");

  // 1. PWA & Notifications
  const pwaBtn = document.getElementById('pwa-install-btn');
  initPWA(pwaBtn);

  // 2. Subsystems Initializer
  const searchEngine = new SearchEngine();
  const statsEngine = new ReadingStatsEngine();
  
  const dashboardView = document.getElementById('center-document-dashboard');
  const readerWorkspaceView = document.getElementById('goodnotes-reader-workspace');

  const singleView = document.getElementById('single-view-container');
  const leftReader = document.getElementById('left-reader-pane');
  const rightReader = document.getElementById('right-reader-pane');
  const splitView = document.getElementById('split-view-container');

  const readerManager = new ReaderManager(singleView, leftReader, rightReader, splitView);

  // Canvas Engines
  const leftCanvas = new CanvasAnnotationEngine(document.getElementById('left-annotation-canvas'), leftReader);
  const rightCanvas = new CanvasAnnotationEngine(document.getElementById('right-annotation-canvas'), rightReader);
  const singleCanvas = new CanvasAnnotationEngine(document.getElementById('single-annotation-canvas'), singleView);

  const activeCanvases = [leftCanvas, rightCanvas, singleCanvas];

  // Note Manager
  const noteTextarea = document.getElementById('main-note-textarea');
  const savedNotesContainer = document.getElementById('saved-notes-list');
  const exportBtn = document.getElementById('export-note-modal-btn');
  const noteManager = new NoteManager(noteTextarea, savedNotesContainer, exportBtn);

  const onAddNoteFromDict = (dictData) => {
    if (noteTextarea) {
      noteTextarea.value += `\n📌 ${dictData.word} (${dictData.type}): ${dictData.meaningThai} [${dictData.root}]`;
      noteManager.autoSaveCurrentNote();
      showToast(`เพิ่มคำว่า "${dictData.word}" ลงในโน้ตแล้ว`, 'success');
    }
  };

  // ------------------------------------------
  // 🔄 Dashboard <-> Reader Workspace Flow
  // ------------------------------------------
  function openReaderMode(bookId = 'dhammapada_1') {
    dashboardView?.classList.add('hidden');
    readerWorkspaceView?.classList.remove('hidden');
    readerManager.openBook(bookId, onAddNoteFromDict);
  }

  function backToDashboard() {
    readerWorkspaceView?.classList.add('hidden');
    dashboardView?.classList.remove('hidden');
  }

  document.getElementById('back-to-dashboard-btn')?.addEventListener('click', backToDashboard);

  // Global Tab Handlers for Window
  window.switchTabHandler = (tabId) => {
    readerManager.openBook(tabId, onAddNoteFromDict);
  };

  window.closeTabHandler = (tabId) => {
    readerManager.closeTab(tabId);
    if (readerManager.openTabs.length === 0) {
      backToDashboard();
    }
  };

  // Bind Book Card Click Events (In Center Dashboard & Left Sidebar)
  document.querySelectorAll('.book-card-item').forEach(card => {
    card.addEventListener('click', () => {
      const bookId = card.getAttribute('data-book-id') || 'dhammapada_1';
      openReaderMode(bookId);
    });
  });

  // Dual Split View Dropdown Selectors
  const leftSelect = document.getElementById('left-book-select');
  const rightSelect = document.getElementById('right-book-select');

  leftSelect?.addEventListener('change', (e) => {
    readerManager.setLeftBook(e.target.value, onAddNoteFromDict);
  });

  rightSelect?.addEventListener('change', (e) => {
    readerManager.setRightBook(e.target.value, onAddNoteFromDict);
  });

  // ------------------------------------------
  // 🔀 Left Sidebar Tab Switching
  // ------------------------------------------
  const tabBtns = {
    shelf: document.getElementById('tab-btn-shelf'),
    library: document.getElementById('tab-btn-library'),
    upload: document.getElementById('tab-btn-upload'),
    toc: document.getElementById('tab-btn-toc')
  };

  const tabContents = {
    shelf: document.getElementById('tab-content-shelf'),
    library: document.getElementById('tab-content-library'),
    upload: document.getElementById('tab-content-upload'),
    toc: document.getElementById('tab-content-toc')
  };

  function switchLeftTab(targetKey) {
    Object.keys(tabBtns).forEach(key => {
      if (key === targetKey) {
        tabBtns[key]?.classList.add('bg-sky-500', 'text-white', 'font-bold');
        tabBtns[key]?.classList.remove('text-slate-600');
        tabContents[key]?.classList.remove('hidden');
      } else {
        tabBtns[key]?.classList.remove('bg-sky-500', 'text-white', 'font-bold');
        tabBtns[key]?.classList.add('text-slate-600');
        tabContents[key]?.classList.add('hidden');
      }
    });
  }

  Object.keys(tabBtns).forEach(key => {
    tabBtns[key]?.addEventListener('click', () => switchLeftTab(key));
  });

  // ------------------------------------------
  // ⬆️ PDF Upload Controller
  // ------------------------------------------
  const dropZone = document.getElementById('pdf-drop-zone');
  const fileInput = document.getElementById('pdf-file-input');
  const quickUploadBtn = document.getElementById('dashboard-quick-upload-btn');

  if (quickUploadBtn && fileInput) {
    quickUploadBtn.addEventListener('click', () => {
      switchLeftTab('upload');
      fileInput.click();
    });
  }

  if (dropZone && fileInput) {
    dropZone.addEventListener('click', () => fileInput.click());

    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('bg-sky-200/50', 'border-sky-500');
    });

    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('bg-sky-200/50', 'border-sky-500');
    });

    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('bg-sky-200/50', 'border-sky-500');
      const files = e.dataTransfer.files;
      if (files.length > 0) handlePdfUpload(files[0]);
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) handlePdfUpload(e.target.files[0]);
    });
  }

  function handlePdfUpload(file) {
    if (file.type !== 'application/pdf') {
      showToast('กรุณาอัปโหลดเฉพาะไฟล์ PDF เท่านั้น!', 'error');
      return;
    }

    const progressBox = document.getElementById('upload-progress-box');
    const progressFilename = document.getElementById('upload-filename');
    const progressPercent = document.getElementById('upload-percent');
    const progressBar = document.getElementById('upload-progress-bar');

    progressBox?.classList.remove('hidden');
    if (progressFilename) progressFilename.innerText = file.name;

    let progress = 0;
    const interval = setInterval(() => {
      progress += 25;
      if (progressPercent) progressPercent.innerText = `${progress}%`;
      if (progressBar) progressBar.style.width = `${progress}%`;

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          progressBox?.classList.add('hidden');
          showToast(`อัปโหลดไฟล์ "${file.name}" เข้าสู่คลังสำเร็จ!`, 'success');
          openReaderMode('user_pdf_sample');
        }, 400);
      }
    }, 150);
  }

  // ------------------------------------------
  // 🖊️ Annotation Toolbar & Canvas Controllers
  // ------------------------------------------
  const colorPicker = document.getElementById('canvas-color-picker');
  const sizeSlider = document.getElementById('canvas-size-slider');
  const opacitySlider = document.getElementById('canvas-opacity-slider');

  const toolBtns = {
    select: document.getElementById('tool-select-btn'),
    laser: document.getElementById('tool-laser-btn'),
    pencil: document.getElementById('tool-pencil-btn'),
    pen: document.getElementById('tool-pen-btn'),
    highlighter: document.getElementById('tool-highlighter-btn'),
    ruler: document.getElementById('tool-ruler-btn')
  };

  function selectTool(toolName) {
    Object.keys(toolBtns).forEach(key => {
      if (key === toolName || (key === 'select' && toolName === 'none')) {
        toolBtns[key]?.classList.add('bg-sky-200', 'text-sky-900', 'font-bold');
      } else {
        toolBtns[key]?.classList.remove('bg-sky-200', 'text-sky-900', 'font-bold');
      }
    });

    const targetTool = toolName === 'select' ? 'none' : toolName;
    activeCanvases.forEach(c => c.setTool(targetTool));

    if (toolName === 'highlighter') {
      if (opacitySlider) opacitySlider.value = 0.35;
      activeCanvases.forEach(c => c.setOpacity(0.35));
    } else if (toolName === 'pen' || toolName === 'pencil') {
      if (opacitySlider) opacitySlider.value = 1.0;
      activeCanvases.forEach(c => c.setOpacity(1.0));
    }
  }

  Object.keys(toolBtns).forEach(key => {
    toolBtns[key]?.addEventListener('click', () => selectTool(key));
  });

  colorPicker?.addEventListener('input', (e) => activeCanvases.forEach(c => c.setColor(e.target.value)));
  sizeSlider?.addEventListener('input', (e) => activeCanvases.forEach(c => c.setLineWidth(e.target.value)));
  opacitySlider?.addEventListener('input', (e) => activeCanvases.forEach(c => c.setOpacity(e.target.value)));

  document.getElementById('clear-canvas-btn')?.addEventListener('click', () => {
    if (confirm('คุณต้องการล้างคราบวาดทั้งหมดบนหน้านี้หรือไม่?')) {
      activeCanvases.forEach(c => c.clearCanvas());
      showToast('ล้างคราบวาดเรียบร้อยแล้ว', 'info');
    }
  });

  // ------------------------------------------
  // 📖 1. Fullscreen Reader Mode Controller
  // ------------------------------------------
  let isFullscreenReader = false;
  const fullscreenBtn = document.getElementById('fullscreen-reader-btn');
  const leftSidebar = document.getElementById('left-sidebar');
  const rightSidebar = document.getElementById('right-sidebar');
  const resizerLeft = document.getElementById('resizer-left');
  const resizerRight = document.getElementById('resizer-right');

  fullscreenBtn?.addEventListener('click', () => {
    isFullscreenReader = !isFullscreenReader;
    if (isFullscreenReader) {
      leftSidebar?.classList.add('hidden');
      rightSidebar?.classList.add('hidden');
      resizerLeft?.classList.add('hidden');
      resizerRight?.classList.add('hidden');
      fullscreenBtn.innerHTML = '<span>🗗</span> ย่อขนาด';
      fullscreenBtn.classList.replace('bg-sky-700', 'bg-amber-600');
      showToast('เข้าสู่โหมดขยายเต็มจอ (Fullscreen)', 'info');
    } else {
      leftSidebar?.classList.remove('hidden');
      rightSidebar?.classList.remove('hidden');
      resizerLeft?.classList.remove('hidden');
      resizerRight?.classList.remove('hidden');
      fullscreenBtn.innerHTML = '<span>⛶</span> ขยายเต็มจอ';
      fullscreenBtn.classList.replace('bg-amber-600', 'bg-sky-700');
      showToast('ออกจากโหมดขยายเต็มจอ', 'info');
    }
    setTimeout(() => activeCanvases.forEach(c => c.initCanvasSize()), 200);
  });

  // ------------------------------------------
  // ↔️ 2. Resizable Panels Controller (Left/Center/Right)
  // ------------------------------------------
  (function initPanelResizers() {
    const leftSide = document.getElementById('left-sidebar');
    const rightSide = document.getElementById('right-sidebar');

    if (resizerLeft && leftSide) {
      let isDraggingLeft = false;
      resizerLeft.addEventListener('mousedown', (e) => {
        isDraggingLeft = true;
        resizerLeft.classList.add('dragging');
        document.body.style.cursor = 'col-resize';
      });

      document.addEventListener('mousemove', (e) => {
        if (!isDraggingLeft) return;
        const newWidth = Math.max(180, Math.min(e.clientX - 12, 480));
        leftSide.style.width = `${newWidth}px`;
        activeCanvases.forEach(c => c.initCanvasSize());
      });

      document.addEventListener('mouseup', () => {
        if (isDraggingLeft) {
          isDraggingLeft = false;
          resizerLeft.classList.remove('dragging');
          document.body.style.cursor = 'default';
        }
      });
    }

    if (resizerRight && rightSide) {
      let isDraggingRight = false;
      resizerRight.addEventListener('mousedown', (e) => {
        isDraggingRight = true;
        resizerRight.classList.add('dragging');
        document.body.style.cursor = 'col-resize';
      });

      document.addEventListener('mousemove', (e) => {
        if (!isDraggingRight) return;
        const newWidth = Math.max(180, Math.min(window.innerWidth - e.clientX - 12, 480));
        rightSide.style.width = `${newWidth}px`;
        activeCanvases.forEach(c => c.initCanvasSize());
      });

      document.addEventListener('mouseup', () => {
        if (isDraggingRight) {
          isDraggingRight = false;
          resizerRight.classList.remove('dragging');
          document.body.style.cursor = 'default';
        }
      });
    }
  })();

  // ------------------------------------------
  // 🎨 3. Theme Switcher (Sky Light / Dark Navy / Sepia)
  // ------------------------------------------
  function setTheme(themeName) {
    document.body.classList.remove('theme-sky', 'theme-slate', 'theme-dark', 'theme-sepia');
    if (themeName !== 'theme-sky') {
      document.body.classList.add(themeName);
    }
    localStorage.setItem('lb_theme', themeName);

    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
      themeToggleBtn.innerText = themeName === 'theme-dark' ? '🌙' : themeName === 'theme-sepia' ? '📜' : '🩵';
    }

    document.querySelectorAll('.theme-select-btn').forEach(btn => {
      if (btn.getAttribute('data-theme') === themeName) {
        btn.classList.add('ring-2', 'ring-sky-500', 'border-sky-500');
      } else {
        btn.classList.remove('ring-2', 'ring-sky-500', 'border-sky-500');
      }
    });
  }

  const savedTheme = localStorage.getItem('lb_theme') || 'theme-sky';
  setTheme(savedTheme);

  document.querySelectorAll('.theme-select-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-theme');
      setTheme(theme);
      showToast(`สลับธีมเป็น ${theme === 'theme-dark' ? 'Dark Navy' : theme === 'theme-sepia' ? 'Sepia Paper' : 'Sky Light'}`, 'info');
    });
  });

  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    const current = document.body.classList.contains('theme-dark') ? 'theme-dark' : document.body.classList.contains('theme-sepia') ? 'theme-sepia' : 'theme-sky';
    const nextTheme = current === 'theme-sky' ? 'theme-dark' : current === 'theme-dark' ? 'theme-sepia' : 'theme-sky';
    setTheme(nextTheme);
    showToast(`สลับธีมเป็น ${nextTheme === 'theme-dark' ? 'Dark Navy' : nextTheme === 'theme-sepia' ? 'Sepia Paper' : 'Sky Light'}`, 'info');
  });

  // ------------------------------------------
  // 🏷️ 4. Level Filter Buttons (ป.ธ.1 - ป.ธ.9)
  // ------------------------------------------
  const levelFilterBtns = document.querySelectorAll('.level-filter-btn');
  levelFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLevel = btn.getAttribute('data-level');

      levelFilterBtns.forEach(b => {
        b.classList.remove('bg-sky-500', 'text-white', 'font-bold', 'shadow-sm');
        b.classList.add('bg-slate-100', 'text-slate-700', 'font-medium');
      });
      btn.classList.remove('bg-slate-100', 'text-slate-700', 'font-medium');
      btn.classList.add('bg-sky-500', 'text-white', 'font-bold', 'shadow-sm');

      filterDashboardCards(selectedLevel);
    });
  });

  function filterDashboardCards(level) {
    const cards = document.querySelectorAll('#dashboard-book-grid .book-card-item');
    let visibleCount = 0;
    cards.forEach(card => {
      const cardLevel = card.getAttribute('data-level') || 'all';
      if (level === 'all' || cardLevel === level) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    const emptyState = document.getElementById('dashboard-empty-state');
    if (cards.length === 0 || visibleCount === 0) {
      emptyState?.classList.remove('hidden');
    } else {
      emptyState?.classList.add('hidden');
    }
  }

  document.getElementById('add-sticky-btn')?.addEventListener('click', () => {
    const activeContainer = readerManager.isSplitView ? leftReader : singleView;
    createStickyNote(activeContainer);
  });

  document.getElementById('font-increase-btn')?.addEventListener('click', () => readerManager.increaseFontSize());
  document.getElementById('font-decrease-btn')?.addEventListener('click', () => readerManager.decreaseFontSize());

  document.getElementById('mode-split-view-btn')?.addEventListener('click', () => {
    readerManager.toggleSplitView(true);
    showToast('สลับไปยังโหมดเปิด 2 จอพร้อมกัน (Split View)', 'info');
  });

  document.getElementById('mode-single-view-btn')?.addEventListener('click', () => {
    readerManager.toggleSplitView(false);
    showToast('สลับไปยังโหมดอ่านหน้าเดียว (Single View)', 'info');
  });

  document.getElementById('sync-scroll-btn')?.addEventListener('click', (e) => {
    const isSync = readerManager.toggleSyncScroll();
    e.target.innerText = `🔗 Sync Scroll: ${isSync ? 'ON' : 'OFF'}`;
  });

  // ------------------------------------------
  // 🔍 Keyboard Shortcuts & Search Panel
  // ------------------------------------------
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchEngine.showSearchPanel((bookId, page) => {
        openReaderMode(bookId);
        showToast(`เปิดหนังสือ ${bookId} หน้า ${page}`, 'success');
      });
    }
  });

  document.getElementById('global-search-input')?.addEventListener('focus', () => {
    searchEngine.showSearchPanel((bookId, page) => {
      openReaderMode(bookId);
    });
  });

  // ------------------------------------------
  // 🔐 Supabase Authentication & Profile Controller
  // ------------------------------------------
  const authModal = document.getElementById('auth-modal');
  const authLoginView = document.getElementById('auth-login-view');
  const authRegisterView = document.getElementById('auth-register-view');
  const authOtpView = document.getElementById('auth-otp-view');

  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const requestResetForm = document.getElementById('request-reset-form');
  const verifyOtpForm = document.getElementById('verify-otp-form');

  const switchToRegisterBtn = document.getElementById('switch-to-register');
  const switchToLoginBtn = document.getElementById('switch-to-login');
  const forgotPassBtn = document.getElementById('forgot-pass-btn');
  const backToLoginFromOtpBtn = document.getElementById('back-to-login-from-otp');
  const googleLoginBtn = document.getElementById('google-login-btn');
  const logoutBtn = document.getElementById('logout-btn');
  const settingsLoginBtn = document.getElementById('settings-login-btn');

  // Open & Close Auth Modal
  document.getElementById('user-avatar-btn')?.addEventListener('click', async () => {
    const user = await auth.getCurrentUser();
    if (user) {
      document.getElementById('settings-modal')?.classList.remove('hidden');
    } else {
      authModal?.classList.remove('hidden');
    }
  });

  document.getElementById('hero-start-btn')?.addEventListener('click', () => authModal?.classList.remove('hidden'));
  document.getElementById('empty-state-upload-btn')?.addEventListener('click', () => switchLeftTab('upload'));
  document.getElementById('close-auth-modal')?.addEventListener('click', () => authModal?.classList.add('hidden'));

  // Switch Modal Views
  function showAuthView(viewName) {
    authLoginView?.classList.add('hidden');
    authRegisterView?.classList.add('hidden');
    authOtpView?.classList.add('hidden');

    if (viewName === 'register') {
      authRegisterView?.classList.remove('hidden');
    } else if (viewName === 'otp') {
      authOtpView?.classList.remove('hidden');
    } else {
      authLoginView?.classList.remove('hidden');
    }
  }

  switchToRegisterBtn?.addEventListener('click', () => showAuthView('register'));
  switchToLoginBtn?.addEventListener('click', () => showAuthView('login'));
  forgotPassBtn?.addEventListener('click', () => showAuthView('otp'));
  backToLoginFromOtpBtn?.addEventListener('click', () => showAuthView('login'));
  settingsLoginBtn?.addEventListener('click', () => {
    document.getElementById('settings-modal')?.classList.add('hidden');
    authModal?.classList.remove('hidden');
  });

  // 1. Handle Login Form Submit
  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const submitBtn = document.getElementById('login-submit-btn');

    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '⏳ กำลังเข้าสู่ระบบ...';
      }

      await auth.signIn(email, password);
      showToast('🎉 เข้าสู่ระบบสำเร็จ ยินดีต้อนรับ!', 'success');
      authModal?.classList.add('hidden');
      document.getElementById('landing-page-container')?.classList.add('hidden');
    } catch (err) {
      console.error('Login error:', err);
      showToast(`เข้าสู่ระบบไม่สำเร็จ: ${err.message || 'รหัสผ่านไม่ถูกต้อง'}`, 'error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>🔑</span> เข้าสู่ระบบ';
      }
    }
  });

  // 2. Handle Register Form Submit
  registerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-pass').value;
    const paliLevel = document.getElementById('reg-pali-level').value;
    const submitBtn = document.getElementById('register-submit-btn');

    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '⏳ กำลังสมัครสมาชิก...';
      }

      await auth.signUp(email, password, { displayName: name, level: paliLevel });
      showToast('✨ สมัครสมาชิกสำเร็จ! กรุณาตรวจสอบอีเมลของคุณเพื่อยืนยันบัญชี', 'success');
      showAuthView('login');
    } catch (err) {
      console.error('Register error:', err);
      showToast(`สมัครสมาชิกไม่สำเร็จ: ${err.message}`, 'error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>✨</span> สมัครใช้งานฟรี';
      }
    }
  });

  // 3. Handle Google OAuth Login
  googleLoginBtn?.addEventListener('click', async () => {
    try {
      await auth.signInWithGoogle();
    } catch (err) {
      showToast(`Google Login: ${err.message}`, 'error');
    }
  });

  // 4. Handle Reset Password Request (OTP)
  requestResetForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('reset-email').value.trim();
    try {
      await auth.resetPasswordForEmail(email);
      showToast(`ส่งรหัสยืนยัน OTP ไปยังอีเมล ${email} เรียบร้อยแล้ว!`, 'success');
    } catch (err) {
      showToast(`ไม่สามารถส่ง OTP: ${err.message}`, 'error');
    }
  });

  // 5. Handle Verify OTP
  verifyOtpForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('reset-email').value.trim();
    const token = document.getElementById('otp-token').value.trim();
    try {
      await auth.verifyOtp(email, token, 'recovery');
      showToast('✅ ยืนยัน OTP สำเร็จ! สามารถตั้งรหัสผ่านใหม่ได้', 'success');
      authModal?.classList.add('hidden');
    } catch (err) {
      showToast(`รหัส OTP ไม่ถูกต้อง: ${err.message}`, 'error');
    }
  });

  // 6. Handle Logout
  logoutBtn?.addEventListener('click', async () => {
    try {
      await auth.signOut();
      showToast('ออกจากระบบเรียบร้อยแล้ว', 'info');
      document.getElementById('settings-modal')?.classList.add('hidden');
    } catch (err) {
      showToast(`Logout: ${err.message}`, 'error');
    }
  });

  // Handle Profile Edit Form Submit
  const profileEditForm = document.getElementById('profile-edit-form');
  profileEditForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('profile-name-input').value.trim();
    const level = document.getElementById('profile-level-select').value;

    try {
      await auth.updateProfile({ displayName: name, paliLevel: level });
      showToast('💾 บันทึกข้อมูลโปรไฟล์เรียบร้อยแล้ว!', 'success');
      const updatedUser = await auth.getCurrentUser();
      updateUserUI(updatedUser);
    } catch (err) {
      showToast(`ไม่สามารถบันทึกโปรไฟล์: ${err.message}`, 'error');
    }
  });

  // ------------------------------------------
  // 🔄 Update User UI State (Auth Listener)
  // ------------------------------------------
  async function updateUserUI(user) {
    const avatarBtn = document.getElementById('user-avatar-btn');
    const profileName = document.getElementById('user-profile-name');
    const profileEmail = document.getElementById('user-profile-email');
    const profileLevel = document.getElementById('user-profile-level');
    const profileAvatar = document.getElementById('user-profile-avatar');

    if (user) {
      const displayName = user.user_metadata?.display_name || user.email?.split('@')[0] || 'ผู้ใช้งาน';
      const paliLevel = user.user_metadata?.pali_level || 'ป.ธ.1-2';
      const initialChar = displayName.charAt(0).toUpperCase();

      if (avatarBtn) avatarBtn.innerText = initialChar;
      if (profileAvatar) profileAvatar.innerText = initialChar;
      if (profileName) profileName.innerText = displayName;
      if (profileEmail) profileEmail.innerText = user.email;
      if (profileLevel) profileLevel.innerText = `ระดับชั้น: ${paliLevel}`;

      logoutBtn?.classList.remove('hidden');
      settingsLoginBtn?.classList.add('hidden');

      // Sync User Data
      sync.syncBookshelfFromCloud();
      sync.syncNotesFromCloud();
    } else {
      if (avatarBtn) avatarBtn.innerText = '👤';
      if (profileAvatar) profileAvatar.innerText = '👤';
      if (profileName) profileName.innerText = 'ผู้ใช้งานทั่วไป (Guest)';
      if (profileEmail) profileEmail.innerText = 'ไม่ได้เข้าสู่ระบบ';
      if (profileLevel) profileLevel.innerText = 'โหมดใช้งานทั่วไป';

      logoutBtn?.classList.add('hidden');
      settingsLoginBtn?.classList.remove('hidden');
    }
  }

  // Check initial User session & Listen for Auth State Changes
  const initialUser = await auth.getCurrentUser();
  updateUserUI(initialUser);

  auth.onAuthStateChange((event, session) => {
    console.log('🔄 Auth State Changed:', event, session);
    updateUserUI(session?.user || null);
  });

  // ------------------------------------------
  // 📊 Modals Controllers
  // ------------------------------------------
  const statsModal = document.getElementById('stats-modal');
  document.getElementById('stats-dashboard-btn')?.addEventListener('click', () => {
    statsModal?.classList.remove('hidden');
    statsEngine.renderStatsDashboard(document.getElementById('stats-dashboard-container'));
  });

  document.getElementById('close-stats-modal')?.addEventListener('click', () => statsModal?.classList.add('hidden'));

  const settingsModal = document.getElementById('settings-modal');
  document.getElementById('open-settings-modal-btn')?.addEventListener('click', () => settingsModal?.classList.remove('hidden'));
  document.getElementById('close-settings-modal')?.addEventListener('click', () => settingsModal?.classList.add('hidden'));

  document.getElementById('hero-preview-btn')?.addEventListener('click', () => {
    document.getElementById('landing-page-container')?.classList.add('hidden');
  });

  document.getElementById('landing-logo-btn')?.addEventListener('click', () => {
    backToDashboard();
  });

  // Load Saved Notes Initially
  noteManager.renderNoteList();

  console.log("✅ Lb.Palilight GoodNotes Notebook Suite Ready.");
});
