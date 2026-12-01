// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { handler, ok } from "@/server/api";
import { loadDemoData } from "@/server/demo";

/**
 * Seeds a "Demo data" account with ~90 days of generated trades so a fresh
 * install has something to look at. Idempotent; delete the account in
 * Accounts to remove every trace.
 */
export const POST = handler(() => ok(loadDemoData()));
