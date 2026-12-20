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
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import OutlinedInput from "@mui/material/OutlinedInput";
import Typography from "@mui/material/Typography";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRef, useState, type ReactNode } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { Link as RouterLink } from "react-router";
import { RequireSignIn } from "../auth/RequireSignIn";
import { InfoIcon, PlusIcon } from "../components/icons";
import { PageHeader } from "../components/PageHeader";
import { primaryAreas } from "../components/primaryAreas";
import { ApiError, fetchMe } from "../lib/api";
import { entrySchema, saveTimeEntry, today, type EntryForm, type EntryValues, type SavedEntry } from "../lib/timeEntry";
const card = {
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  borderRadius: 1
} as const;
const strokeIcon = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round"
} as const;
const button = {
  textTransform: "none",
  height: {
    xs: 44,
    md: 36
  },
  fontWeight: 600
} as const;
const rules = ["Hours must be more than 0 and at most 24.", "The date can’t be in the future.", null, "Weeks run Monday to Sunday. Once an Admin locks a week, no entry dated in it can be added or changed."] as const;
function CheckIcon({
  size = 18
}: {
  size?: number;
}) {
  if (stryMutAct_9fa48("1291")) {
    {}
  } else {
    stryCov_9fa48("1291");
    return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path {...strokeIcon} strokeWidth={2} d="m6 12 4 4 8-8" />
    </svg>;
  }
}

/** A label above its input, with help or the error under it, as the mockup draws a field. */
function Field({
  id,
  label,
  help,
  error,
  full = stryMutAct_9fa48("1292") ? true : (stryCov_9fa48("1292"), false),
  children
}: {
  id: string;
  label: string;
  help: string;
  error?: string | undefined;
  full?: boolean;
  children: ReactNode;
}) {
  if (stryMutAct_9fa48("1293")) {
    {}
  } else {
    stryCov_9fa48("1293");
    return <Box sx={stryMutAct_9fa48("1294") ? {} : (stryCov_9fa48("1294"), {
      display: "flex",
      flexDirection: "column",
      gap: 0.75,
      gridColumn: full ? "1 / -1" : "auto"
    })}>
      <Typography component="label" htmlFor={id} sx={{
        fontSize: 12,
        fontWeight: 600
      }}>
        {label}
      </Typography>
      {children}
      <Typography component="span" id={stryMutAct_9fa48("1300") ? `` : (stryCov_9fa48("1300"), `${id}-help`)} sx={stryMutAct_9fa48("1301") ? {} : (stryCov_9fa48("1301"), {
        fontSize: 12,
        color: (stryMutAct_9fa48("1304") ? error !== undefined : stryMutAct_9fa48("1303") ? false : stryMutAct_9fa48("1302") ? true : (stryCov_9fa48("1302", "1303", "1304"), error === undefined)) ? "text.secondary" : "error.main",
        fontWeight: (stryMutAct_9fa48("1309") ? error !== undefined : stryMutAct_9fa48("1308") ? false : stryMutAct_9fa48("1307") ? true : (stryCov_9fa48("1307", "1308", "1309"), error === undefined)) ? 400 : 500,
        display: "flex",
        alignItems: "center",
        gap: 0.75
      })}>
        {stryMutAct_9fa48("1314") ? error !== undefined || <InfoIcon sx={{
          fontSize: 14
        }} /> : stryMutAct_9fa48("1313") ? false : stryMutAct_9fa48("1312") ? true : (stryCov_9fa48("1312", "1313", "1314"), (stryMutAct_9fa48("1316") ? error === undefined : stryMutAct_9fa48("1315") ? true : (stryCov_9fa48("1315", "1316"), error !== undefined)) && <InfoIcon sx={{
          fontSize: 14
        }} />)}
        {stryMutAct_9fa48("1318") ? error && help : (stryCov_9fa48("1318"), error ?? help)}
      </Typography>
    </Box>;
  }
}
const inputSx = {
  height: {
    xs: 44,
    md: 40
  },
  borderRadius: 1,
  px: 1.5,
  gap: 1,
  "& .MuiOutlinedInput-input": {
    p: 0,
    height: "auto"
  },
  "& .MuiInputAdornment-root": {
    m: 0
  },
  bgcolor: "background.paper",
  fontSize: {
    xs: 16,
    md: 14
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#C9D1DC"
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#9AA4B2"
  },
  "& svg": {
    color: "text.secondary"
  },
  "&.Mui-error svg": {
    color: "error.main"
  }
} as const;

/** zod's issues as React Hook Form's errors, one message per field. */
const resolver = stryMutAct_9fa48("1319") ? () => undefined : (stryCov_9fa48("1319"), (() => {
  const resolver = (latest: string): Resolver<EntryForm, unknown, EntryValues> => values => {
    if (stryMutAct_9fa48("1320")) {
      {}
    } else {
      stryCov_9fa48("1320");
      const parsed = entrySchema(latest).safeParse(values);
      if (stryMutAct_9fa48("1322") ? false : stryMutAct_9fa48("1321") ? true : (stryCov_9fa48("1321", "1322"), parsed.success)) return stryMutAct_9fa48("1323") ? {} : (stryCov_9fa48("1323"), {
        values: parsed.data,
        errors: {}
      });
      const errors: FieldErrors<EntryForm> = {};
      for (const issue of parsed.error.issues) {
        if (stryMutAct_9fa48("1324")) {
          {}
        } else {
          stryCov_9fa48("1324");
          const field = issue.path[0];
          if (stryMutAct_9fa48("1327") ? field === "date" || field === "hours" || field === "note" || errors[field] === undefined : stryMutAct_9fa48("1326") ? false : stryMutAct_9fa48("1325") ? true : (stryCov_9fa48("1325", "1326", "1327"), (stryMutAct_9fa48("1329") ? (field === "date" || field === "hours") && field === "note" : stryMutAct_9fa48("1328") ? true : (stryCov_9fa48("1328", "1329"), (stryMutAct_9fa48("1331") ? field === "date" && field === "hours" : stryMutAct_9fa48("1330") ? false : (stryCov_9fa48("1330", "1331"), (stryMutAct_9fa48("1333") ? field !== "date" : stryMutAct_9fa48("1332") ? false : (stryCov_9fa48("1332", "1333"), field === (stryMutAct_9fa48("1334") ? "" : (stryCov_9fa48("1334"), "date")))) || (stryMutAct_9fa48("1336") ? field !== "hours" : stryMutAct_9fa48("1335") ? false : (stryCov_9fa48("1335", "1336"), field === (stryMutAct_9fa48("1337") ? "" : (stryCov_9fa48("1337"), "hours")))))) || (stryMutAct_9fa48("1339") ? field !== "note" : stryMutAct_9fa48("1338") ? false : (stryCov_9fa48("1338", "1339"), field === (stryMutAct_9fa48("1340") ? "" : (stryCov_9fa48("1340"), "note")))))) && (stryMutAct_9fa48("1342") ? errors[field] !== undefined : stryMutAct_9fa48("1341") ? true : (stryCov_9fa48("1341", "1342"), errors[field] === undefined)))) {
            if (stryMutAct_9fa48("1343")) {
              {}
            } else {
              stryCov_9fa48("1343");
              errors[field] = stryMutAct_9fa48("1344") ? {} : (stryCov_9fa48("1344"), {
                type: stryMutAct_9fa48("1345") ? "" : (stryCov_9fa48("1345"), "validation"),
                message: issue.message
              });
            }
          }
        }
      }
      return stryMutAct_9fa48("1346") ? {} : (stryCov_9fa48("1346"), {
        values: {},
        errors
      });
    }
  };
  return resolver;
})());
function errorFor(error: unknown): {
  title: string;
  detail: string;
  locked: boolean;
} {
  if (stryMutAct_9fa48("1347")) {
    {}
  } else {
    stryCov_9fa48("1347");
    if (stryMutAct_9fa48("1350") ? error instanceof ApiError || error.status === 409 : stryMutAct_9fa48("1349") ? false : stryMutAct_9fa48("1348") ? true : (stryCov_9fa48("1348", "1349", "1350"), error instanceof ApiError && (stryMutAct_9fa48("1352") ? error.status !== 409 : stryMutAct_9fa48("1351") ? true : (stryCov_9fa48("1351", "1352"), error.status === 409)))) {
      if (stryMutAct_9fa48("1353")) {
        {}
      } else {
        stryCov_9fa48("1353");
        return stryMutAct_9fa48("1354") ? {} : (stryCov_9fa48("1354"), {
          title: stryMutAct_9fa48("1355") ? "" : (stryCov_9fa48("1355"), "This entry wasn’t saved — the week is locked"),
          detail: stryMutAct_9fa48("1356") ? `` : (stryCov_9fa48("1356"), `${error.message} Choose a date in an unlocked week, or ask an Admin.`),
          locked: stryMutAct_9fa48("1357") ? false : (stryCov_9fa48("1357"), true)
        });
      }
    }
    if (stryMutAct_9fa48("1360") ? error instanceof ApiError || error.status === 400 : stryMutAct_9fa48("1359") ? false : stryMutAct_9fa48("1358") ? true : (stryCov_9fa48("1358", "1359", "1360"), error instanceof ApiError && (stryMutAct_9fa48("1362") ? error.status !== 400 : stryMutAct_9fa48("1361") ? true : (stryCov_9fa48("1361", "1362"), error.status === 400)))) {
      if (stryMutAct_9fa48("1363")) {
        {}
      } else {
        stryCov_9fa48("1363");
        return stryMutAct_9fa48("1364") ? {} : (stryCov_9fa48("1364"), {
          title: stryMutAct_9fa48("1365") ? "" : (stryCov_9fa48("1365"), "This entry wasn’t saved"),
          detail: error.message,
          locked: stryMutAct_9fa48("1366") ? true : (stryCov_9fa48("1366"), false)
        });
      }
    }
    return stryMutAct_9fa48("1367") ? {} : (stryCov_9fa48("1367"), {
      title: stryMutAct_9fa48("1368") ? "" : (stryCov_9fa48("1368"), "This entry wasn’t saved"),
      detail: stryMutAct_9fa48("1369") ? "" : (stryCov_9fa48("1369"), "The server couldn’t save it. Your entry is kept, so try again in a moment."),
      locked: stryMutAct_9fa48("1370") ? true : (stryCov_9fa48("1370"), false)
    });
  }
}
function Alert({
  tone,
  role,
  title,
  children
}: {
  tone: "error" | "success";
  role: "alert" | "status";
  title: string;
  children?: ReactNode;
}) {
  if (stryMutAct_9fa48("1371")) {
    {}
  } else {
    stryCov_9fa48("1371");
    return <Box role={role} sx={stryMutAct_9fa48("1372") ? {} : (stryCov_9fa48("1372"), {
      display: "flex",
      gap: 1.5,
      alignItems: "flex-start",
      p: "12px 14px",
      mb: 2.5,
      borderRadius: 1,
      border: 1,
      bgcolor: (stryMutAct_9fa48("1378") ? tone !== "error" : stryMutAct_9fa48("1377") ? false : stryMutAct_9fa48("1376") ? true : (stryCov_9fa48("1376", "1377", "1378"), tone === (stryMutAct_9fa48("1379") ? "" : (stryCov_9fa48("1379"), "error")))) ? "#FDECEA" : "#E8F5E9",
      borderColor: (stryMutAct_9fa48("1384") ? tone !== "error" : stryMutAct_9fa48("1383") ? false : stryMutAct_9fa48("1382") ? true : (stryCov_9fa48("1382", "1383", "1384"), tone === (stryMutAct_9fa48("1385") ? "" : (stryCov_9fa48("1385"), "error")))) ? "#F5C2C0" : "#B9DFBB",
      color: "text.primary"
    })}>
      <Box sx={stryMutAct_9fa48("1389") ? {} : (stryCov_9fa48("1389"), {
        color: stryMutAct_9fa48("1390") ? `` : (stryCov_9fa48("1390"), `${tone}.main`),
        display: "flex",
        pt: "1px"
      })}>
        {(stryMutAct_9fa48("1395") ? tone !== "error" : stryMutAct_9fa48("1394") ? false : stryMutAct_9fa48("1393") ? true : (stryCov_9fa48("1393", "1394", "1395"), tone === (stryMutAct_9fa48("1396") ? "" : (stryCov_9fa48("1396"), "error")))) ? <InfoIcon /> : <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <circle {...strokeIcon} strokeWidth={2.4} cx="12" cy="12" r="9" />
            <path {...strokeIcon} strokeWidth={2.4} d="m8 12 3 3 5-6" />
          </svg>}
      </Box>
      <Box sx={{
        flex: 1
      }}>
        <Typography component="div" sx={{
          fontWeight: 600,
          fontSize: 14
        }}>
          {title}
        </Typography>
        {stryMutAct_9fa48("1401") ? children !== undefined || <Box sx={{
          mt: 0.25,
          fontSize: 14
        }}>{children}</Box> : stryMutAct_9fa48("1400") ? false : stryMutAct_9fa48("1399") ? true : (stryCov_9fa48("1399", "1400", "1401"), (stryMutAct_9fa48("1403") ? children === undefined : stryMutAct_9fa48("1402") ? true : (stryCov_9fa48("1402", "1403"), children !== undefined)) && <Box sx={{
          mt: 0.25,
          fontSize: 14
        }}>{children}</Box>)}
      </Box>
    </Box>;
  }
}
function longDate(iso: string): string {
  if (stryMutAct_9fa48("1405")) {
    {}
  } else {
    stryCov_9fa48("1405");
    const [y = 0, m = 1, d = 1] = iso.split(stryMutAct_9fa48("1406") ? "" : (stryCov_9fa48("1406"), "-")).map(Number);
    const parts = new Intl.DateTimeFormat(stryMutAct_9fa48("1407") ? "" : (stryCov_9fa48("1407"), "en-GB"), stryMutAct_9fa48("1408") ? {} : (stryCov_9fa48("1408"), {
      weekday: stryMutAct_9fa48("1409") ? "" : (stryCov_9fa48("1409"), "short"),
      day: stryMutAct_9fa48("1410") ? "" : (stryCov_9fa48("1410"), "numeric"),
      month: stryMutAct_9fa48("1411") ? "" : (stryCov_9fa48("1411"), "short"),
      year: stryMutAct_9fa48("1412") ? "" : (stryCov_9fa48("1412"), "numeric")
    })).formatToParts(new Date(y, stryMutAct_9fa48("1413") ? m + 1 : (stryCov_9fa48("1413"), m - 1), d));
    const part = stryMutAct_9fa48("1414") ? () => undefined : (stryCov_9fa48("1414"), (() => {
      const part = (type: string) => stryMutAct_9fa48("1415") ? parts.find(p => p.type === type)?.value && "" : (stryCov_9fa48("1415"), (stryMutAct_9fa48("1416") ? parts.find(p => p.type === type).value : (stryCov_9fa48("1416"), parts.find(stryMutAct_9fa48("1417") ? () => undefined : (stryCov_9fa48("1417"), p => stryMutAct_9fa48("1420") ? p.type !== type : stryMutAct_9fa48("1419") ? false : stryMutAct_9fa48("1418") ? true : (stryCov_9fa48("1418", "1419", "1420"), p.type === type)))?.value)) ?? (stryMutAct_9fa48("1421") ? "Stryker was here!" : (stryCov_9fa48("1421"), "")));
      return part;
    })());
    return stryMutAct_9fa48("1422") ? `` : (stryCov_9fa48("1422"), `${part(stryMutAct_9fa48("1423") ? "" : (stryCov_9fa48("1423"), "weekday"))} ${part(stryMutAct_9fa48("1424") ? "" : (stryCov_9fa48("1424"), "day"))} ${part(stryMutAct_9fa48("1425") ? "" : (stryCov_9fa48("1425"), "month"))} ${part(stryMutAct_9fa48("1426") ? "" : (stryCov_9fa48("1426"), "year"))}`);
  }
}
function Saved({
  entry,
  again
}: {
  entry: SavedEntry;
  again: () => void;
}) {
  if (stryMutAct_9fa48("1427")) {
    {}
  } else {
    stryCov_9fa48("1427");
    return <Box component="section" sx={stryMutAct_9fa48("1428") ? {} : (stryCov_9fa48("1428"), {
      ...card,
      p: {
        xs: 2,
        md: 2.5
      }
    })}>
      <Alert tone="success" role="status" title="Time entry saved">
        {String(entry.hours)} hours on {longDate(entry.date)} are recorded.
      </Alert>
      <Typography variant="h2" sx={{
        fontSize: 16,
        fontWeight: 600,
        mb: 1.75
      }}>
        Saved entry
      </Typography>
      <Box component="dl" sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "80px 1fr",
          md: "96px 1fr"
        },
        rowGap: 1.25,
        columnGap: 2,
        m: 0,
        "& dt": {
          fontSize: 12,
          fontWeight: 600,
          color: "text.secondary",
          pt: "1px"
        },
        "& dd": {
          m: 0,
          fontSize: 14
        }
      }}>
        <dt>Date</dt>
        <dd>{longDate(entry.date)}</dd>
        <dt>Hours</dt>
        <dd>
          <Box component="span" sx={{
            fontFamily: "ui-monospace, 'SF Mono', Consolas, monospace"
          }}>
            {String(entry.hours)}
          </Box>{stryMutAct_9fa48("1442") ? "" : (stryCov_9fa48("1442"), " ")}
          hours
        </dd>
        <dt>Note</dt>
        <dd>{entry.note}</dd>
        <dt>Status</dt>
        <dd>
          <Box component="span" sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            height: 22,
            px: "9px",
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 600,
            bgcolor: "#E8F5E9",
            color: "#1B5E20"
          }}>
            <Box component="span" sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: "currentColor"
            }} />
            Saved
          </Box>
        </dd>
      </Box>
      <FormFoot>
        <Typography component="span" sx={{
          fontSize: 12,
          color: "text.secondary",
          flex: 1
        }}>
          You can change the hours and note of this entry until its week is locked.
        </Typography>
        <Button component={RouterLink} to="/review-entries" variant="outlined" color="inherit" sx={stryMutAct_9fa48("1454") ? {} : (stryCov_9fa48("1454"), {
          ...button,
          borderColor: "divider"
        })}>
          Review entries
        </Button>
        <Button variant="contained" startIcon={<PlusIcon sx={{
          fontSize: 16
        }} />} onClick={again} sx={button}>
          Record another entry
        </Button>
      </FormFoot>
    </Box>;
  }
}
function FormFoot({
  children
}: {
  children: ReactNode;
}) {
  if (stryMutAct_9fa48("1457")) {
    {}
  } else {
    stryCov_9fa48("1457");
    return <Box sx={stryMutAct_9fa48("1458") ? {} : (stryCov_9fa48("1458"), {
      display: "flex",
      flexDirection: {
        xs: "column",
        md: "row"
      },
      alignItems: {
        xs: "stretch",
        md: "center"
      },
      gap: {
        xs: 1.5,
        md: 1.5
      },
      borderTop: 1,
      borderColor: "divider",
      mx: stryMutAct_9fa48("1468") ? {} : (stryCov_9fa48("1468"), {
        xs: stryMutAct_9fa48("1469") ? +2 : (stryCov_9fa48("1469"), -2),
        md: stryMutAct_9fa48("1470") ? +2.5 : (stryCov_9fa48("1470"), -2.5)
      }),
      mb: stryMutAct_9fa48("1471") ? {} : (stryCov_9fa48("1471"), {
        xs: stryMutAct_9fa48("1472") ? +2 : (stryCov_9fa48("1472"), -2),
        md: stryMutAct_9fa48("1473") ? +2.5 : (stryCov_9fa48("1473"), -2.5)
      }),
      mt: {
        xs: 2,
        md: 2.5
      },
      px: {
        xs: 2,
        md: 2.5
      },
      py: {
        xs: 1.5,
        md: 1.75
      },
      bgcolor: "#FBFCFD",
      borderRadius: "0 0 8px 8px",
      "& .MuiButton-root": {
        width: {
          xs: "100%",
          md: "auto"
        }
      }
    })}>
      {children}
    </Box>;
  }
}
function Rules({
  name
}: {
  name: string | undefined;
}) {
  if (stryMutAct_9fa48("1483")) {
    {}
  } else {
    stryCov_9fa48("1483");
    return <Box component="aside" sx={stryMutAct_9fa48("1484") ? {} : (stryCov_9fa48("1484"), {
      ...card,
      p: 2,
      display: {
        xs: "none",
        md: "flex"
      },
      flexDirection: "column",
      gap: 1.5
    })}>
      <Typography variant="h2" sx={{
        fontSize: 14,
        fontWeight: 600
      }}>
        Before you save
      </Typography>
      <Box component="ul" sx={{
        listStyle: "none",
        m: 0,
        p: 0,
        display: "flex",
        flexDirection: "column",
        gap: 1.25
      }}>
        {rules.map(stryMutAct_9fa48("1494") ? () => undefined : (stryCov_9fa48("1494"), rule => <Box component="li" key={stryMutAct_9fa48("1495") ? rule && "self" : (stryCov_9fa48("1495"), rule ?? (stryMutAct_9fa48("1496") ? "" : (stryCov_9fa48("1496"), "self")))} sx={{
          display: "flex",
          gap: 1.25,
          alignItems: "flex-start",
          "& svg": {
            color: "text.secondary",
            flex: "none",
            mt: "1px"
          }
        }}>
            <CheckIcon />
            <Typography variant="body2" component="p">
              {stryMutAct_9fa48("1504") ? rule && <>
                  Entries are recorded for you
                  {name !== undefined && <>
                      ,{" "}
                      <Box component="span" sx={{
                  fontWeight: 600
                }}>
                        {name}
                      </Box>
                    </>}
                  .
                </> : (stryCov_9fa48("1504"), rule ?? <>
                  Entries are recorded for you
                  {stryMutAct_9fa48("1507") ? name !== undefined || <>
                      ,{" "}
                      <Box component="span" sx={{
                  fontWeight: 600
                }}>
                        {name}
                      </Box>
                    </> : stryMutAct_9fa48("1506") ? false : stryMutAct_9fa48("1505") ? true : (stryCov_9fa48("1505", "1506", "1507"), (stryMutAct_9fa48("1509") ? name === undefined : stryMutAct_9fa48("1508") ? true : (stryCov_9fa48("1508", "1509"), name !== undefined)) && <>
                      ,{stryMutAct_9fa48("1510") ? "" : (stryCov_9fa48("1510"), " ")}
                      <Box component="span" sx={{
                  fontWeight: 600
                }}>
                        {name}
                      </Box>
                    </>)}
                  .
                </>)}
            </Typography>
          </Box>))}
      </Box>
    </Box>;
  }
}
function EntryFormCard({
  onSaved
}: {
  onSaved: (entry: SavedEntry) => void;
}) {
  if (stryMutAct_9fa48("1512")) {
    {}
  } else {
    stryCov_9fa48("1512");
    const latest = today();
    const form = useForm<EntryForm, unknown, EntryValues>(stryMutAct_9fa48("1513") ? {} : (stryCov_9fa48("1513"), {
      resolver: resolver(latest),
      defaultValues: stryMutAct_9fa48("1514") ? {} : (stryCov_9fa48("1514"), {
        date: latest,
        hours: stryMutAct_9fa48("1515") ? "Stryker was here!" : (stryCov_9fa48("1515"), ""),
        note: stryMutAct_9fa48("1516") ? "Stryker was here!" : (stryCov_9fa48("1516"), "")
      })
    }));
    const {
      register,
      handleSubmit,
      formState,
      setError
    } = form;
    // One Idempotency-Key per submission: a retry of the same values reuses it, an edit starts anew.
    const attempt = useRef<{
      body: string;
      key: string;
    } | null>(null);
    const save = useMutation(stryMutAct_9fa48("1517") ? {} : (stryCov_9fa48("1517"), {
      mutationFn: (values: EntryValues) => {
        if (stryMutAct_9fa48("1518")) {
          {}
        } else {
          stryCov_9fa48("1518");
          const body = JSON.stringify(values);
          if (stryMutAct_9fa48("1521") ? attempt.current?.body === body : stryMutAct_9fa48("1520") ? false : stryMutAct_9fa48("1519") ? true : (stryCov_9fa48("1519", "1520", "1521"), (stryMutAct_9fa48("1522") ? attempt.current.body : (stryCov_9fa48("1522"), attempt.current?.body)) !== body)) attempt.current = stryMutAct_9fa48("1523") ? {} : (stryCov_9fa48("1523"), {
            body,
            key: crypto.randomUUID()
          });
          return saveTimeEntry(values, attempt.current.key);
        }
      },
      onSuccess: entry => {
        if (stryMutAct_9fa48("1524")) {
          {}
        } else {
          stryCov_9fa48("1524");
          attempt.current = null;
          if (stryMutAct_9fa48("1525")) {
            ;
          } else {
            stryCov_9fa48("1525");
            onSaved(entry);
          }
        }
      },
      onError: error => {
        if (stryMutAct_9fa48("1526")) {
          {}
        } else {
          stryCov_9fa48("1526");
          if (stryMutAct_9fa48("1529") ? error instanceof ApiError || error.status === 409 : stryMutAct_9fa48("1528") ? false : stryMutAct_9fa48("1527") ? true : (stryCov_9fa48("1527", "1528", "1529"), error instanceof ApiError && (stryMutAct_9fa48("1531") ? error.status !== 409 : stryMutAct_9fa48("1530") ? true : (stryCov_9fa48("1530", "1531"), error.status === 409)))) {
            if (stryMutAct_9fa48("1532")) {
              {}
            } else {
              stryCov_9fa48("1532");
              setError(stryMutAct_9fa48("1534") ? "" : (stryCov_9fa48("1534"), "date"), stryMutAct_9fa48("1535") ? {} : (stryCov_9fa48("1535"), {
                type: stryMutAct_9fa48("1536") ? "" : (stryCov_9fa48("1536"), "server"),
                message: stryMutAct_9fa48("1537") ? "" : (stryCov_9fa48("1537"), "This date is in a locked week.")
              }));
            }
          }
        }
      }
    }));
    const {
      errors
    } = formState;
    const clientErrors = stryMutAct_9fa48("1538") ? [errors.date, errors.hours, errors.note].length : (stryCov_9fa48("1538"), (stryMutAct_9fa48("1539") ? [] : (stryCov_9fa48("1539"), [errors.date, errors.hours, errors.note])).filter(stryMutAct_9fa48("1540") ? () => undefined : (stryCov_9fa48("1540"), e => stryMutAct_9fa48("1543") ? e !== undefined || e.type !== "server" : stryMutAct_9fa48("1542") ? false : stryMutAct_9fa48("1541") ? true : (stryCov_9fa48("1541", "1542", "1543"), (stryMutAct_9fa48("1545") ? e === undefined : stryMutAct_9fa48("1544") ? true : (stryCov_9fa48("1544", "1545"), e !== undefined)) && (stryMutAct_9fa48("1547") ? e.type === "server" : stryMutAct_9fa48("1546") ? true : (stryCov_9fa48("1546", "1547"), e.type !== (stryMutAct_9fa48("1548") ? "" : (stryCov_9fa48("1548"), "server"))))))).length);
    const refused = save.isError ? errorFor(save.error) : null;
    return <Box component="form" noValidate onSubmit={e => {
      if (stryMutAct_9fa48("1549")) {
        {}
      } else {
        stryCov_9fa48("1549");
        void handleSubmit(values => {
          if (stryMutAct_9fa48("1550")) {
            {}
          } else {
            stryCov_9fa48("1550");
            if (stryMutAct_9fa48("1551")) {
              ;
            } else {
              stryCov_9fa48("1551");
              save.mutate(values);
            }
          }
        })(e);
      }
    }} sx={stryMutAct_9fa48("1552") ? {} : (stryCov_9fa48("1552"), {
      ...card,
      p: {
        xs: 2,
        md: 2.5
      }
    })}>
      {stryMutAct_9fa48("1556") ? clientErrors > 0 || <Alert tone="error" role="alert" title={`Fix ${String(clientErrors)} ${clientErrors === 1 ? "field" : "fields"} before saving`}>
          Nothing has been sent yet.
        </Alert> : stryMutAct_9fa48("1555") ? false : stryMutAct_9fa48("1554") ? true : (stryCov_9fa48("1554", "1555", "1556"), (stryMutAct_9fa48("1559") ? clientErrors <= 0 : stryMutAct_9fa48("1558") ? clientErrors >= 0 : stryMutAct_9fa48("1557") ? true : (stryCov_9fa48("1557", "1558", "1559"), clientErrors > 0)) && <Alert tone="error" role="alert" title={stryMutAct_9fa48("1560") ? `` : (stryCov_9fa48("1560"), `Fix ${String(clientErrors)} ${(stryMutAct_9fa48("1563") ? clientErrors !== 1 : stryMutAct_9fa48("1562") ? false : stryMutAct_9fa48("1561") ? true : (stryCov_9fa48("1561", "1562", "1563"), clientErrors === 1)) ? stryMutAct_9fa48("1564") ? "" : (stryCov_9fa48("1564"), "field") : stryMutAct_9fa48("1565") ? "" : (stryCov_9fa48("1565"), "fields")} before saving`)}>
          Nothing has been sent yet.
        </Alert>)}
      {stryMutAct_9fa48("1568") ? clientErrors === 0 && refused !== null || <Alert tone="error" role="alert" title={refused.title}>
          {refused.detail}
        </Alert> : stryMutAct_9fa48("1567") ? false : stryMutAct_9fa48("1566") ? true : (stryCov_9fa48("1566", "1567", "1568"), (stryMutAct_9fa48("1570") ? clientErrors === 0 || refused !== null : stryMutAct_9fa48("1569") ? true : (stryCov_9fa48("1569", "1570"), (stryMutAct_9fa48("1572") ? clientErrors !== 0 : stryMutAct_9fa48("1571") ? true : (stryCov_9fa48("1571", "1572"), clientErrors === 0)) && (stryMutAct_9fa48("1574") ? refused === null : stryMutAct_9fa48("1573") ? true : (stryCov_9fa48("1573", "1574"), refused !== null)))) && <Alert tone="error" role="alert" title={refused.title}>
          {refused.detail}
        </Alert>)}
      <Box sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "1fr 1fr"
        },
        gap: 2
      }}>
        <Field id="date" label="Date" help="Today or earlier." error={stryMutAct_9fa48("1580") ? errors.date.message : (stryCov_9fa48("1580"), errors.date?.message)}>
          <OutlinedInput id="date" type="date" error={stryMutAct_9fa48("1583") ? errors.date === undefined : stryMutAct_9fa48("1582") ? false : stryMutAct_9fa48("1581") ? true : (stryCov_9fa48("1581", "1582", "1583"), errors.date !== undefined)} inputProps={stryMutAct_9fa48("1584") ? {} : (stryCov_9fa48("1584"), {
            ...register(stryMutAct_9fa48("1585") ? "" : (stryCov_9fa48("1585"), "date")),
            max: latest,
            "aria-describedby": stryMutAct_9fa48("1586") ? "" : (stryCov_9fa48("1586"), "date-help")
          })} startAdornment={<InputAdornment position="start">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <rect {...strokeIcon} strokeWidth={2} x="3" y="5" width="18" height="16" rx="2" />
                  <path {...strokeIcon} strokeWidth={2} d="M3 10h18M8 3v4M16 3v4" />
                </svg>
              </InputAdornment>} sx={inputSx} />
        </Field>
        <Field id="hours" label="Hours" help="More than 0, up to 24. Decimals allowed, e.g. 7.5." error={stryMutAct_9fa48("1587") ? errors.hours.message : (stryCov_9fa48("1587"), errors.hours?.message)}>
          <OutlinedInput id="hours" type="number" error={stryMutAct_9fa48("1590") ? errors.hours === undefined : stryMutAct_9fa48("1589") ? false : stryMutAct_9fa48("1588") ? true : (stryCov_9fa48("1588", "1589", "1590"), errors.hours !== undefined)} inputProps={stryMutAct_9fa48("1591") ? {} : (stryCov_9fa48("1591"), {
            ...register(stryMutAct_9fa48("1592") ? "" : (stryCov_9fa48("1592"), "hours")),
            step: 0.25,
            min: 0,
            max: 24,
            inputMode: stryMutAct_9fa48("1593") ? "" : (stryCov_9fa48("1593"), "decimal"),
            "aria-describedby": stryMutAct_9fa48("1594") ? "" : (stryCov_9fa48("1594"), "hours-help")
          })} startAdornment={<InputAdornment position="start">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <circle {...strokeIcon} strokeWidth={2} cx="12" cy="12" r="9" />
                  <path {...strokeIcon} strokeWidth={2} d="M12 7v5l3 2" />
                </svg>
              </InputAdornment>} endAdornment={<InputAdornment position="end">
                <Typography component="span" sx={{
              fontSize: 13,
              color: "text.secondary"
            }}>
                  hours
                </Typography>
              </InputAdornment>} sx={inputSx} />
        </Field>
        <Field id="note" label="Note" help="A short note about the work. Extra spaces are tidied when it is saved." error={stryMutAct_9fa48("1597") ? errors.note.message : (stryCov_9fa48("1597"), errors.note?.message)} full>
          <OutlinedInput id="note" multiline rows={3} error={stryMutAct_9fa48("1600") ? errors.note === undefined : stryMutAct_9fa48("1599") ? false : stryMutAct_9fa48("1598") ? true : (stryCov_9fa48("1598", "1599", "1600"), errors.note !== undefined)} inputProps={stryMutAct_9fa48("1601") ? {} : (stryCov_9fa48("1601"), {
            ...register(stryMutAct_9fa48("1602") ? "" : (stryCov_9fa48("1602"), "note")),
            "aria-describedby": stryMutAct_9fa48("1603") ? "" : (stryCov_9fa48("1603"), "note-help")
          })} sx={stryMutAct_9fa48("1604") ? {} : (stryCov_9fa48("1604"), {
            ...inputSx,
            height: "auto",
            alignItems: "flex-start",
            py: 1.25,
            "& textarea": {
              height: "72px !important",
              lineHeight: 1.45
            }
          })} />
        </Field>
      </Box>
      <FormFoot>
        <Typography component="span" sx={{
          fontSize: 12,
          color: "text.secondary",
          flex: 1,
          order: {
            xs: 2,
            md: 0
          },
          textAlign: {
            xs: "center",
            md: "left"
          }
        }}>
          {(stryMutAct_9fa48("1618") ? clientErrors <= 0 : stryMutAct_9fa48("1617") ? clientErrors >= 0 : stryMutAct_9fa48("1616") ? false : stryMutAct_9fa48("1615") ? true : (stryCov_9fa48("1615", "1616", "1617", "1618"), clientErrors > 0)) ? stryMutAct_9fa48("1619") ? "" : (stryCov_9fa48("1619"), "Fix the highlighted fields, then Save.") : (stryMutAct_9fa48("1622") ? refused?.locked !== true : stryMutAct_9fa48("1621") ? false : stryMutAct_9fa48("1620") ? true : (stryCov_9fa48("1620", "1621", "1622"), (stryMutAct_9fa48("1623") ? refused.locked : (stryCov_9fa48("1623"), refused?.locked)) === (stryMutAct_9fa48("1624") ? false : (stryCov_9fa48("1624"), true)))) ? stryMutAct_9fa48("1625") ? "" : (stryCov_9fa48("1625"), "Your Date, Hours and Note are kept so you can try again.") : stryMutAct_9fa48("1626") ? "" : (stryCov_9fa48("1626"), "Saving usually takes under a second.")}
        </Typography>
        <Button type="submit" variant="contained" disabled={save.isPending} startIcon={<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path {...strokeIcon} strokeWidth={2.4} d="m5 12 5 5 9-10" />
            </svg>} sx={stryMutAct_9fa48("1627") ? {} : (stryCov_9fa48("1627"), {
          ...button,
          order: {
            xs: 1,
            md: 0
          }
        })}>
          Save
        </Button>
      </FormFoot>
    </Box>;
  }
}

/** Records a time entry for the signed-in user, checked in the browser and again by the server. */
export function RecordTimeEntryPage() {
  if (stryMutAct_9fa48("1629")) {
    {}
  } else {
    stryCov_9fa48("1629");
    const area = primaryAreas.find(stryMutAct_9fa48("1630") ? () => undefined : (stryCov_9fa48("1630"), a => stryMutAct_9fa48("1633") ? a.key !== "record-time-entry" : stryMutAct_9fa48("1632") ? false : stryMutAct_9fa48("1631") ? true : (stryCov_9fa48("1631", "1632", "1633"), a.key === (stryMutAct_9fa48("1634") ? "" : (stryCov_9fa48("1634"), "record-time-entry")))));
    const [saved, setSaved] = useState<SavedEntry | null>(null);
    // The name the shell already read for the header; this page never asks for it again.
    const me = useQuery(stryMutAct_9fa48("1635") ? {} : (stryCov_9fa48("1635"), {
      queryKey: stryMutAct_9fa48("1636") ? [] : (stryCov_9fa48("1636"), [stryMutAct_9fa48("1637") ? "" : (stryCov_9fa48("1637"), "me")]),
      queryFn: fetchMe,
      enabled: stryMutAct_9fa48("1638") ? true : (stryCov_9fa48("1638"), false)
    }));
    const name = stryMutAct_9fa48("1639") ? me.data.name : (stryCov_9fa48("1639"), me.data?.name);
    return <>
      <PageHeader title={stryMutAct_9fa48("1640") ? area?.label && "Record a time entry" : (stryCov_9fa48("1640"), (stryMutAct_9fa48("1641") ? area.label : (stryCov_9fa48("1641"), area?.label)) ?? (stryMutAct_9fa48("1642") ? "" : (stryCov_9fa48("1642"), "Record a time entry")))} description={stryMutAct_9fa48("1643") ? area?.description && "" : (stryCov_9fa48("1643"), (stryMutAct_9fa48("1644") ? area.description : (stryCov_9fa48("1644"), area?.description)) ?? (stryMutAct_9fa48("1645") ? "Stryker was here!" : (stryCov_9fa48("1645"), "")))} crumbs={stryMutAct_9fa48("1646") ? true : (stryCov_9fa48("1646"), false)} />
      <RequireSignIn>
        <Box sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 1fr) 320px"
          },
          gap: 3,
          alignItems: "start"
        }}>
          {(stryMutAct_9fa48("1655") ? saved !== null : stryMutAct_9fa48("1654") ? false : stryMutAct_9fa48("1653") ? true : (stryCov_9fa48("1653", "1654", "1655"), saved === null)) ? <EntryFormCard onSaved={setSaved} /> : <Saved entry={saved} again={() => {
            if (stryMutAct_9fa48("1656")) {
              {}
            } else {
              stryCov_9fa48("1656");
              if (stryMutAct_9fa48("1657")) {
                ;
              } else {
                stryCov_9fa48("1657");
                setSaved(null);
              }
            }
          }} />}
          <Rules name={name} />
        </Box>
      </RequireSignIn>
    </>;
  }
}