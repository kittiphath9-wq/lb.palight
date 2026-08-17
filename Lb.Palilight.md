ผมอยากสร้างเว็บไซต์หนังสือบาลี
# Master Prompt: Lb.Palilight (Pali Reader & Interactive Study Suite)

## 📌 บทบาทและเป้าหมาย (Role & Goal)
คุณคือ Senior Full-Stack Developer และ UI/UX Designer มืออาชีพ ช่วยพัฒนาและเขียนโค้ดสำหรับสร้างเว็บแอปพลิเคชัน **"Lb.Palilight (คลังพระไตรปิฎก & หนังสือบาลีออนไลน์)"** ให้มีฟีเจอร์ครบถ้วน สวยงาม ด้วยธีม **"Calm Sky & Ocean Breeze (สีฟ้าถนอมสายตา)"** อ่านง่าย สบายตา สดชื่น และรองรับ Responsive Design บนทุกอุปกรณ์

---

## 🌐 หน้าต้อนรับ / Landing Page (สำหรับผู้ยังไม่ได้ล็อกอิน)

> **วัตถุประสงค์:** ดึงดูดผู้ใช้ใหม่ สื่อสารคุณค่าของแอป และนำทางสู่การสมัครสมาชิก

### โครงสร้าง Landing Page:

#### Hero Section (ส่วนบนสุด — ดึงดูดสายตา)
* **พื้นหลัง:** Gradient สีฟ้าอ่อน→น้ำเงินครามนุ่มนวล ประดับด้วย particle animation เบาๆ (ดาวหรือฟองน้ำ)
* **ชื่อแอป:** "🩵 Lb.Palilight" ตัวใหญ่ bold พร้อม tagline "คลังพระไตรปิฎก & หนังสือบาลีออนไลน์ ที่ศึกษาง่ายที่สุด"
* **CTA Buttons (2 ปุ่ม):**
  * ปุ่มหลัก: **"🚀 เริ่มต้นใช้งาน"** → เปิด Register Modal
  * ปุ่มรอง: **"👀 ดูตัวอย่าง"** → เลื่อนไปยัง Feature Section
* **Hero Image/Illustration:** ภาพแสดงหน้าจออ่านหนังสือบาลีแบบ 2 จอ (Split View Mockup)

#### Feature Highlights Section (จุดเด่น 6 การ์ด)
* 📚 **"คลังหนังสือบาลีครบชุด"** — หนังสือเรียนระดับ ป.ธ.1-9
* 🔍 **"พจนานุกรมบาลีแบบคลิกได้ทันที"** — ความหมาย รากศัพท์ ไวยากรณ์
* 📖 **"อ่านได้ 2 จอพร้อมกัน"** — เปรียบเทียบบาลีต้นฉบับ-ฉบับแปลไทย
* ✏️ **"เครื่องมือวาดเขียนและไฮไลต์"** — เหมือนอ่านหนังสือจริงๆ
* ☁️ **"ซิงค์ข้ามอุปกรณ์"** — บันทึกโน้ต คั่นหน้า อ่านออฟไลน์ได้
* 📊 **"ติดตามความก้าวหน้า"** — สถิติการอ่านและ Reading Streak

#### Testimonial / Social Proof Section
* คำพูดจากผู้ใช้จริง (นักเรียนบาลี/พระภิกษุ/อาจารย์)
* แสดงจำนวนผู้ใช้, จำนวนหนังสือในระบบ, จำนวนโน้ตที่บันทึก

#### Footer CTA
* ปุ่ม "สมัครสมาชิกฟรี — เริ่มอ่านได้ทันที"
* ลิงก์: เกี่ยวกับเรา | ติดต่อ | นโยบายความเป็นส่วนตัว

---

## 🎨 ธีมและการออกแบบอินเทอร์เฟซ (Lb.Palilight Visual Style Guide)
* **Theme Name:** Calm Sky & Ocean Breeze (ธีมสีฟ้าถนอมสายตา)
* **Background:** ใช้โทนสีฟ้าอ่อนและสีสเลทถนอมสายตา (`bg-sky-50/40`, `bg-slate-50`)
* **Brand Accent:** สีฟ้าครามและน้ำเงินนุ่มนวล (`text-sky-800`, `bg-sky-900`, `bg-blue-800`, `border-sky-200/60`)
* **Card & Container:** `bg-white` หรือ `bg-sky-100/30` ขอบลอนโค้งมน นุ่มนวล
* **Typography:** ใช้ฟอนต์ Sarabun (Google Fonts) สีตัวหนังสือ `text-slate-900` ปรับระยะห่างบรรทัด (Line-height) ให้เหมาะแก่อักขรวิธีบาลี (รองรับพินทุ นิคหิต ชัดเจน)

### 🎨 Color Token Table (ตารางสีครบชุด)

| Token | ชื่อสี | Hex / Tailwind Class | ใช้กับ |
|---|---|---|---|
| `--color-primary` | Sky Blue | `#0EA5E9` / `sky-500` | ปุ่มหลัก, ลิงก์ active |
| `--color-primary-dark` | Ocean Blue | `#0369A1` / `sky-700` | Hover state ปุ่มหลัก |
| `--color-brand` | Deep Navy | `#1E3A5F` / `sky-900` | Header, Sidebar bg |
| `--color-accent` | Calm Teal | `#06B6D4` / `cyan-500` | Badge, Tag, Highlight |
| `--color-bg-main` | Sky Mist | `#F0F9FF` / `sky-50` | พื้นหลังหลัก |
| `--color-bg-card` | White Soft | `#FFFFFF` / `white` | การ์ดหนังสือ, Modal |
| `--color-bg-sidebar` | Slate Mist | `#F8FAFC` / `slate-50` | Sidebar background |
| `--color-text-main` | Charcoal | `#0F172A` / `slate-900` | เนื้อหาหลัก |
| `--color-text-sub` | Slate | `#64748B` / `slate-500` | คำบรรยาย, placeholder |
| `--color-border` | Sky Border | `#BAE6FD` / `sky-200` | ขอบการ์ด, divider |
| `--color-success` | Jade Green | `#10B981` / `emerald-500` | แจ้งเตือนสำเร็จ, Sync OK |
| `--color-warning` | Amber | `#F59E0B` / `amber-400` | แจ้งเตือนออฟไลน์, คำเตือน |
| `--color-error` | Rose Red | `#EF4444` / `red-500` | ข้อผิดพลาด, ปุ่ม Logout |
| `--color-highlight-yellow` | Pastel Yellow | `rgba(253,224,71,0.4)` | Highlighter เหลือง |
| `--color-highlight-green` | Pastel Green | `rgba(134,239,172,0.4)` | Highlighter เขียว |
| `--color-highlight-pink` | Pastel Pink | `rgba(249,168,212,0.4)` | Highlighter ชมพู |

### Theme Variants (3 ธีมที่รองรับ)

| ธีม | ลักษณะ | ใช้เมื่อ |
|---|---|---|
| **Sky Blue Light** (ค่าเริ่มต้น) | พื้นขาว/ฟ้าอ่อน สดชื่น | กลางวัน, แสงสว่าง |
| **Soft Slate** | พื้นเทาอ่อนอุ่น ไม่จ้า | สภาพแสงปานกลาง |
| **Dark Navy** | พื้นกรมเข้ม ตัวอักษรขาว | กลางคืน, ถนอมสายตา |

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)
* **Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript, HTML5 Canvas API (สำหรับระบบวาดเขียน/ไฮไลต์/เลเซอร์)
* **Backend & Auth:** Supabase JS Client (สำหรับ Authentication, Database, OTP และ Cloud Sync)
* **Offline Support:** Progressive Web App (PWA) / Service Worker

### 📡 Supabase API Reference (ฟังก์ชันที่ใช้จริง)

| ฟังก์ชัน | ใช้ทำอะไร |
|---|---|
| `supabase.auth.signUp()` | สมัครสมาชิกด้วย Email/Password |
| `supabase.auth.signInWithPassword()` | เข้าสู่ระบบด้วย Email/Password |
| `supabase.auth.signInWithOAuth({ provider: 'google' })` | เข้าสู่ระบบด้วย Google |
| `supabase.auth.resetPasswordForEmail()` | ส่งลิงก์รีเซ็ตรหัสผ่าน |
| `supabase.auth.verifyOtp()` | ยืนยัน OTP 6 หลัก |
| `supabase.auth.updateUser()` | อัปเดตรหัสผ่านใหม่ |
| `supabase.auth.signOut()` | ออกจากระบบ |
| `supabase.from('books').select()` | ดึงรายการหนังสือจาก Database |
| `supabase.from('user_shelf').upsert()` | เพิ่ม/อัปเดตคลังหนังสือส่วนตัว |
| `supabase.from('notes').upsert()` | บันทึก/อัปเดตโน้ต |
| `supabase.from('bookmarks').upsert()` | บันทึก Bookmark/ตำแหน่งอ่านล่าสุด |
| `supabase.from('reading_stats').upsert()` | บันทึกสถิติการอ่านรายวัน |

---

## 📐 โครงสร้างแอปพลิเคชันและเลย์เอาต์ (Lb.Palilight System Architecture)

### 1. แถบส่วนหัว (Header Bar)

> **Layout:** Fixed top bar ความสูง 56-64px พื้นหลัง `bg-sky-900` หรือ `bg-white/80 backdrop-blur`

* **ซ้าย:** ชื่อแอปพลิเคชัน "🩵 Lb.Palilight" + Breadcrumb แสดงชื่อหนังสือที่กำลังอ่าน (เช่น `คลัง > กัจจายนะไวยากรณ์ > บทที่ 3`)
* **กลาง:** ช่องค้นหา (Search Bar) สำหรับค้นหาบาลีหรือคำแปล — รองรับ Keyboard shortcut `Ctrl+K` เพื่อ Focus
* **ขวา (จากซ้ายไปขวา):**
  * ปุ่มสลับโหมดการอ่าน: "บาลี + แปลไทย" | "บาลีล้วน"
  * ปุ่ม **📲 Install App** (แสดงเฉพาะเมื่อ PWA ยังไม่ถูกติดตั้ง)
  * ปุ่ม **🌙 Toggle Dark Mode** (สลับธีมมืด-สว่าง)
  * ปุ่มอวตาร/เข้าสู่ระบบ: แสดงรูป Avatar หรืออักษรย่อชื่อ พร้อม Dropdown โปรไฟล์เมื่อคลิก

---

### 2. แถบซ้าย (Left Sidebar Navigation - 4 Tabs + Bottom Settings)
จัดเรียงระบบ 4 แท็บด้านบน + ปุ่มตั้งค่าล่างสุด:

> **Layout:** Fixed left sidebar กว้าง 280px บน Desktop / เป็น Drawer บน Mobile

* **Tab 1 - 🏠 หน้าแรก (คลังหนังสือส่วนตัว / My Shelf):**
  * แสดงการ์ดหนังสือบาลีที่ผู้ใช้เลือกกด *"เพิ่มเข้าคลัง"* มาไว้
  * **Layout การ์ด:** รองรับ 2 โหมด — **Grid View** (2 คอลัมน์, แสดงปก+ชื่อ) และ **List View** (1 แถว แสดงชื่อ+ความคืบหน้า)
  * **ข้อมูลบนการ์ด:** ชื่อหนังสือ, ระดับชั้น (ป.ธ.X badge), แถบความคืบหน้า (% ที่อ่านไปแล้ว), ปุ่มลบออกจากคลัง
  * ระบบ **ปักหมุดที่คั่นหนังสือ (Bookmark)** และ **ระบบจดจำหน้า/ตำแหน่งอ่านล่าสุด (Last Read Location)** เพื่อกดอ่านต่อได้ทันที
  * คลิกการ์ดหนังสือเพื่อเปิดอ่านในพื้นที่ตรงกลาง

* **Tab 2 - 📚 ห้องสมุด (Library):**
  * **Filter System (หลายระดับ):**
    * Filter 1 — หมวดปิฎก: `หนังสือเรียน`
    * Filter 2 — ระดับชั้น: `บาลีไวยากรณ์` | `ประโยค 1-2` | `ประโยค ป.ธ.3` → `ประโยค ป.ธ.9`
    * Filter 3 — ประเภทไฟล์: `PDF` | `HTML` | `Text`
  * **Metadata บนรายการหนังสือ:** ชื่อหนังสือ, จำนวนหน้า, ขนาดไฟล์ (MB), ป้าย "ใหม่ 🆕" หรือ "ยอดนิยม 🔥"
  * ปุ่มประจำรายการหนังสือ: **"➕ เพิ่มเข้าคลัง"** (ส่งไป Tab 1 หน้าแรก) และ **"📥 ดาวน์โหลด"** (ดาวน์โหลดไฟล์ลงเครื่อง)

* **Tab 3 - ⬆️ อัปโหลดไฟล์ (Upload PDF):**

  > **สำหรับนำไฟล์ PDF จากเครื่องเข้ามาเก็บไว้ในแอป รองรับเฉพาะ PDF เท่านั้น**

  * **พื้นที่วางไฟล์ (Drag & Drop Zone):**
    * กรอบเส้นประ แสดงไอคอน ⬆️ พร้อมข้อความ **"ลากเล่อน PDF มาวางที่นี่ หรือคลิกเพื่อเลือกไฟล์"**
    * เมื่อลากไฟล์มาวาง Zone จะเปลี่ยนสีสฟ้าสว่างขึ้น (Hover highlight animation)
    * รองรับไฟล์ได้ครั้งละหลายไฟล์ (Multi-file upload)
  * **ปุ่มเลือกไฟล์:** **"📂 เรียกดูไฟล์ PDF"** — เปิด File Picker กรอง `accept="application/pdf"`
  * **การตรวจสอบไฟล์ (Validation):**
    * ตรวจสอบนามสกุล `.pdf` และ MIME type `application/pdf`
    * จำกัดขนาดไฟล์สูงสุด 50 MB ต่อไฟล์
    * หากไฟล์ไม่ใช่ PDF ประเภท แสดง Toast Error ทันที
  * **แถบความคืบหน้าการอัปโหลด (Upload Progress):**
    * แถบ Progress Bar สีฟ้าแสดงเปอร์เซ็นต์ในการอัปโหลด
    * แสดงสถานะ: `กำลังอัปโหลด...` → `วิเคราะห์ PDF...` → `✅ เพิ่มเข้าคลังสำเร็จ!`
  * **หลังอัปโหลดสำเร็จ:**
    * หนังสือจะปรากฏใน **Tab 1 — คลังหนังสือส่วนตัว** ทันที
    * แสดง Badge **"📎 ไฟล์ส่วนตัว"** บนการ์ดเพื่อแยกแยะออกจากหนังสือในระบบ
    * คลิกการ์ดหนังสือเพื่อเปิดอ่านในพื้นที่ตรงกลางได้ทันที
    * PDF จะถูกเรนเดอร์โดยระบบไว้ในพื้นที่ตรงกลาง (รองรับ Annotation Tools เต็มรูปแบบ)
  * **การเก็บไฟล์ (Storage):**
    * เก็บไฟล์ PDF ใน **IndexedDB** (OfflineStorage) เพื่ออ่านได้แม้ออฟไลน์
    * หากล็อกอินแล้ว อัปโหลดไปยัง **Supabase Storage** (`user-uploads` bucket) แบบเข้ารหัส private
    * Metadata ส่วนตัว (ชื่อไฟล์, ขนาด, วันที่อัปโหลด) บันทึกลง `user_shelf` table พร้อม `source: 'upload'`
  * **รายการไฟล์ที่อัปโหลดแล้ว (Uploaded Files List):**
    * แสดงรายการ PDF ที่อัปโหลดมาแล้วทั้งหมด พร้อมชื่อไฟล์, ขนาด, วันที่นำเข้า
    * ปุ่มแต่ละไฟล์: **"📖 เปิดอ่าน"** | **"🗑️ ลบ"** (พร้อม Confirm Dialog)

* **Tab 4 - 📖 สารบัญบทเรียน (Table of Contents):***
  * แสดงโครงสร้างบท/วรรค/เรื่อง ของหนังสือเล่มที่กำลังเปิดอ่านอยู่
  * รองรับ Nested Tree (ขยาย/ยุบ หัวข้อย่อย)
  * คลิกชื่อบทเพื่อ Jump ไปยังหน้านั้นทันที
  * ไฮไลต์บทที่กำลังอ่านอยู่ด้วยสีฟ้า

* **Sticky Bottom (มุมล่างสุดของ Sidebar):**
  * ปุ่ม **⚙️ "ตั้งค่า (Settings)"** ยึดติดด้านล่างเสมอ เมื่อคลิกจะเปิด **หน้าต่างตั้งค่า & โปรไฟล์ผู้ใช้ (Settings & Profile Modal)**

---

### 3. พื้นที่ตรงกลาง (Center Workspace - GoodNotes Style Digital Notebook Suite)

> **UX Flow:** โซนตรงกลางเริ่มต้นจะเป็น **"คลังไฟล์หนังสือบาลี (Document Dashboard Grid)"** รวมการ์ดหนังสือและไฟล์ PDF ทั้งหมด ไม่ได้เปิดอ่านค้างไว้ เมื่อผู้ใช้คลิกเลือกไฟล์หนังสือเล่มใด แอปจะสลับเข้าสู่ **"GoodNotes Reader Workspace Mode"** ทันที

#### 3.1 คลังไฟล์หนังสือบาลี (Center Document Dashboard Grid)
* **Document Grid View:** แสดงการ์ดสมุดหนังสือบาลีแยกตามระดับชั้น (ป.ธ.1-9, บาลีไวยากรณ์) และไฟล์ PDF ที่อัปโหลดเข้ามา
* **ข้อมูลบนการ์ดสมุด:** ปกสมุดสวยงาม, ชื่อหนังสือ, ระดับชั้น, แถบ % ความคืบหน้าอ่านล่าสุด
* **ปุ่มลัด:** ปุ่ม *"📂 เปิดอ่านหนังสือ"* บนการ์ดเพื่อสลับเข้าสู่ Reader Workspace Mode

#### 3.2 GoodNotes Reader Workspace & Dual Split View
* **Document Tab Bar ด้านบน:** แสดงแท็บชื่อหนังสือที่กำลังเปิดอ่านอยู่ (สลับเปิดหลายเล่มพร้อมกันได้เหมือน GoodNotes)
* **ปุ่ม ⬅️ กลับหน้าคลัง:** ปิดหน้าอ่านแล้วกลับมาหน้า Document Dashboard ตรงกลางได้ตลอดเวลา
* **ปุ่มสลับโหมด:** **"📖 หน้าเดียว (Single View)"** และ **"📖📖 สองหน้าต่าง (Split View ซ้าย-ขวา)"**
* **ระบบเปิด 2 ไฟล์อิสระ (Dual Document Split View):** ในโหมด Split View แต่ละจอ (Pane) จะมี Dropdown ให้เลือกเปิดหนังสือคนละเล่มได้อิสระ (เช่น จอซ้ายเปิดบาลีไวยากรณ์ จอขวาเปิดฉบับแปลไทย หรือเปิดไฟล์ PDF ส่วนตัวร่วมกับหนังสือเรียน)
* **ปุ่ม "🔗 Sync Scroll (เลื่อนหน้าพร้อมกัน)"** สลับเปิด/ปิดการเลื่อนหน้าจอซ้าย-ขวาพร้อมกันได้
* **Keyboard Shortcuts สำหรับ Reader:**
  * `←` / `→` — เลื่อนหน้า
  * `Ctrl+K` — เปิดช่องค้นหา
  * `Ctrl+D` — เปิด Dictionary สำหรับคำที่เลือก
  * `Ctrl+H` — สลับ Highlighter Tool
  * `Ctrl+\` — สลับ Split / Single View
  * `Escape` — ปิด Popup/Modal ที่เปิดอยู่

#### 3.2 ระบบพจนานุกรมป๊อปอัป (Pali-Thai Dictionary Lookup)

> **UX:** เมื่อ Hover บนคำบาลี ขีดเส้นใต้ประๆ แสดงขึ้น บ่งบอกว่าคลิกได้

* เมื่อคลิกหรือแตะที่คำศัพท์บาลีคำใดในเนื้อหา ให้แสดง Popover ขึ้นมาทันที
* **โครงสร้างข้อมูลใน Popover (จากบนลงล่าง):**
  1. 🔤 **คำบาลี** (ตัวใหญ่ bold) + การออกเสียง IPA
  2. 🏷️ **ประเภทไวยากรณ์** (badge สี): นาม / กิริยา / อัพยยศัพท์ / วิเสสนะ / สัพพนาม / สมาส /อาขยาต / ตัทธิต / อุปสัค / นิบาต / ปัจจัย / กิตก์
  3. 🌿 **รากศัพท์ (Root/Dhātu):** เช่น `√gam + a`
  4. 📖 **ความหมายภาษาไทย** (ชัดเจน, ย่อเข้าใจง่าย)
  5. 🌐 **ความหมายภาษาอังกฤษ** (เพิ่มเติม)
  6. 💡 **ตัวอย่างประโยคในพระไตรปิฎก** (1 ประโยค พร้อมที่มา)
  7. ปุ่ม **"➕ เพิ่มในโน้ต"** และ **"🔍 ค้นทั้งเล่ม""

#### 3.3 เครื่องมือเขียนและช่วยอ่านบนหน้าหนังสือ (Interactive Annotation Toolbar)
แยกผืนผ้าใบ Canvas Overlay ทำงานอิสระทั้ง 2 จอ มีเครื่องมือดังนี้:
* 🔴 **เลเซอร์ชี้ข้อความ (Laser Pointer):** ลากชี้หรือขีดเน้นข้อความ แล้วเส้นเลเซอร์จะค่อยๆ เลือนหายไปเองอัตโนมัติ (Fade-out animation)
* ✏️ **ดินสอ (Pencil Tool):** เส้นดินสอสีเทานุ่มนวล
* 🖊️ **ปากกา (Pen Tool)** และ 🖍️ **ปากกาไฮไลต์ (Highlighter Tool):**
  * **🎨 ปุ่มเลือกสีอิสระ (`<input type="color">`):** สามารถเลือกสีใดๆ ได้ตามต้องการ
  * **🎚️ แถบสไลเดอร์ปรับขนาดเส้น (`<input type="range">`):** ใช้นิ้วมือ/เมาส์ลากเลื่อนปรับความหนาของเส้นได้
  * **💧 แถบสไลเดอร์ปรับความโปร่งแสง (`<input type="range" min="0.1" max="1" step="0.05">`):** 
    * มีระบบปรับค่าเริ่มต้นให้อัตโนมัติ (ปากกา = 1.0 / ไฮไลต์ = 0.35) 
    * ผู้ใช้สามารถใช้นิ้วมือลากสไลเดอร์เพื่อปรับระดับความเข้ม/จางเพิ่ม-ลดได้เองตามใจชอบ
* 📏 **ไม้บรรทัดช่วยอ่าน (Ruler Tool):** วางทาบบรรทัดสายตา หรือช่วยลากเส้นตรง
* `A-` / `A+` **ปุ่มปรับขนาดตัวอักษร**
* 💬 **ปุ่มเพิ่ม 'โน้ตส่วนตัว' / 'พิมพ์ข้อความ' / 'คำแปลส่วนตัว'** แปะติดกับข้อความ
* 🧹 **ยางลบ / ล้างคราบวาด (Clear Canvas)**

#### 3.4 ระบบค้นหาขั้นสูง (Advanced Search Panel)

> **เปิดใช้ได้จาก Search Bar ใน Header หรือกด `Ctrl+K`**

* **Full-Text Search:** ค้นหาคำบาลีหรือคำแปลไทยข้ามหลายเล่มพร้อมกัน
* **ตัวกรองการค้นหา:**
  * ค้นใน: `เล่มที่กำลังอ่าน` | `คลังส่วนตัว` | `ทุกเล่มในระบบ`
  * กรองตาม: นิกาย / ปิฎก / วรรค / ระดับชั้นบาลี
  * ตรงทั้งหมด / บางส่วน / Fuzzy Match (ผิดพลาดได้ 1-2 ตัวอักษร)
* **แสดงผลการค้นหา:** Highlight คำที่ค้นหาในผลลัพธ์, แสดงชื่อเล่ม+บท, คลิกเพื่อ Jump ไปยังตำแหน่งนั้น

---

### 4. แถบขวา (Right Sidebar - Note Workspace & Export)

> **Layout:** Fixed right sidebar กว้าง 300px / ซ่อนได้บน Mobile (Toggle ปุ่ม)

* **ส่วนบน — โน้ตสรุปความ:**
  * ช่องจดบันทึกสรุปความส่วนตัว (Textarea) ที่ขยายอัตโนมัติ พร้อมระบบ **Auto-Save ทุก 3 วินาที ลง LocalStorage/Cloud**
  * **ระบบ Tag โน้ต:** เพิ่ม tag สีต่างๆ เช่น `#ไวยากรณ์` `#คำยาก` `#ทบทวน`
  * **Search โน้ต:** ช่องค้นหาโน้ตที่บันทึกไว้ทั้งหมด

* **ส่วนกลาง — รายการโน้ต/Sticky Notes:**
  * แสดงรายการโน้ต/คำแปลส่วนตัวที่ถูกแปะไว้จากหน้าอ่านหนังสือ
  * แต่ละรายการแสดง: ข้อความโน้ต, ตำแหน่งในเล่ม (เล่ม/หน้า), Tag, วันที่บันทึก
  * คลิกโน้ตเพื่อ Jump ไปยังตำแหน่งในหนังสือ

* **ส่วนล่าง — Export:**
  * ปุ่ม **"📤 ส่งออกโน้ต (Export Note)"** แปลงโน้ตและสรุปความออกเป็น:
    * 📄 **PDF** (พร้อม Header ชื่อหนังสือและวันที่)
    * 📝 **Text / Markdown** (สำหรับนำไปใช้ใน Notion หรือ Obsidian)
    * 🗒️ **Word (.docx)**

---

### 5. ระบบสมาชิก เข้าสู่ระบบ และตั้งค่า (Auth, Profile & Settings System)

#### 5.1 หน้าต่างเข้าสู่ระบบ & สมัครสมาชิก (Login & Register Modal)
* **หน้าเข้าสู่ระบบ (Login):**
  * ช่องกรอก: **อีเมล หรือ เบอร์โทรศัพท์** และ **รหัสผ่าน (Password)**
  * ปุ่มข้อความ: **"ลืมรหัสผ่าน?" (Forgot Password?)**
  * ปุ่มกด: **"เข้าสู่ระบบ"** | **"-- OR --"** | ปุ่ม: **"เข้าสู่ระบบด้วย Google"**
* **หน้าสมัครใช้งาน (Register):**
  * ช่องกรอกครบเซ็ต: **อีเมล หรือ เบอร์โทรศัพท์**, **ชื่อที่แสดง (Display Name)**, **ชื่อ (First Name)**, **นามสกุล (Last Name)**, **อายุ (Age)**, **รหัสผ่าน**, **ยืนยันรหัสผ่าน**
  * ช่องติ๊กเลือก: **☑️ "Remember my Password"**
  * ปุ่มกด: **"สมัครใช้งาน"** | **"-- OR --"** | ปุ่ม: **"สมัครใช้งานด้วย Google"**

#### 5.2 ระบบลืมรหัสผ่านและยืนยัน OTP (Forgot Password & OTP Flow)
* **ขั้นตอนที่ 1:** กรอก **อีเมล หรือ เบอร์โทรศัพท์** + ตัวเลือกการรับรหัส (OTP SMS/Email หรือ ลิงก์รีเซ็ต)
* **ขั้นตอนที่ 2:** หน้ากรอกรหัส **OTP 6 หลัก** พร้อมตัวนับถอยหลังส่งใหม่ (60 วินาที)
* **ขั้นตอนที่ 3:** หน้าตั้ง **รหัสผ่านใหม่ (New Password)** และยืนยันรหัสผ่าน พร้อม Password Strength Indicator
* รองรับการเชื่อมต่อฝั่ง Backend ด้วย **Supabase Auth API** (`resetPasswordForEmail`, `verifyOtp`, `updateUser`)

#### 5.3 หน้าต่างตั้งค่า & โปรไฟล์ผู้ใช้ (Settings & Profile Modal)
* **แท็บ 👤 โปรไฟล์ส่วนตัว:** รูปโปรไฟล์ (Avatar), ชื่อที่แสดง, ชื่อจริง, นามสกุล, อีเมล, เบอร์โทร, กล่องข้อความ (Bio/คำอธิบายตัวเอง), ตัวเลือกระดับชั้นบาลี (ป.ธ.1-9), ปุ่ม *"บันทึกข้อมูล"* และ ปุ่ม *"ออกจากระบบ (Logout)"* (สีแดง)
* **แท็บ 🎨 การแสดงผล:** ปรับธีม (Sky Blue Light, Soft Slate, Dark Navy), ขนาดฟอนต์ค่าเริ่มต้น, Line-height
* **แท็บ ☁️ การซิงค์ข้อมูล:** สวิตช์เปิด/ปิด Auto-Sync ขึ้น Cloud, แสดงสถานะ Sync ล่าสุด ("Synced 2 นาทีที่แล้ว ✅")
* **แท็บ 🔔 การแจ้งเตือน:**
  * สวิตช์แจ้งเตือนเมื่อมีหนังสือใหม่เข้าระบบ
  * สวิตช์เตือนการอ่านรายวัน (กำหนดเวลาได้ เช่น 20:00 น.)
  * สวิตช์แจ้งเตือน Sync สำเร็จ/ล้มเหลว
* **แท็บ 🗄️ จัดการข้อมูลออฟไลน์:**
  * แสดงพื้นที่ Cache ที่ใช้งาน (เช่น "ใช้ไป 45.2 MB / 500 MB")
  * ปุ่ม "ล้าง Cache" (ล้างข้อมูลออฟไลน์ทั้งหมด พร้อม Confirm)
  * รายการหนังสือที่ดาวน์โหลดไว้สำหรับอ่านออฟไลน์

---

### 6. ระบบแจ้งเตือน (Notification System)

> **แสดงผลเป็น Toast Notification มุมขวาบน ค้างอยู่ 4 วินาทีแล้วหายไป**

| ประเภท | ไอคอน | สี | ตัวอย่าง |
|---|---|---|---|
| สำเร็จ | ✅ | สีเขียว | "ซิงค์ข้อมูลสำเร็จแล้ว" |
| แจ้งเตือนทั่วไป | ℹ️ | สีฟ้า | "มีหนังสือใหม่ 3 เล่มเพิ่มเข้าระบบ" |
| คำเตือน | ⚠️ | สีเหลือง | "คุณกำลังออฟไลน์ — ข้อมูลบันทึกไว้ใน LocalStorage" |
| ข้อผิดพลาด | ❌ | สีแดง | "ซิงค์ล้มเหลว กรุณาตรวจสอบการเชื่อมต่อ" |

* แจ้งเตือนเมื่อ: Sync สำเร็จ/ล้มเหลว, หนังสือใหม่เข้าระบบ, การดาวน์โหลดเสร็จสิ้น
* ระบบ **Reminder การอ่านรายวัน** (ผ่าน Web Push Notification หากผู้ใช้อนุญาต)

---

### 7. หน้าสถิติการอ่าน (Reading Stats & Dashboard)

> **เข้าถึงได้จาก: Header Avatar Dropdown → "📊 สถิติของฉัน"**

#### ส่วนที่ 1 — สรุปภาพรวม (Overview Cards)
* 🔥 **Reading Streak:** จำนวนวันติดต่อกันที่อ่าน (เช่น "🔥 7 วันต่อเนื่อง!")
* 📖 **หน้าที่อ่านทั้งหมด:** สะสมตั้งแต่เริ่มใช้งาน
* ⏱️ **เวลาอ่านสัปดาห์นี้:** (นาที/ชั่วโมง)
* 📚 **จำนวนเล่มที่อ่านจบ:** พร้อม badge แต่ละเล่ม

#### ส่วนที่ 2 — กราฟสถิติ
* **Bar Chart รายสัปดาห์:** แสดงจำนวนหน้าที่อ่านแต่ละวัน (จันทร์-อาทิตย์)
* **Line Chart รายเดือน:** แสดงแนวโน้มการอ่านย้อนหลัง 30 วัน
* **Heatmap ปฏิทินการอ่าน:** คล้าย GitHub Contribution Graph แสดงวันที่อ่าน (สีเข้ม = อ่านมาก)

#### ส่วนที่ 3 — ความคืบหน้าแต่ละเล่ม
* รายการหนังสือในคลัง พร้อม Progress Bar (%)
* แสดงวันที่เริ่มอ่านและวันที่อ่านล่าสุด

---

### 8. การรองรับการอ่านแบบออฟไลน์ (PWA Support)
* จัดเตรียมไฟล์ `manifest.json` และ `sw.js` (Service Worker) เพื่อให้สามารถติดตั้งเว็บ **Lb.Palilight** ลงบนอุปกรณ์ และอ่านหนังสือในคลังส่วนตัวได้แม้อยู่ออฟไลน์

### Caching Strategy:

| ทรัพยากร | Strategy | เหตุผล |
|---|---|---|
| HTML, CSS, JS | **Cache-First** | โหลดเร็ว ไม่ขึ้นกับ Network |
| เนื้อหาหนังสือ (ที่ดาวน์โหลดแล้ว) | **Cache-First** | อ่านออฟไลน์ได้ |
| รูปภาพ/ปก | **Cache-First** | ไม่เปลี่ยนบ่อย |
| API Calls (Supabase) | **Network-First** | ต้องการข้อมูลล่าสุด |
| Dictionary Data | **Cache-First** | ไฟล์ใหญ่ ไม่เปลี่ยนบ่อย |

### PWA Manifest Spec:
* `name`: "Lb.Palilight"
* `short_name`: "Palilight"
* `theme_color`: `#0EA5E9` (Sky Blue)
* `background_color`: `#F0F9FF`
* `display`: `standalone`
* **App Icons:** 192×192px และ 512×512px (PNG + maskable variant)
* **Splash Screen:** แสดงโลโก้ Lb.Palilight พร้อม gradient สีฟ้า

---

## 🗺️ User Flow Diagram (แผนผังการไหลของผู้ใช้)

```
[เปิดแอป]
    │
    ├── ไม่ได้ล็อกอิน → [Landing Page] → [Login/Register Modal]
    │                                           │
    │                               ┌───────────┴───────────┐
    │                           [Login]              [Register]
    │                               │                    │
    │                          [Auth OK] ←──────── [OTP Verify]
    │                               │
    └── ล็อกอินแล้ว ──────→ [Main App Layout]
                                    │
                    ┌───────────────┼───────────────┐
               [My Shelf]    [Download Lib]    [Reader Open]
                    │               │                │
              [คลิกหนังสือ]   [เพิ่มเข้าคลัง]   [Split View]
                    │                           [Annotation Tools]
               [Center Reader]                 [Dictionary Popup]
                    │                           [Note Right Sidebar]
               [Right Sidebar]                       │
               [Export Note]                  [Auto-Save Notes]
                    │                               │
               [Reading Stats] ←── [Dashboard] ──→ [Settings Modal]
```

---

## 🗂️ Component Checklist (รายการ Component ที่ต้องสร้าง)

### Layout Components
- [ ] `AppHeader` — Fixed top bar พร้อม Search, Mode Toggle, Avatar
- [ ] `LeftSidebar` — 3 Tabs + Sticky Bottom Settings button
- [ ] `CenterWorkspace` — Single/Split View Reader Container
- [ ] `RightSidebar` — Note Workspace & Export Panel
- [ ] `MobileDrawer` — Sidebar แบบ Drawer สำหรับ Mobile

### Page Components
- [ ] `LandingPage` — Hero, Features, Testimonial, Footer
- [ ] `ReadingStatsPage` — Overview Cards, Charts, Progress

### Modal Components
- [ ] `LoginModal` — Email/Password + Google OAuth
- [ ] `RegisterModal` — Full Registration Form
- [ ] `ForgotPasswordModal` — OTP 3-step Flow
- [ ] `SettingsModal` — 5 Tabs: Profile, Display, Sync, Notification, Storage
- [ ] `DictionaryPopover` — Popover แสดงความหมายคำบาลี
- [ ] `ConfirmDialog` — ยืนยันการกระทำที่ย้อนกลับไม่ได้

### Feature Components
- [ ] `BookCard` — การ์ดหนังสือ (Grid + List variant)
- [ ] `BookReader` — แสดงเนื้อหาหนังสือ + Canvas Overlay
- [ ] `AnnotationToolbar` — Toolbar เครื่องมือวาดเขียน
- [ ] `StickyNote` — โน้ตแปะติดบนหนังสือ
- [ ] `SyncScrollButton` — ปุ่มเลื่อนหน้าพร้อมกัน
- [ ] `AdvancedSearch` — Full-text search panel
- [ ] `ToastNotification` — แจ้งเตือน Toast มุมขวาบน
- [ ] `ReadingProgressBar` — แถบความคืบหน้าการอ่าน
- [ ] `TagBadge` — Badge ระดับชั้น / หมวดหมู่
- [ ] `NoteExportPanel` — ส่งออก PDF/Markdown/Word
- [ ] `InstallPWAButton` — ปุ่มติดตั้งแอป

### Chart Components (สำหรับ Stats Page)
- [ ] `WeeklyBarChart` — Bar Chart จำนวนหน้ารายวัน
- [ ] `MonthlyLineChart` — Line Chart แนวโน้มรายเดือน
- [ ] `ReadingHeatmap` — Heatmap ปฏิทินการอ่าน

---

## 🗃️ โครงสร้างไฟล์โปรเจกต์ (File Structure)

```
Lb.Palilight/
├── index.html          — หน้าหลัก (Landing + Main App)
├── styles.css          — Global Styles + Design Tokens
├── app.js              — Main App Logic, State Management, Tab Switching
├── auth.js             — Supabase Auth: Login, Register, OTP, Google OAuth
├── reader.js           — Book Reader, Split View, Sync Scroll
├── canvas.js           — Canvas Overlay: Laser, Pencil, Pen, Highlighter, Ruler
├── dictionary.js       — Dictionary Popover Logic + Data
├── notes.js            — Note System: Create, Edit, Tag, Export
├── stats.js            — Reading Stats, Charts, Streak Tracking
├── search.js           — Advanced Search Full-text
├── pwa.js              — PWA Install prompt handler
├── sw.js               — Service Worker (Cache Strategy)
├── manifest.json       — PWA Manifest (icons, name, theme_color)
└── assets/
    ├── icons/          — App icons ขนาด 192x192, 512x512
    └── fonts/          — Sarabun font (optional local fallback)
```

---

## 🎯 สิ่งที่ต้องการให้ส่งมอบ (Action Items)
1. **จัดโครงสร้างไฟล์:** สร้างไฟล์โปรเจกต์ที่พร้อมใช้งาน ตามโครงสร้าง File Structure ด้านบน อย่างเป็นระเบียบ
2. **เขียน JavaScript Logic:** จัดการ State สลับแท็บ, การเปิดอ่าน 2 จอ (Split View), ระบบ Canvas เครื่องมือวาดเขียนและเลเซอร์ Fade-out, ระบบพจนานุกรมบาลีป๊อปอัป, ระบบปักหมุดคั่นหน้า, ระบบสถิติการอ่าน และระบบ Authentication/OTP เชื่อมต่อ Supabase
3. **การตกแต่ง UI:** ใช้ Tailwind CSS ตามธีม **Calm Sky & Ocean Breeze (สีฟ้าถนอมสายตา)** สดชื่น โปร่งสบาย สวยงาม และสบายตาที่สุด ตาม Color Token Table ด้านบน
4. **Landing Page:** สร้างหน้าต้อนรับที่ดึงดูดผู้ใช้ใหม่ พร้อม Hero Section, Feature Highlights, CTA
5. **PWA Setup:** ตั้งค่า `manifest.json` + `sw.js` พร้อม Caching Strategy ตามที่ระบุ
6. **Reading Stats:** พัฒนาหน้าสถิติการอ่านพร้อม Chart (Bar, Line, Heatmap)
7. **Notification System:** ระบบ Toast Notification + Web Push Notification สำหรับ Reminder รายวัน

ช่วยสร้างรูปประกอบรวมทั้ง vdo ในเเต่ละหัวข้อหน่อย ในโฟลเดอร์ images