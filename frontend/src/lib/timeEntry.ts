// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
import { z } from "zod";
import { ApiError, apiFetch } from "./api";
export const HOURS_MESSAGE = stryMutAct_9fa48("1120") ? "" : (stryCov_9fa48("1120"), "Hours must be more than 0 and at most 24.");
export const FUTURE_MESSAGE = stryMutAct_9fa48("1121") ? "" : (stryCov_9fa48("1121"), "Date can’t be in the future. Pick today or an earlier date.");

/** Today's date in the browser's time zone, as the ISO date the date input uses. */
export function today(now: Date = new Date()): string {
  if (stryMutAct_9fa48("1122")) {
    {}
  } else {
    stryCov_9fa48("1122");
    const month = String(stryMutAct_9fa48("1123") ? now.getMonth() - 1 : (stryCov_9fa48("1123"), now.getMonth() + 1)).padStart(2, stryMutAct_9fa48("1124") ? "" : (stryCov_9fa48("1124"), "0"));
    const day = String(now.getDate()).padStart(2, stryMutAct_9fa48("1125") ? "" : (stryCov_9fa48("1125"), "0"));
    return stryMutAct_9fa48("1126") ? `` : (stryCov_9fa48("1126"), `${String(now.getFullYear())}-${month}-${day}`);
  }
}

/** The same rules the server applies: Hours more than 0 and at most 24, Date not in the future. */
export function entrySchema(latest: string) {
  if (stryMutAct_9fa48("1127")) {
    {}
  } else {
    stryCov_9fa48("1127");
    return z.object(stryMutAct_9fa48("1128") ? {} : (stryCov_9fa48("1128"), {
      date: z.string().regex(stryMutAct_9fa48("1136") ? /^\d{4}-\d{2}-\D{2}$/ : stryMutAct_9fa48("1135") ? /^\d{4}-\d{2}-\d$/ : stryMutAct_9fa48("1134") ? /^\d{4}-\D{2}-\d{2}$/ : stryMutAct_9fa48("1133") ? /^\d{4}-\d-\d{2}$/ : stryMutAct_9fa48("1132") ? /^\D{4}-\d{2}-\d{2}$/ : stryMutAct_9fa48("1131") ? /^\d-\d{2}-\d{2}$/ : stryMutAct_9fa48("1130") ? /^\d{4}-\d{2}-\d{2}/ : stryMutAct_9fa48("1129") ? /\d{4}-\d{2}-\d{2}$/ : (stryCov_9fa48("1129", "1130", "1131", "1132", "1133", "1134", "1135", "1136"), /^\d{4}-\d{2}-\d{2}$/), stryMutAct_9fa48("1137") ? "" : (stryCov_9fa48("1137"), "Pick a date.")).refine(stryMutAct_9fa48("1138") ? () => undefined : (stryCov_9fa48("1138"), d => stryMutAct_9fa48("1142") ? d > latest : stryMutAct_9fa48("1141") ? d < latest : stryMutAct_9fa48("1140") ? false : stryMutAct_9fa48("1139") ? true : (stryCov_9fa48("1139", "1140", "1141", "1142"), d <= latest)), FUTURE_MESSAGE),
      hours: stryMutAct_9fa48("1143") ? z.string().transform(h => h === "" ? Number.NaN : Number(h)).refine(h => Number.isFinite(h) && h > 0 && h <= 24, HOURS_MESSAGE) : (stryCov_9fa48("1143"), z.string().trim().transform(stryMutAct_9fa48("1144") ? () => undefined : (stryCov_9fa48("1144"), h => (stryMutAct_9fa48("1147") ? h !== "" : stryMutAct_9fa48("1146") ? false : stryMutAct_9fa48("1145") ? true : (stryCov_9fa48("1145", "1146", "1147"), h === (stryMutAct_9fa48("1148") ? "Stryker was here!" : (stryCov_9fa48("1148"), "")))) ? Number.NaN : Number(h))).refine(stryMutAct_9fa48("1149") ? () => undefined : (stryCov_9fa48("1149"), h => stryMutAct_9fa48("1152") ? Number.isFinite(h) && h > 0 || h <= 24 : stryMutAct_9fa48("1151") ? false : stryMutAct_9fa48("1150") ? true : (stryCov_9fa48("1150", "1151", "1152"), (stryMutAct_9fa48("1154") ? Number.isFinite(h) || h > 0 : stryMutAct_9fa48("1153") ? true : (stryCov_9fa48("1153", "1154"), Number.isFinite(h) && (stryMutAct_9fa48("1157") ? h <= 0 : stryMutAct_9fa48("1156") ? h >= 0 : stryMutAct_9fa48("1155") ? true : (stryCov_9fa48("1155", "1156", "1157"), h > 0)))) && (stryMutAct_9fa48("1160") ? h > 24 : stryMutAct_9fa48("1159") ? h < 24 : stryMutAct_9fa48("1158") ? true : (stryCov_9fa48("1158", "1159", "1160"), h <= 24)))), HOURS_MESSAGE)),
      note: stryMutAct_9fa48("1161") ? z.string().min(500, "Note must be at most 500 characters.") : (stryCov_9fa48("1161"), z.string().max(500, stryMutAct_9fa48("1162") ? "" : (stryCov_9fa48("1162"), "Note must be at most 500 characters.")))
    }));
  }
}
export type EntryForm = z.input<ReturnType<typeof entrySchema>>;
export type EntryValues = z.output<ReturnType<typeof entrySchema>>;

/** An entry as POST /api/time-entries answers it. */
export const savedEntrySchema = z.object(stryMutAct_9fa48("1163") ? {} : (stryCov_9fa48("1163"), {
  id: z.number(),
  userId: z.string(),
  date: z.string(),
  hours: z.number(),
  note: z.string().nullable()
}));
export type SavedEntry = z.infer<typeof savedEntrySchema>;
const problemSchema = z.object(stryMutAct_9fa48("1164") ? {} : (stryCov_9fa48("1164"), {
  detail: z.string().optional()
}));

/** Saves an entry; `key` is the submission's Idempotency-Key, reused when the same one is retried. */
export async function saveTimeEntry(values: EntryValues, key: string): Promise<SavedEntry> {
  if (stryMutAct_9fa48("1165")) {
    {}
  } else {
    stryCov_9fa48("1165");
    const res = await apiFetch(stryMutAct_9fa48("1166") ? "" : (stryCov_9fa48("1166"), "time-entries"), stryMutAct_9fa48("1167") ? {} : (stryCov_9fa48("1167"), {
      method: stryMutAct_9fa48("1168") ? "" : (stryCov_9fa48("1168"), "POST"),
      headers: stryMutAct_9fa48("1169") ? {} : (stryCov_9fa48("1169"), {
        "Content-Type": stryMutAct_9fa48("1170") ? "" : (stryCov_9fa48("1170"), "application/json"),
        "Idempotency-Key": key
      }),
      body: JSON.stringify(stryMutAct_9fa48("1171") ? {} : (stryCov_9fa48("1171"), {
        date: values.date,
        hours: values.hours,
        note: values.note
      }))
    }));
    if (stryMutAct_9fa48("1174") ? false : stryMutAct_9fa48("1173") ? true : stryMutAct_9fa48("1172") ? res.ok : (stryCov_9fa48("1172", "1173", "1174"), !res.ok)) {
      if (stryMutAct_9fa48("1175")) {
        {}
      } else {
        stryCov_9fa48("1175");
        const problem = problemSchema.safeParse(await res.json().catch(stryMutAct_9fa48("1176") ? () => undefined : (stryCov_9fa48("1176"), () => ({}))));
        const detail = problem.success ? problem.data.detail : undefined;
        throw new ApiError(stryMutAct_9fa48("1178") ? detail && `The entry could not be saved (HTTP ${String(res.status)}).` : (stryCov_9fa48("1178"), detail ?? (stryMutAct_9fa48("1179") ? `` : (stryCov_9fa48("1179"), `The entry could not be saved (HTTP ${String(res.status)}).`))), res.status);
      }
    }
    return savedEntrySchema.parse(await res.json());
  }
}