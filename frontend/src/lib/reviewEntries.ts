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
export const SORT_FIELDS = ["entryDate", "hours"] as const;
export type SortField = typeof SORT_FIELDS[number];
export type SortDirection = "asc" | "desc";
const entrySchema = z.object(stryMutAct_9fa48("943") ? {} : (stryCov_9fa48("943"), {
  id: z.number(),
  userId: z.string(),
  date: z.string(),
  hours: z.number(),
  note: z.string().nullable()
}));
export type Entry = z.infer<typeof entrySchema>;
const entryPageSchema = z.object(stryMutAct_9fa48("944") ? {} : (stryCov_9fa48("944"), {
  content: z.array(entrySchema),
  page: z.number(),
  size: z.number(),
  totalElements: z.number()
}));
export type EntryPage = z.infer<typeof entryPageSchema>;
const dailyTotalsSchema = z.object(stryMutAct_9fa48("945") ? {} : (stryCov_9fa48("945"), {
  from: z.string(),
  to: z.string(),
  totals: z.array(z.object(stryMutAct_9fa48("946") ? {} : (stryCov_9fa48("946"), {
    date: z.string(),
    totalHours: z.number()
  }))),
  holidays: z.array(z.object(stryMutAct_9fa48("947") ? {} : (stryCov_9fa48("947"), {
    date: z.string(),
    name: z.string()
  }))),
  holidaysAvailable: z.boolean(),
  country: z.string()
}));
export type DailyTotals = z.infer<typeof dailyTotalsSchema>;
const lockedSchema = z.object(stryMutAct_9fa48("948") ? {} : (stryCov_9fa48("948"), {
  weekStart: z.string(),
  weekEnd: z.string()
}));
export type LockedWeek = z.infer<typeof lockedSchema>;
export interface EntryQuery {
  everyone: boolean;
  page: number;
  size: number;
  field: SortField;
  direction: SortDirection;
}
async function refused(what: string, res: Response): Promise<never> {
  if (stryMutAct_9fa48("949")) {
    {}
  } else {
    stryCov_9fa48("949");
    throw new ApiError(stryMutAct_9fa48("951") ? `` : (stryCov_9fa48("951"), `${what} could not be read (HTTP ${String(res.status)}).`), res.status);
  }
}
export async function fetchEntries(q: EntryQuery): Promise<EntryPage> {
  if (stryMutAct_9fa48("952")) {
    {}
  } else {
    stryCov_9fa48("952");
    const params = new URLSearchParams(stryMutAct_9fa48("953") ? {} : (stryCov_9fa48("953"), {
      page: String(q.page),
      size: String(q.size),
      sort: stryMutAct_9fa48("954") ? `` : (stryCov_9fa48("954"), `${q.field},${q.direction}`)
    }));
    if (stryMutAct_9fa48("956") ? false : stryMutAct_9fa48("955") ? true : (stryCov_9fa48("955", "956"), q.everyone)) params.set(stryMutAct_9fa48("958") ? "" : (stryCov_9fa48("958"), "scope"), stryMutAct_9fa48("959") ? "" : (stryCov_9fa48("959"), "all"));
    const res = await apiFetch(stryMutAct_9fa48("960") ? `` : (stryCov_9fa48("960"), `entries?${params.toString()}`));
    if (stryMutAct_9fa48("963") ? false : stryMutAct_9fa48("962") ? true : stryMutAct_9fa48("961") ? res.ok : (stryCov_9fa48("961", "962", "963"), !res.ok)) return refused(stryMutAct_9fa48("964") ? "" : (stryCov_9fa48("964"), "Your entries"), res);
    const body: unknown = await res.json();
    // An empty list on its own (the shape before paging) is an empty page.
    if (stryMutAct_9fa48("967") ? Array.isArray(body) || body.length === 0 : stryMutAct_9fa48("966") ? false : stryMutAct_9fa48("965") ? true : (stryCov_9fa48("965", "966", "967"), Array.isArray(body) && (stryMutAct_9fa48("969") ? body.length !== 0 : stryMutAct_9fa48("968") ? true : (stryCov_9fa48("968", "969"), body.length === 0)))) {
      if (stryMutAct_9fa48("970")) {
        {}
      } else {
        stryCov_9fa48("970");
        return stryMutAct_9fa48("971") ? {} : (stryCov_9fa48("971"), {
          content: stryMutAct_9fa48("972") ? ["Stryker was here"] : (stryCov_9fa48("972"), []),
          page: 0,
          size: q.size,
          totalElements: 0
        });
      }
    }
    return entryPageSchema.parse(body);
  }
}

/** The chart's data; with no range the server answers its last 31 days. */
export async function fetchDailyTotals(range?: {
  from: string;
  to: string;
}): Promise<DailyTotals> {
  if (stryMutAct_9fa48("973")) {
    {}
  } else {
    stryCov_9fa48("973");
    const query = (stryMutAct_9fa48("976") ? range !== undefined : stryMutAct_9fa48("975") ? false : stryMutAct_9fa48("974") ? true : (stryCov_9fa48("974", "975", "976"), range === undefined)) ? stryMutAct_9fa48("977") ? "Stryker was here!" : (stryCov_9fa48("977"), "") : stryMutAct_9fa48("978") ? `` : (stryCov_9fa48("978"), `?from=${range.from}&to=${range.to}`);
    const res = await apiFetch(stryMutAct_9fa48("979") ? `` : (stryCov_9fa48("979"), `entries/daily-totals${query}`));
    if (stryMutAct_9fa48("982") ? false : stryMutAct_9fa48("981") ? true : stryMutAct_9fa48("980") ? res.ok : (stryCov_9fa48("980", "981", "982"), !res.ok)) return refused(stryMutAct_9fa48("983") ? "" : (stryCov_9fa48("983"), "Your hours per day"), res);
    const body: unknown = await res.json();
    if (stryMutAct_9fa48("986") ? Array.isArray(body) || body.length === 0 : stryMutAct_9fa48("985") ? false : stryMutAct_9fa48("984") ? true : (stryCov_9fa48("984", "985", "986"), Array.isArray(body) && (stryMutAct_9fa48("988") ? body.length !== 0 : stryMutAct_9fa48("987") ? true : (stryCov_9fa48("987", "988"), body.length === 0)))) {
      if (stryMutAct_9fa48("989")) {
        {}
      } else {
        stryCov_9fa48("989");
        const to = stryMutAct_9fa48("990") ? new Date().toISOString() : (stryCov_9fa48("990"), new Date().toISOString().slice(0, 10));
        return stryMutAct_9fa48("991") ? {} : (stryCov_9fa48("991"), {
          from: stryMutAct_9fa48("992") ? range?.from && addDays(to, -30) : (stryCov_9fa48("992"), (stryMutAct_9fa48("993") ? range.from : (stryCov_9fa48("993"), range?.from)) ?? addDays(to, stryMutAct_9fa48("994") ? +30 : (stryCov_9fa48("994"), -30))),
          to: stryMutAct_9fa48("995") ? range?.to && to : (stryCov_9fa48("995"), (stryMutAct_9fa48("996") ? range.to : (stryCov_9fa48("996"), range?.to)) ?? to),
          totals: stryMutAct_9fa48("997") ? ["Stryker was here"] : (stryCov_9fa48("997"), []),
          holidays: stryMutAct_9fa48("998") ? ["Stryker was here"] : (stryCov_9fa48("998"), []),
          holidaysAvailable: stryMutAct_9fa48("999") ? false : (stryCov_9fa48("999"), true),
          country: stryMutAct_9fa48("1000") ? "Stryker was here!" : (stryCov_9fa48("1000"), "")
        });
      }
    }
    return dailyTotalsSchema.parse(body);
  }
}

/** Locks the week containing `date` (an ISO date); the server moves it to its Monday. */
export async function lockWeek(date: string): Promise<LockedWeek> {
  if (stryMutAct_9fa48("1001")) {
    {}
  } else {
    stryCov_9fa48("1001");
    const res = await apiFetch(stryMutAct_9fa48("1002") ? `` : (stryCov_9fa48("1002"), `weeks/${date}/lock`), stryMutAct_9fa48("1003") ? {} : (stryCov_9fa48("1003"), {
      method: stryMutAct_9fa48("1004") ? "" : (stryCov_9fa48("1004"), "POST")
    }));
    if (stryMutAct_9fa48("1007") ? false : stryMutAct_9fa48("1006") ? true : stryMutAct_9fa48("1005") ? res.ok : (stryCov_9fa48("1005", "1006", "1007"), !res.ok)) {
      if (stryMutAct_9fa48("1008")) {
        {}
      } else {
        stryCov_9fa48("1008");
        throw new ApiError(stryMutAct_9fa48("1010") ? `` : (stryCov_9fa48("1010"), `The week could not be locked (HTTP ${String(res.status)}).`), res.status);
      }
    }
    return lockedSchema.parse(await res.json());
  }
}
const DAYS = stryMutAct_9fa48("1011") ? [] : (stryCov_9fa48("1011"), [stryMutAct_9fa48("1012") ? "" : (stryCov_9fa48("1012"), "Sun"), stryMutAct_9fa48("1013") ? "" : (stryCov_9fa48("1013"), "Mon"), stryMutAct_9fa48("1014") ? "" : (stryCov_9fa48("1014"), "Tue"), stryMutAct_9fa48("1015") ? "" : (stryCov_9fa48("1015"), "Wed"), stryMutAct_9fa48("1016") ? "" : (stryCov_9fa48("1016"), "Thu"), stryMutAct_9fa48("1017") ? "" : (stryCov_9fa48("1017"), "Fri"), stryMutAct_9fa48("1018") ? "" : (stryCov_9fa48("1018"), "Sat")]);
const MONTHS = stryMutAct_9fa48("1019") ? [] : (stryCov_9fa48("1019"), [stryMutAct_9fa48("1020") ? "" : (stryCov_9fa48("1020"), "Jan"), stryMutAct_9fa48("1021") ? "" : (stryCov_9fa48("1021"), "Feb"), stryMutAct_9fa48("1022") ? "" : (stryCov_9fa48("1022"), "Mar"), stryMutAct_9fa48("1023") ? "" : (stryCov_9fa48("1023"), "Apr"), stryMutAct_9fa48("1024") ? "" : (stryCov_9fa48("1024"), "May"), stryMutAct_9fa48("1025") ? "" : (stryCov_9fa48("1025"), "Jun"), stryMutAct_9fa48("1026") ? "" : (stryCov_9fa48("1026"), "Jul"), stryMutAct_9fa48("1027") ? "" : (stryCov_9fa48("1027"), "Aug"), stryMutAct_9fa48("1028") ? "" : (stryCov_9fa48("1028"), "Sep"), stryMutAct_9fa48("1029") ? "" : (stryCov_9fa48("1029"), "Oct"), stryMutAct_9fa48("1030") ? "" : (stryCov_9fa48("1030"), "Nov"), stryMutAct_9fa48("1031") ? "" : (stryCov_9fa48("1031"), "Dec")]);
function parts(iso: string): Date {
  if (stryMutAct_9fa48("1032")) {
    {}
  } else {
    stryCov_9fa48("1032");
    const [y = 0, m = 1, d = 1] = iso.split(stryMutAct_9fa48("1033") ? "" : (stryCov_9fa48("1033"), "-")).map(Number);
    return new Date(Date.UTC(y, stryMutAct_9fa48("1034") ? m + 1 : (stryCov_9fa48("1034"), m - 1), d));
  }
}

/** "Fri 18 Dec 2026". */
export function longDate(iso: string): string {
  if (stryMutAct_9fa48("1035")) {
    {}
  } else {
    stryCov_9fa48("1035");
    const d = parts(iso);
    return stryMutAct_9fa48("1036") ? `` : (stryCov_9fa48("1036"), `${stryMutAct_9fa48("1037") ? DAYS[d.getUTCDay()] && "" : (stryCov_9fa48("1037"), DAYS[d.getUTCDay()] ?? (stryMutAct_9fa48("1038") ? "Stryker was here!" : (stryCov_9fa48("1038"), "")))} ${String(d.getUTCDate())} ${stryMutAct_9fa48("1039") ? MONTHS[d.getUTCMonth()] && "" : (stryCov_9fa48("1039"), MONTHS[d.getUTCMonth()] ?? (stryMutAct_9fa48("1040") ? "Stryker was here!" : (stryCov_9fa48("1040"), "")))} ${String(d.getUTCFullYear())}`);
  }
}

/** "18 Dec". */
export function shortDate(iso: string): string {
  if (stryMutAct_9fa48("1041")) {
    {}
  } else {
    stryCov_9fa48("1041");
    const d = parts(iso);
    return stryMutAct_9fa48("1042") ? `` : (stryCov_9fa48("1042"), `${String(d.getUTCDate())} ${stryMutAct_9fa48("1043") ? MONTHS[d.getUTCMonth()] && "" : (stryCov_9fa48("1043"), MONTHS[d.getUTCMonth()] ?? (stryMutAct_9fa48("1044") ? "Stryker was here!" : (stryCov_9fa48("1044"), "")))}`);
  }
}

/** "Fri 18". */
export function dayLabel(iso: string): string {
  if (stryMutAct_9fa48("1045")) {
    {}
  } else {
    stryCov_9fa48("1045");
    const d = parts(iso);
    return stryMutAct_9fa48("1046") ? `` : (stryCov_9fa48("1046"), `${stryMutAct_9fa48("1047") ? DAYS[d.getUTCDay()] && "" : (stryCov_9fa48("1047"), DAYS[d.getUTCDay()] ?? (stryMutAct_9fa48("1048") ? "Stryker was here!" : (stryCov_9fa48("1048"), "")))} ${String(d.getUTCDate())}`);
  }
}
export function addDays(iso: string, days: number): string {
  if (stryMutAct_9fa48("1049")) {
    {}
  } else {
    stryCov_9fa48("1049");
    const d = parts(iso);
    stryMutAct_9fa48("1051") ? d.setTime(d.getUTCDate() + days) : (stryCov_9fa48("1051"), d.setUTCDate(stryMutAct_9fa48("1052") ? d.getUTCDate() - days : (stryCov_9fa48("1052"), d.getUTCDate() + days)));
    return stryMutAct_9fa48("1053") ? d.toISOString() : (stryCov_9fa48("1053"), d.toISOString().slice(0, 10));
  }
}

/** Every date from `from` to `to`, inclusive. */
export function eachDay(from: string, to: string): string[] {
  if (stryMutAct_9fa48("1054")) {
    {}
  } else {
    stryCov_9fa48("1054");
    const days: string[] = stryMutAct_9fa48("1055") ? ["Stryker was here"] : (stryCov_9fa48("1055"), []);
    for (let d = from; stryMutAct_9fa48("1057") ? d <= to || days.length < 400 : stryMutAct_9fa48("1056") ? false : (stryCov_9fa48("1056", "1057"), (stryMutAct_9fa48("1060") ? d > to : stryMutAct_9fa48("1059") ? d < to : stryMutAct_9fa48("1058") ? true : (stryCov_9fa48("1058", "1059", "1060"), d <= to)) && (stryMutAct_9fa48("1063") ? days.length >= 400 : stryMutAct_9fa48("1062") ? days.length <= 400 : stryMutAct_9fa48("1061") ? true : (stryCov_9fa48("1061", "1062", "1063"), days.length < 400))); d = addDays(d, 1)) if (stryMutAct_9fa48("1064")) {
      ;
    } else {
      stryCov_9fa48("1064");
      days.push(d);
    }
    return days;
  }
}
export function isMonday(iso: string): boolean {
  if (stryMutAct_9fa48("1065")) {
    {}
  } else {
    stryCov_9fa48("1065");
    return stryMutAct_9fa48("1068") ? parts(iso).getUTCDay() !== 1 : stryMutAct_9fa48("1067") ? false : stryMutAct_9fa48("1066") ? true : (stryCov_9fa48("1066", "1067", "1068"), parts(iso).getUTCDay() === 1);
  }
}

/** The Monday of the week containing the date. */
export function mondayOf(iso: string): string {
  if (stryMutAct_9fa48("1069")) {
    {}
  } else {
    stryCov_9fa48("1069");
    return addDays(iso, stryMutAct_9fa48("1070") ? +((parts(iso).getUTCDay() + 6) % 7) : (stryCov_9fa48("1070"), -(stryMutAct_9fa48("1071") ? (parts(iso).getUTCDay() + 6) * 7 : (stryCov_9fa48("1071"), (stryMutAct_9fa48("1072") ? parts(iso).getUTCDay() - 6 : (stryCov_9fa48("1072"), parts(iso).getUTCDay() + 6)) % 7))));
  }
}

/** A day/month/year text as an ISO date, or null when it is not a real date. */
export function parseDayMonthYear(text: string): string | null {
  if (stryMutAct_9fa48("1073")) {
    {}
  } else {
    stryCov_9fa48("1073");
    const m = (stryMutAct_9fa48("1085") ? /^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\S*$/ : stryMutAct_9fa48("1084") ? /^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s$/ : stryMutAct_9fa48("1083") ? /^\s*(\d{1,2})\/(\d{1,2})\/(\D{4})\s*$/ : stryMutAct_9fa48("1082") ? /^\s*(\d{1,2})\/(\d{1,2})\/(\d)\s*$/ : stryMutAct_9fa48("1081") ? /^\s*(\d{1,2})\/(\D{1,2})\/(\d{4})\s*$/ : stryMutAct_9fa48("1080") ? /^\s*(\d{1,2})\/(\d)\/(\d{4})\s*$/ : stryMutAct_9fa48("1079") ? /^\s*(\D{1,2})\/(\d{1,2})\/(\d{4})\s*$/ : stryMutAct_9fa48("1078") ? /^\s*(\d)\/(\d{1,2})\/(\d{4})\s*$/ : stryMutAct_9fa48("1077") ? /^\S*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/ : stryMutAct_9fa48("1076") ? /^\s(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/ : stryMutAct_9fa48("1075") ? /^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*/ : stryMutAct_9fa48("1074") ? /\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/ : (stryCov_9fa48("1074", "1075", "1076", "1077", "1078", "1079", "1080", "1081", "1082", "1083", "1084", "1085"), /^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/)).exec(text);
    if (stryMutAct_9fa48("1088") ? m !== null : stryMutAct_9fa48("1087") ? false : stryMutAct_9fa48("1086") ? true : (stryCov_9fa48("1086", "1087", "1088"), m === null)) return null;
    const [d, mo, y] = stryMutAct_9fa48("1089") ? [] : (stryCov_9fa48("1089"), [Number(m[1]), Number(m[2]), Number(m[3])]);
    const date = new Date(Date.UTC(y, stryMutAct_9fa48("1090") ? mo + 1 : (stryCov_9fa48("1090"), mo - 1), d));
    if (stryMutAct_9fa48("1093") ? (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1) && date.getUTCDate() !== d : stryMutAct_9fa48("1092") ? false : stryMutAct_9fa48("1091") ? true : (stryCov_9fa48("1091", "1092", "1093"), (stryMutAct_9fa48("1095") ? date.getUTCFullYear() !== y && date.getUTCMonth() !== mo - 1 : stryMutAct_9fa48("1094") ? false : (stryCov_9fa48("1094", "1095"), (stryMutAct_9fa48("1097") ? date.getUTCFullYear() === y : stryMutAct_9fa48("1096") ? false : (stryCov_9fa48("1096", "1097"), date.getUTCFullYear() !== y)) || (stryMutAct_9fa48("1099") ? date.getUTCMonth() === mo - 1 : stryMutAct_9fa48("1098") ? false : (stryCov_9fa48("1098", "1099"), date.getUTCMonth() !== (stryMutAct_9fa48("1100") ? mo + 1 : (stryCov_9fa48("1100"), mo - 1)))))) || (stryMutAct_9fa48("1102") ? date.getUTCDate() === d : stryMutAct_9fa48("1101") ? false : (stryCov_9fa48("1101", "1102"), date.getUTCDate() !== d)))) {
      if (stryMutAct_9fa48("1103")) {
        {}
      } else {
        stryCov_9fa48("1103");
        return null;
      }
    }
    return stryMutAct_9fa48("1104") ? date.toISOString() : (stryCov_9fa48("1104"), date.toISOString().slice(0, 10));
  }
}
export function formatDayMonthYear(iso: string): string {
  if (stryMutAct_9fa48("1105")) {
    {}
  } else {
    stryCov_9fa48("1105");
    const [y = stryMutAct_9fa48("1106") ? "Stryker was here!" : (stryCov_9fa48("1106"), ""), m = stryMutAct_9fa48("1107") ? "Stryker was here!" : (stryCov_9fa48("1107"), ""), d = stryMutAct_9fa48("1108") ? "Stryker was here!" : (stryCov_9fa48("1108"), "")] = iso.split(stryMutAct_9fa48("1109") ? "" : (stryCov_9fa48("1109"), "-"));
    return stryMutAct_9fa48("1110") ? `` : (stryCov_9fa48("1110"), `${d}/${m}/${y}`);
  }
}

/** A long user id shortened for a table cell: its first eight and last four characters. */
export function shortUser(id: string): string {
  if (stryMutAct_9fa48("1111")) {
    {}
  } else {
    stryCov_9fa48("1111");
    return (stryMutAct_9fa48("1115") ? id.length <= 14 : stryMutAct_9fa48("1114") ? id.length >= 14 : stryMutAct_9fa48("1113") ? false : stryMutAct_9fa48("1112") ? true : (stryCov_9fa48("1112", "1113", "1114", "1115"), id.length > 14)) ? stryMutAct_9fa48("1116") ? `` : (stryCov_9fa48("1116"), `${stryMutAct_9fa48("1117") ? id : (stryCov_9fa48("1117"), id.slice(0, 8))}…${stryMutAct_9fa48("1118") ? id : (stryCov_9fa48("1118"), id.slice(stryMutAct_9fa48("1119") ? +4 : (stryCov_9fa48("1119"), -4)))}`) : id;
  }
}