import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "balika_admin_session";

const ONE_WEEK_SECONDS = 60 * 60 * 24 * 7;

function getAdminPassword() {
  if (process.env.ADMIN_PASSWORD) {
    return process.env.ADMIN_PASSWORD;
  }

  if (process.env.NODE_ENV !== "production") {
    return "admin123";
  }

  return "";
}

function getSessionSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    "balika-local-session-secret"
  );
}

function sign(value) {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(value)
    .digest("hex");
}

export function createAdminSessionToken() {
  const expiresAt = Date.now() + ONE_WEEK_SECONDS * 1000;
  const payload = String(expiresAt);
  return `${payload}.${sign(payload)}`;
}

export function verifyAdminSessionToken(token) {
  if (!token || !token.includes(".")) {
    return false;
  }

  const [expiresAt, signature] = token.split(".");
  const expected = sign(expiresAt);

  if (signature !== expected) {
    return false;
  }

  return Number(expiresAt) > Date.now();
}

export async function isAdminLoggedIn() {
  const cookieStore = await cookies();
  return verifyAdminSessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

export function validateAdminPassword(password) {
  const configuredPassword = getAdminPassword();
  return Boolean(configuredPassword) && password === configuredPassword;
}

export function setAdminCookie(response) {
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: createAdminSessionToken(),
    httpOnly: true,
    sameSite: "lax",
    secure:
      process.env.NODE_ENV === "production" &&
      process.env.ADMIN_COOKIE_SECURE !== "false",
    path: "/",
    maxAge: ONE_WEEK_SECONDS,
  });
}

export function clearAdminCookie(response) {
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure:
      process.env.NODE_ENV === "production" &&
      process.env.ADMIN_COOKIE_SECURE !== "false",
    path: "/",
    maxAge: 0,
  });
}

export async function requireAdmin() {
  if (await isAdminLoggedIn()) {
    return null;
  }

  return NextResponse.json({ message: "Admin login required" }, { status: 401 });
}
