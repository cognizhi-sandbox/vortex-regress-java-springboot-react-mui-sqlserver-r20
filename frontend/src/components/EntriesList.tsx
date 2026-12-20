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
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Typography from "@mui/material/Typography";
import { longDate, shortUser, type Entry, type SortDirection, type SortField } from "../lib/reviewEntries";
const OPTIONS: {
  value: string;
  label: string;
}[] = stryMutAct_9fa48("424") ? [] : (stryCov_9fa48("424"), [stryMutAct_9fa48("425") ? {} : (stryCov_9fa48("425"), {
  value: stryMutAct_9fa48("426") ? "" : (stryCov_9fa48("426"), "entryDate,desc"),
  label: stryMutAct_9fa48("427") ? "" : (stryCov_9fa48("427"), "Date, newest first")
}), stryMutAct_9fa48("428") ? {} : (stryCov_9fa48("428"), {
  value: stryMutAct_9fa48("429") ? "" : (stryCov_9fa48("429"), "entryDate,asc"),
  label: stryMutAct_9fa48("430") ? "" : (stryCov_9fa48("430"), "Date, oldest first")
}), stryMutAct_9fa48("431") ? {} : (stryCov_9fa48("431"), {
  value: stryMutAct_9fa48("432") ? "" : (stryCov_9fa48("432"), "hours,desc"),
  label: stryMutAct_9fa48("433") ? "" : (stryCov_9fa48("433"), "Hours, most first")
}), stryMutAct_9fa48("434") ? {} : (stryCov_9fa48("434"), {
  value: stryMutAct_9fa48("435") ? "" : (stryCov_9fa48("435"), "hours,asc"),
  label: stryMutAct_9fa48("436") ? "" : (stryCov_9fa48("436"), "Hours, fewest first")
})]);
const mono = stryMutAct_9fa48("437") ? {} : (stryCov_9fa48("437"), {
  fontFamily: stryMutAct_9fa48("438") ? "" : (stryCov_9fa48("438"), "ui-monospace, 'SF Mono', 'Cascadia Mono', Consolas, monospace")
});

/** The entries as a list with a Sort control, for a narrow screen; the server pages and sorts. */
export function EntriesList({
  rows,
  rowCount,
  everyone,
  field,
  direction,
  page,
  pageSize,
  onSort,
  onPage
}: {
  rows: Entry[];
  rowCount: number;
  everyone: boolean;
  field: SortField;
  direction: SortDirection;
  page: number;
  pageSize: number;
  onSort: (field: SortField, direction: SortDirection) => void;
  onPage: (page: number) => void;
}) {
  if (stryMutAct_9fa48("439")) {
    {}
  } else {
    stryCov_9fa48("439");
    const first = (stryMutAct_9fa48("442") ? rowCount !== 0 : stryMutAct_9fa48("441") ? false : stryMutAct_9fa48("440") ? true : (stryCov_9fa48("440", "441", "442"), rowCount === 0)) ? 0 : stryMutAct_9fa48("443") ? page * pageSize - 1 : (stryCov_9fa48("443"), (stryMutAct_9fa48("444") ? page / pageSize : (stryCov_9fa48("444"), page * pageSize)) + 1);
    const last = stryMutAct_9fa48("445") ? Math.max(rowCount, (page + 1) * pageSize) : (stryCov_9fa48("445"), Math.min(rowCount, stryMutAct_9fa48("446") ? (page + 1) / pageSize : (stryCov_9fa48("446"), (stryMutAct_9fa48("447") ? page - 1 : (stryCov_9fa48("447"), page + 1)) * pageSize)));
    return <Box>
      <Select size="small" value={stryMutAct_9fa48("448") ? `` : (stryCov_9fa48("448"), `${field},${direction}`)} onChange={e => {
        if (stryMutAct_9fa48("449")) {
          {}
        } else {
          stryCov_9fa48("449");
          const [f, d] = e.target.value.split(stryMutAct_9fa48("450") ? "" : (stryCov_9fa48("450"), ","));
          onSort((stryMutAct_9fa48("454") ? f !== "hours" : stryMutAct_9fa48("453") ? false : stryMutAct_9fa48("452") ? true : (stryCov_9fa48("452", "453", "454"), f === (stryMutAct_9fa48("455") ? "" : (stryCov_9fa48("455"), "hours")))) ? stryMutAct_9fa48("456") ? "" : (stryCov_9fa48("456"), "hours") : stryMutAct_9fa48("457") ? "" : (stryCov_9fa48("457"), "entryDate"), (stryMutAct_9fa48("460") ? d !== "asc" : stryMutAct_9fa48("459") ? false : stryMutAct_9fa48("458") ? true : (stryCov_9fa48("458", "459", "460"), d === (stryMutAct_9fa48("461") ? "" : (stryCov_9fa48("461"), "asc")))) ? stryMutAct_9fa48("462") ? "" : (stryCov_9fa48("462"), "asc") : stryMutAct_9fa48("463") ? "" : (stryCov_9fa48("463"), "desc"));
        }
      }} renderValue={stryMutAct_9fa48("464") ? () => undefined : (stryCov_9fa48("464"), v => stryMutAct_9fa48("465") ? `` : (stryCov_9fa48("465"), `Sort: ${stryMutAct_9fa48("466") ? OPTIONS.find(o => o.value === v)?.label && "" : (stryCov_9fa48("466"), (stryMutAct_9fa48("467") ? OPTIONS.find(o => o.value === v).label : (stryCov_9fa48("467"), OPTIONS.find(stryMutAct_9fa48("468") ? () => undefined : (stryCov_9fa48("468"), o => stryMutAct_9fa48("471") ? o.value !== v : stryMutAct_9fa48("470") ? false : stryMutAct_9fa48("469") ? true : (stryCov_9fa48("469", "470", "471"), o.value === v)))?.label)) ?? (stryMutAct_9fa48("472") ? "Stryker was here!" : (stryCov_9fa48("472"), "")))}`))} inputProps={stryMutAct_9fa48("473") ? {} : (stryCov_9fa48("473"), {
        "aria-label": stryMutAct_9fa48("474") ? "" : (stryCov_9fa48("474"), "Sort")
      })} sx={{
        mb: 1.5,
        fontWeight: 500,
        fontSize: 14,
        bgcolor: "background.paper"
      }}>
        {OPTIONS.map(stryMutAct_9fa48("477") ? () => undefined : (stryCov_9fa48("477"), o => <MenuItem key={o.value} value={o.value}>
            {o.label}
          </MenuItem>))}
      </Select>
      <Box component="ul" sx={{
        listStyle: "none",
        m: 0,
        p: 0
      }}>
        {rows.map(stryMutAct_9fa48("480") ? () => undefined : (stryCov_9fa48("480"), e => <Box component="li" key={e.id} sx={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          columnGap: 2,
          py: 1.25,
          borderTop: 1,
          borderColor: "divider"
        }}>
            <Typography sx={stryMutAct_9fa48("485") ? {} : (stryCov_9fa48("485"), {
            ...mono,
            fontSize: 13,
            color: "text.secondary"
          })}>
              {longDate(e.date)}
              {everyone ? stryMutAct_9fa48("487") ? `` : (stryCov_9fa48("487"), ` · ${shortUser(e.userId)}`) : stryMutAct_9fa48("488") ? "Stryker was here!" : (stryCov_9fa48("488"), "")}
            </Typography>
            <Typography sx={stryMutAct_9fa48("489") ? {} : (stryCov_9fa48("489"), {
            ...mono,
            fontSize: 14,
            fontWeight: 600,
            textAlign: "right"
          })}>
              {e.hours.toFixed(2)} h
            </Typography>
            <Typography sx={{
            gridColumn: "1 / -1",
            fontSize: 14
          }}>{e.note}</Typography>
          </Box>))}
      </Box>
      <Box sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        pt: 1,
        fontSize: 12,
        color: "text.secondary"
      }}>
        <span>
          {first}–{last} of {rowCount}
        </span>
        <Box sx={{
          display: "flex",
          gap: 1
        }}>
          <Button size="small" variant="outlined" color="inherit" disabled={stryMutAct_9fa48("502") ? page !== 0 : stryMutAct_9fa48("501") ? false : stryMutAct_9fa48("500") ? true : (stryCov_9fa48("500", "501", "502"), page === 0)} onClick={() => {
            if (stryMutAct_9fa48("503")) {
              {}
            } else {
              stryCov_9fa48("503");
              onPage(stryMutAct_9fa48("505") ? page + 1 : (stryCov_9fa48("505"), page - 1));
            }
          }} sx={{
            textTransform: "none",
            borderColor: "divider"
          }}>
            Previous page
          </Button>
          <Button size="small" variant="outlined" color="inherit" disabled={stryMutAct_9fa48("512") ? last < rowCount : stryMutAct_9fa48("511") ? last > rowCount : stryMutAct_9fa48("510") ? false : stryMutAct_9fa48("509") ? true : (stryCov_9fa48("509", "510", "511", "512"), last >= rowCount)} onClick={() => {
            if (stryMutAct_9fa48("513")) {
              {}
            } else {
              stryCov_9fa48("513");
              onPage(stryMutAct_9fa48("515") ? page - 1 : (stryCov_9fa48("515"), page + 1));
            }
          }} sx={{
            textTransform: "none",
            borderColor: "divider"
          }}>
            Next page
          </Button>
        </Box>
      </Box>
    </Box>;
  }
}