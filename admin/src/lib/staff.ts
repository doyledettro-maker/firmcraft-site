// Firmcraft staff allowlist for the internal back office.
//
// The same Clerk instance holds Firmcraft staff, contractor (tenant) org
// members and mobile field employees, so "signed in" is not the same as
// "allowed into admin.firmcraft.ai". Only Clerk user ids listed in
// ADMIN_STAFF_USER_IDS (comma-separated, e.g. "user_abc,user_def") may use the
// internal surfaces and internal APIs.
//
// Fails closed: if the variable is unset or empty, nobody is staff. Set it in
// Vercel before deploying this change, or the back office will refuse everyone.
//
// Edge-safe (no Node APIs) so middleware can import it.

export function staffUserIds(): Set<string> {
  const raw = process.env.ADMIN_STAFF_USER_IDS ?? ''
  return new Set(
    raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  )
}

export function isStaffUser(userId: string | null | undefined): boolean {
  if (!userId) return false
  return staffUserIds().has(userId)
}
