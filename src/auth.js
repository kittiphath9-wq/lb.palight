// src/auth.js
// Lb.Palilight - Authentication & Profile Management

import { getSupabase } from './supabaseClient.js';

/**
 * สมัครสมาชิกใหม่ด้วย Email และ Password
 * @param {string} email - อีเมลผู้ใช้
 * @param {string} password - รหัสผ่าน
 * @param {Object} userData - ข้อมูลโปรไฟล์เพิ่มเติม (displayName, firstName, lastName, age, level)
 */
export async function signUp(email, password, userData = {}) {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase client is not initialized.");

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: userData.displayName || '',
        first_name: userData.firstName || '',
        last_name: userData.lastName || '',
        age: userData.age || null,
        pali_level: userData.level || 'ป.ธ.1-2',
        bio: userData.bio || '',
      }
    }
  });

  if (error) throw error;
  return data;
}

/**
 * เข้าสู่ระบบด้วย Email และ Password
 * @param {string} email 
 * @param {string} password 
 */
export async function signIn(email, password) {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase client is not initialized.");

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) throw error;
  return data;
}

/**
 * เข้าสู่ระบบด้วย Google OAuth
 */
export async function signInWithGoogle() {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase client is not initialized.");

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin
    }
  });

  if (error) throw error;
  return data;
}

/**
 * ลืมรหัสผ่าน - ส่งลิงก์/รหัส OTP ไปยังอีเมล
 * @param {string} email 
 */
export async function resetPasswordForEmail(email) {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase client is not initialized.");

  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`
  });

  if (error) throw error;
  return data;
}

/**
 * ยืนยันรหัส OTP 6 หลัก
 * @param {string} email - อีเมลผู้รับ OTP
 * @param {string} token - รหัส OTP 6 หลัก
 * @param {string} type - ประเภทการยืนยัน ('recovery' | 'signup' | 'email')
 */
export async function verifyOtp(email, token, type = 'recovery') {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase client is not initialized.");

  const { data, error } = await supabase.auth.verifyOtp({
    email,
    token,
    type
  });

  if (error) throw error;
  return data;
}

/**
 * ตั้งรหัสผ่านใหม่หลังยืนยัน OTP หรือ Reset Password
 * @param {string} newPassword 
 */
export async function updateUserPassword(newPassword) {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase client is not initialized.");

  const { data, error } = await supabase.auth.updateUser({
    password: newPassword
  });

  if (error) throw error;
  return data;
}

/**
 * อัปเดตข้อมูลโปรไฟล์ผู้ใช้
 * @param {Object} profileData - ข้อมูลโปรไฟล์ที่จะอัปเดต
 */
export async function updateProfile(profileData) {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase client is not initialized.");

  const { data, error } = await supabase.auth.updateUser({
    data: {
      display_name: profileData.displayName,
      first_name: profileData.firstName,
      last_name: profileData.lastName,
      phone: profileData.phone,
      bio: profileData.bio,
      pali_level: profileData.paliLevel,
      avatar_url: profileData.avatarUrl
    }
  });

  if (error) throw error;
  return data;
}

/**
 * ดึงข้อมูลผู้ใช้ปัจจุบันที่กำลังล็อกอินอยู่
 */
export async function getCurrentUser() {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

/**
 * ดึง Session ปัจจุบัน
 */
export async function getSession() {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

/**
 * ออกจากระบบ (Logout)
 */
export async function signOut() {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase client is not initialized.");

  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  return true;
}

/**
 * ติดตามการเปลี่ยนแปลงสถานะการเข้าสู่ระบบ (Auth State Listener)
 * @param {Function} callback - ฟังก์ชันรับ event ('SIGNED_IN', 'SIGNED_OUT', ฯลฯ) และ session
 */
export function onAuthStateChange(callback) {
  const supabase = getSupabase();
  if (!supabase) return { unsubscribe: () => {} };

  const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });

  return subscription;
}
