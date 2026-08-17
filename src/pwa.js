// src/pwa.js
// Lb.Palilight - PWA Manager & Notification System

let deferredPrompt = null;

export function initPWA(installBtnElement) {
  // Register Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('✅ ServiceWorker registered with scope:', reg.scope))
        .catch(err => console.warn('⚠️ ServiceWorker registration failed:', err));
    });
  }

  // Listen for BeforeInstallPrompt Event
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtnElement) {
      installBtnElement.classList.remove('hidden');
    }
  });

  if (installBtnElement) {
    installBtnElement.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User prompt outcome: ${outcome}`);
        deferredPrompt = null;
        installBtnElement.classList.add('hidden');
      }
    });
  }

  // Online / Offline Detection
  window.addEventListener('online', () => {
    showToast('คุณกลับมาเชื่อมต่ออินเทอร์เน็ตแล้ว ระบบกำลังซิงค์ข้อมูล...', 'success');
  });

  window.addEventListener('offline', () => {
    showToast('คุณกำลังใช้งานโหมดออฟไลน์ ข้อมูลจะถูกบันทึกไว้ใน LocalStorage', 'warning');
  });
}

/**
 * แสดง Toast Notification แบบลอยมุมขวาบน (4 วินาทีแล้วจางหาย)
 * @param {string} message - ข้อความแจ้งเตือน
 * @param {'success'|'info'|'warning'|'error'} type - ประเภท
 */
export function showToast(message, type = 'info') {
  let container = document.getElementById('toast-notification-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-notification-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: '✅',
    info: 'ℹ️',
    warning: '⚠️',
    error: '❌'
  };

  const colors = {
    success: 'bg-emerald-500 text-white',
    info: 'bg-sky-600 text-white',
    warning: 'bg-amber-500 text-white',
    error: 'bg-red-500 text-white'
  };

  const toast = document.createElement('div');
  toast.className = `toast px-4 py-3 rounded-xl font-medium text-sm flex items-center gap-3 shadow-lg ${colors[type] || colors.info}`;
  toast.innerHTML = `
    <span>${icons[type] || 'ℹ️'}</span>
    <span class="flex-1">${message}</span>
    <button class="hover:opacity-75 font-bold" onclick="this.parentElement.remove()">✕</button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
