// src/stats.js
// Lb.Palilight - Reading Stats & Dashboard Manager

export class ReadingStatsEngine {
  constructor() {
    this.statsData = this.loadStats();
  }

  loadStats() {
    const defaultStats = {
      streakDays: 7,
      totalPagesRead: 142,
      timeSpentMinutes: 320,
      completedBooks: 3,
      weeklyData: [12, 18, 25, 10, 30, 22, 15], // จันทร์-อาทิตย์
      heatmapDays: Array.from({ length: 48 }, (_, i) => Math.floor(Math.random() * 5))
    };

    try {
      const saved = localStorage.getItem('lb_palilight_reading_stats');
      return saved ? { ...defaultStats, ...JSON.parse(saved) } : defaultStats;
    } catch (e) {
      return defaultStats;
    }
  }

  saveStats() {
    localStorage.setItem('lb_palilight_reading_stats', JSON.stringify(this.statsData));
  }

  recordReadProgress(pagesCount = 1, minutesCount = 5) {
    this.statsData.totalPagesRead += pagesCount;
    this.statsData.timeSpentMinutes += minutesCount;

    // อัปเดตกราฟสัปดาห์นี้ (วันนี้)
    const dayIndex = (new Date().getDay() + 6) % 7; // 0 = จันทร์
    this.statsData.weeklyData[dayIndex] += pagesCount;

    this.saveStats();
  }

  renderStatsDashboard(containerElement) {
    if (!containerElement) return;

    const { streakDays, totalPagesRead, timeSpentMinutes, completedBooks, weeklyData, heatmapDays } = this.statsData;
    const hoursSpent = (timeSpentMinutes / 60).toFixed(1);

    containerElement.innerHTML = `
      <div class="space-y-6">
        <!-- Overview Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="p-4 bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-2xl shadow-md">
            <div class="text-xs font-medium text-amber-100 mb-1">🔥 Reading Streak</div>
            <div class="text-2xl font-extrabold">${streakDays} วันต่อเนื่อง</div>
            <div class="text-[10px] text-amber-200 mt-1">อ่านสม่ำเสมอทุกวัน!</div>
          </div>
          <div class="p-4 bg-gradient-to-br from-sky-500 to-sky-600 text-white rounded-2xl shadow-md">
            <div class="text-xs font-medium text-sky-100 mb-1">📖 หน้าที่อ่านสะสม</div>
            <div class="text-2xl font-extrabold">${totalPagesRead} หน้า</div>
            <div class="text-[10px] text-sky-200 mt-1">จากหนังสือทุกเล่ม</div>
          </div>
          <div class="p-4 bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-2xl shadow-md">
            <div class="text-xs font-medium text-teal-100 mb-1">⏱️ เวลาอ่านรวม</div>
            <div class="text-2xl font-extrabold">${hoursSpent} ชม.</div>
            <div class="text-[10px] text-teal-200 mt-1">ในสัปดาห์นี้</div>
          </div>
          <div class="p-4 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-2xl shadow-md">
            <div class="text-xs font-medium text-indigo-100 mb-1">📚 เล่มที่อ่านจบ</div>
            <div class="text-2xl font-extrabold">${completedBooks} เล่ม</div>
            <div class="text-[10px] text-indigo-200 mt-1">คลังหนังสือส่วนตัว</div>
          </div>
        </div>

        <!-- Weekly Bar Chart -->
        <div class="bg-white p-5 rounded-2xl border border-sky-100 shadow-sm">
          <h4 class="text-sm font-bold text-slate-800 mb-4 flex items-center justify-between">
            <span>📊 สถิติการอ่านรายสัปดาห์ (จำนวนหน้า)</span>
            <span class="text-xs text-sky-600 font-normal">สัปดาห์นี้</span>
          </h4>
          <div class="flex items-end justify-between h-40 pt-6 px-4 border-b border-slate-100">
            ${['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'].map((day, idx) => {
              const pages = weeklyData[idx] || 0;
              const heightPercent = Math.min(100, (pages / 35) * 100);
              return `
                <div class="flex flex-col items-center gap-2 flex-1">
                  <span class="text-[10px] text-slate-500 font-semibold">${pages}</span>
                  <div class="w-7 bg-sky-100 rounded-t-lg relative overflow-hidden flex items-end">
                    <div class="w-full bg-sky-500 rounded-t-lg transition-all duration-500" style="height: ${heightPercent}%;"></div>
                  </div>
                  <span class="text-xs text-slate-600 font-medium">${day}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Reading Heatmap Calendar -->
        <div class="bg-white p-5 rounded-2xl border border-sky-100 shadow-sm">
          <h4 class="text-sm font-bold text-slate-800 mb-3">🗓️ ปฏิทินการอ่านสะสม (Reading Heatmap)</h4>
          <div class="heatmap-grid p-2 bg-slate-50 rounded-xl border border-slate-100">
            ${heatmapDays.map(level => `
              <div class="heatmap-cell level-${level}" title="อ่านสะสมในวันนี้"></div>
            `).join('')}
          </div>
          <div class="flex items-center justify-between text-[11px] text-slate-400 mt-3 px-1">
            <span>อ่านน้อย</span>
            <div class="flex items-center gap-1">
              <span class="heatmap-cell level-0 inline-block"></span>
              <span class="heatmap-cell level-1 inline-block"></span>
              <span class="heatmap-cell level-2 inline-block"></span>
              <span class="heatmap-cell level-3 inline-block"></span>
              <span class="heatmap-cell level-4 inline-block"></span>
            </div>
            <span>อ่านมาก</span>
          </div>
        </div>
      </div>
    `;
  }
}
