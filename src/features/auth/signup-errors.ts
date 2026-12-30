const signupErrors = {
  credentials: "กรุณากรอกอีเมลและรหัสผ่านให้ครบ",
  short_password: "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร",
  mismatch: "กรุณากรอกรหัสผ่านทั้งสองช่องให้ตรงกัน",
  configuration: "ระบบสมัครสมาชิกยังไม่ได้ตั้งค่า",
  settings: "ตรวจการตั้งค่าสมัครสมาชิกไม่ได้ กรุณาลองใหม่",
  confirm_email: "Supabase ยังเปิด Confirm email อยู่ กรุณาติดต่อผู้ดูแลระบบ",
  weak_password: "กรุณาตั้งรหัสผ่านที่ยาวขึ้นและคาดเดายาก",
  disabled: "ขณะนี้ยังไม่เปิดรับสมัครสมาชิก",
  rate_limit: "กรุณารอสักครู่แล้วลองสมัครอีกครั้ง",
  failed: "สมัครสมาชิกไม่สำเร็จ กรุณาตรวจสอบอีเมลแล้วลองใหม่",
  session: "ยังเข้าสู่ระบบไม่ได้ กรุณาลองเข้าสู่ระบบอีกครั้ง",
};

export type SignupError = keyof typeof signupErrors;

export function getSignupErrorMessage(code: string | string[] | undefined) {
  return typeof code === "string" && Object.hasOwn(signupErrors, code)
    ? signupErrors[code as SignupError]
    : null;
}
