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
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { SoftAlert } from "../components/SoftAlert";
import { useMe } from "../auth/useMe";
import { DailyTotalsChart } from "../components/DailyTotalsChart";
import { EntriesList } from "../components/EntriesList";
import { EntriesTable } from "../components/EntriesTable";
import { LockIcon, PlusIcon } from "../components/icons";
import { LockWeekDialog } from "../components/LockWeekDialog";
import { PageHeader } from "../components/PageHeader";
import { EmptyFrame, ErrorFrame, LoadingFrame } from "../components/StateFrames";
import { addDays, fetchDailyTotals, fetchEntries, longDate, type LockedWeek, type SortDirection, type SortField } from "../lib/reviewEntries";
function RecordButton({
  primary = stryMutAct_9fa48("1658") ? false : (stryCov_9fa48("1658"), true)
}: {
  primary?: boolean;
}) {
  if (stryMutAct_9fa48("1659")) {
    {}
  } else {
    stryCov_9fa48("1659");
    return <Button component={RouterLink} to="/record-time-entry" variant={primary ? stryMutAct_9fa48("1660") ? "" : (stryCov_9fa48("1660"), "contained") : stryMutAct_9fa48("1661") ? "" : (stryCov_9fa48("1661"), "outlined")} color={primary ? stryMutAct_9fa48("1662") ? "" : (stryCov_9fa48("1662"), "primary") : stryMutAct_9fa48("1663") ? "" : (stryCov_9fa48("1663"), "inherit")} startIcon={<PlusIcon sx={{
      fontSize: 16
    }} />} sx={stryMutAct_9fa48("1665") ? {} : (stryCov_9fa48("1665"), {
      textTransform: "none",
      ...(primary ? {} : {
        borderColor: "divider"
      })
    })}>
      Record a time entry
    </Button>;
  }
}
const card = {
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  borderRadius: 1,
  p: 2
} as const;

/** The review page: hours per day with holidays, the entries table, and an Admin's week lock. */
export function ReviewEntriesPage() {
  if (stryMutAct_9fa48("1669")) {
    {}
  } else {
    stryCov_9fa48("1669");
    const isAdmin = stryMutAct_9fa48("1672") ? useMe()?.roles.includes("Admin") !== true : stryMutAct_9fa48("1671") ? false : stryMutAct_9fa48("1670") ? true : (stryCov_9fa48("1670", "1671", "1672"), (stryMutAct_9fa48("1673") ? useMe().roles.includes("Admin") : (stryCov_9fa48("1673"), useMe()?.roles.includes(stryMutAct_9fa48("1674") ? "" : (stryCov_9fa48("1674"), "Admin")))) === (stryMutAct_9fa48("1675") ? false : (stryCov_9fa48("1675"), true)));
    const [everyone, setEveryone] = useState(stryMutAct_9fa48("1676") ? true : (stryCov_9fa48("1676"), false));
    const [field, setField] = useState<SortField>(stryMutAct_9fa48("1677") ? "" : (stryCov_9fa48("1677"), "entryDate"));
    const [direction, setDirection] = useState<SortDirection>(stryMutAct_9fa48("1678") ? "" : (stryCov_9fa48("1678"), "desc"));
    const [paging, setPaging] = useState(stryMutAct_9fa48("1679") ? {} : (stryCov_9fa48("1679"), {
      page: 0,
      pageSize: 20
    }));
    const [lockOpen, setLockOpen] = useState(stryMutAct_9fa48("1680") ? true : (stryCov_9fa48("1680"), false));
    const [locked, setLocked] = useState<LockedWeek | null>(null);
    const scopeAll = stryMutAct_9fa48("1683") ? isAdmin || everyone : stryMutAct_9fa48("1682") ? false : stryMutAct_9fa48("1681") ? true : (stryCov_9fa48("1681", "1682", "1683"), isAdmin && everyone);
    const entries = useQuery(stryMutAct_9fa48("1684") ? {} : (stryCov_9fa48("1684"), {
      queryKey: stryMutAct_9fa48("1685") ? [] : (stryCov_9fa48("1685"), [stryMutAct_9fa48("1686") ? "" : (stryCov_9fa48("1686"), "entries"), scopeAll, paging, field, direction]),
      queryFn: stryMutAct_9fa48("1687") ? () => undefined : (stryCov_9fa48("1687"), () => fetchEntries(stryMutAct_9fa48("1688") ? {} : (stryCov_9fa48("1688"), {
        everyone: scopeAll,
        page: paging.page,
        size: paging.pageSize,
        field,
        direction
      }))),
      placeholderData: keepPreviousData,
      retry: stryMutAct_9fa48("1689") ? true : (stryCov_9fa48("1689"), false)
    }));
    // A narrow screen shows the last two weeks; a wide one the server's default of 31 days.
    const narrow = useMediaQuery(useTheme().breakpoints.down(stryMutAct_9fa48("1690") ? "" : (stryCov_9fa48("1690"), "md")));
    const [range] = useState(() => {
      if (stryMutAct_9fa48("1691")) {
        {}
      } else {
        stryCov_9fa48("1691");
        const to = stryMutAct_9fa48("1692") ? new Date().toISOString() : (stryCov_9fa48("1692"), new Date().toISOString().slice(0, 10));
        return stryMutAct_9fa48("1693") ? {} : (stryCov_9fa48("1693"), {
          from: addDays(to, stryMutAct_9fa48("1694") ? +13 : (stryCov_9fa48("1694"), -13)),
          to
        });
      }
    });
    const totals = useQuery(stryMutAct_9fa48("1695") ? {} : (stryCov_9fa48("1695"), {
      queryKey: stryMutAct_9fa48("1696") ? [] : (stryCov_9fa48("1696"), [stryMutAct_9fa48("1697") ? "" : (stryCov_9fa48("1697"), "daily-totals"), narrow]),
      queryFn: stryMutAct_9fa48("1698") ? () => undefined : (stryCov_9fa48("1698"), () => fetchDailyTotals(narrow ? range : undefined)),
      retry: stryMutAct_9fa48("1699") ? true : (stryCov_9fa48("1699"), false)
    }));
    const failed = stryMutAct_9fa48("1702") ? entries.isError && totals.isError : stryMutAct_9fa48("1701") ? false : stryMutAct_9fa48("1700") ? true : (stryCov_9fa48("1700", "1701", "1702"), entries.isError || totals.isError);
    const loading = stryMutAct_9fa48("1705") ? entries.isPending && totals.isPending : stryMutAct_9fa48("1704") ? false : stryMutAct_9fa48("1703") ? true : (stryCov_9fa48("1703", "1704", "1705"), entries.isPending || totals.isPending);
    const isEmpty = stryMutAct_9fa48("1708") ? !scopeAll && entries.isSuccess || entries.data.totalElements === 0 : stryMutAct_9fa48("1707") ? false : stryMutAct_9fa48("1706") ? true : (stryCov_9fa48("1706", "1707", "1708"), (stryMutAct_9fa48("1710") ? !scopeAll || entries.isSuccess : stryMutAct_9fa48("1709") ? true : (stryCov_9fa48("1709", "1710"), (stryMutAct_9fa48("1711") ? scopeAll : (stryCov_9fa48("1711"), !scopeAll)) && entries.isSuccess)) && (stryMutAct_9fa48("1713") ? entries.data.totalElements !== 0 : stryMutAct_9fa48("1712") ? true : (stryCov_9fa48("1712", "1713"), entries.data.totalElements === 0)));
    return <>
      <PageHeader crumbs={stryMutAct_9fa48("1714") ? true : (stryCov_9fa48("1714"), false)} title="Review entries" description={isAdmin ? narrow ? stryMutAct_9fa48("1715") ? "" : (stryCov_9fa48("1715"), "Your hours per day, and entries for you or everyone.") : stryMutAct_9fa48("1716") ? "" : (stryCov_9fa48("1716"), "Your hours per day, and the entries table for you or for everyone.") : narrow ? stryMutAct_9fa48("1717") ? "" : (stryCov_9fa48("1717"), "Your entries, newest first, and your hours per day.") : stryMutAct_9fa48("1718") ? "" : (stryCov_9fa48("1718"), "Your entries, newest first, and your total hours per day.")} action={(stryMutAct_9fa48("1721") ? isEmpty && failed : stryMutAct_9fa48("1720") ? false : stryMutAct_9fa48("1719") ? true : (stryCov_9fa48("1719", "1720", "1721"), isEmpty || failed)) ? undefined : isAdmin ? <Box sx={{
        display: "flex",
        gap: 1,
        flexDirection: {
          xs: "column",
          md: "row"
        }
      }}>
              <RecordButton primary={stryMutAct_9fa48("1727") ? true : (stryCov_9fa48("1727"), false)} />
              <Button variant="contained" startIcon={<LockIcon sx={{
          fontSize: 16
        }} />} onClick={() => {
          if (stryMutAct_9fa48("1729")) {
            {}
          } else {
            stryCov_9fa48("1729");
            setLockOpen(stryMutAct_9fa48("1731") ? false : (stryCov_9fa48("1731"), true));
          }
        }} sx={{
          textTransform: "none"
        }}>
                Lock a week
              </Button>
            </Box> : <RecordButton />} />
      {stryMutAct_9fa48("1736") ? locked !== null || <SoftAlert severity="success" sx={{
        mb: 2
      }}>
          <Typography sx={{
          fontWeight: 600
        }}>
            Week of {longDate(locked.weekStart).slice(0, -5)} – {longDate(locked.weekEnd)} is locked
          </Typography>
          Saves and changes dated in that week are now refused for everyone.
        </SoftAlert> : stryMutAct_9fa48("1735") ? false : stryMutAct_9fa48("1734") ? true : (stryCov_9fa48("1734", "1735", "1736"), (stryMutAct_9fa48("1738") ? locked === null : stryMutAct_9fa48("1737") ? true : (stryCov_9fa48("1737", "1738"), locked !== null)) && <SoftAlert severity="success" sx={{
        mb: 2
      }}>
          <Typography sx={{
          fontWeight: 600
        }}>
            Week of {stryMutAct_9fa48("1741") ? longDate(locked.weekStart) : (stryCov_9fa48("1741"), longDate(locked.weekStart).slice(0, stryMutAct_9fa48("1742") ? +5 : (stryCov_9fa48("1742"), -5)))} – {longDate(locked.weekEnd)} is locked
          </Typography>
          Saves and changes dated in that week are now refused for everyone.
        </SoftAlert>)}
      {stryMutAct_9fa48("1745") ? failed || <ErrorFrame title="We couldn't load your entries" hint="The server didn't respond in time. Your saved entries are safe — try again in a moment." onRetry={() => {
        void entries.refetch();
        void totals.refetch();
      }} retrying={entries.isRefetching || totals.isRefetching} /> : stryMutAct_9fa48("1744") ? false : stryMutAct_9fa48("1743") ? true : (stryCov_9fa48("1743", "1744", "1745"), failed && <ErrorFrame title="We couldn't load your entries" hint="The server didn't respond in time. Your saved entries are safe — try again in a moment." onRetry={() => {
        if (stryMutAct_9fa48("1746")) {
          {}
        } else {
          stryCov_9fa48("1746");
          void entries.refetch();
          void totals.refetch();
        }
      }} retrying={stryMutAct_9fa48("1749") ? entries.isRefetching && totals.isRefetching : stryMutAct_9fa48("1748") ? false : stryMutAct_9fa48("1747") ? true : (stryCov_9fa48("1747", "1748", "1749"), entries.isRefetching || totals.isRefetching)} />)}
      {stryMutAct_9fa48("1752") ? !failed && loading || <LoadingFrame label="Loading your entries" /> : stryMutAct_9fa48("1751") ? false : stryMutAct_9fa48("1750") ? true : (stryCov_9fa48("1750", "1751", "1752"), (stryMutAct_9fa48("1754") ? !failed || loading : stryMutAct_9fa48("1753") ? true : (stryCov_9fa48("1753", "1754"), (stryMutAct_9fa48("1755") ? failed : (stryCov_9fa48("1755"), !failed)) && loading)) && <LoadingFrame label="Loading your entries" />)}
      {stryMutAct_9fa48("1758") ? !failed && isEmpty || (narrow ? <EmptyFrame title="No entries yet" hint="Record the hours you worked on a date and they’ll appear here, newest first, with your hours per day." action={<RecordButton />} /> : <EntriesTable rows={[]} rowCount={0} everyone={false} loading={false} field={field} direction={direction} paging={{
        page: 0,
        pageSize: paging.pageSize
      }} onSort={() => undefined} onPaging={() => undefined} empty={<EmptyFrame title="No entries yet" hint="Record the hours you worked on a date and they’ll appear here, newest first, with your hours per day." action={<RecordButton />} />} />) : stryMutAct_9fa48("1757") ? false : stryMutAct_9fa48("1756") ? true : (stryCov_9fa48("1756", "1757", "1758"), (stryMutAct_9fa48("1760") ? !failed || isEmpty : stryMutAct_9fa48("1759") ? true : (stryCov_9fa48("1759", "1760"), (stryMutAct_9fa48("1761") ? failed : (stryCov_9fa48("1761"), !failed)) && isEmpty)) && (narrow ? <EmptyFrame title="No entries yet" hint="Record the hours you worked on a date and they’ll appear here, newest first, with your hours per day." action={<RecordButton />} /> : <EntriesTable rows={stryMutAct_9fa48("1762") ? ["Stryker was here"] : (stryCov_9fa48("1762"), [])} rowCount={0} everyone={stryMutAct_9fa48("1763") ? true : (stryCov_9fa48("1763"), false)} loading={stryMutAct_9fa48("1764") ? true : (stryCov_9fa48("1764"), false)} field={field} direction={direction} paging={stryMutAct_9fa48("1765") ? {} : (stryCov_9fa48("1765"), {
        page: 0,
        pageSize: paging.pageSize
      })} onSort={() => undefined} onPaging={() => undefined} empty={<EmptyFrame title="No entries yet" hint="Record the hours you worked on a date and they’ll appear here, newest first, with your hours per day." action={<RecordButton />} />} />))}
      {stryMutAct_9fa48("1768") ? !failed && !loading && !isEmpty && totals.isSuccess && entries.isSuccess || <>
          <DailyTotalsChart data={totals.data} prefix={narrow ? "Last 2 weeks · " : undefined} />
          <Box component="section" aria-labelledby="entries-title" sx={{
          ...card,
          mt: 2,
          pb: 1.5
        }}>
            <Box sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            mb: 1.5
          }}>
              <Box sx={{
              flex: 1
            }}>
                <Typography id="entries-title" variant="h3" component="h2" sx={{
                fontSize: 16,
                fontWeight: 600,
                width: "fit-content"
              }}>
                  {scopeAll ? "Everyone's entries" : "Your entries"}
                </Typography>
                <Typography variant="caption" sx={{
                color: "text.secondary"
              }}>
                  {scopeAll ? "All users · newest first" : "Newest first"} ·{" "}
                  {narrow ? "use Sort to reorder" : "select a column to sort"}
                </Typography>
              </Box>
              {isAdmin && <FormControlLabel label="Everyone's entries" sx={{
              m: 0,
              "& .MuiFormControlLabel-label": {
                fontWeight: 600,
                fontSize: 14
              }
            }} control={<Switch checked={everyone} onChange={e => {
              setEveryone(e.target.checked);
              setPaging(p => ({
                ...p,
                page: 0
              }));
            }} />} />}
            </Box>
            {narrow ? <EntriesList rows={entries.data.content} rowCount={entries.data.totalElements} everyone={scopeAll} field={field} direction={direction} page={paging.page} pageSize={paging.pageSize} onSort={(f, d) => {
            setField(f);
            setDirection(d);
          }} onPage={page => {
            setPaging(p => ({
              ...p,
              page
            }));
          }} /> : <EntriesTable rows={entries.data.content} rowCount={entries.data.totalElements} everyone={scopeAll} loading={entries.isFetching} field={field} direction={direction} paging={{
            page: paging.page,
            pageSize: paging.pageSize
          }} onSort={(f, d) => {
            setField(f);
            setDirection(d);
          }} onPaging={m => {
            setPaging({
              page: m.page,
              pageSize: m.pageSize
            });
          }} />}
          </Box>
          {isAdmin && <SoftAlert severity="info" sx={{
          mt: 2
        }}>
              Weeks run Monday to Sunday. <b>Lock a week</b> stops anyone adding or changing entries
              dated in it.
            </SoftAlert>}
        </> : stryMutAct_9fa48("1767") ? false : stryMutAct_9fa48("1766") ? true : (stryCov_9fa48("1766", "1767", "1768"), (stryMutAct_9fa48("1770") ? !failed && !loading && !isEmpty && totals.isSuccess || entries.isSuccess : stryMutAct_9fa48("1769") ? true : (stryCov_9fa48("1769", "1770"), (stryMutAct_9fa48("1772") ? !failed && !loading && !isEmpty || totals.isSuccess : stryMutAct_9fa48("1771") ? true : (stryCov_9fa48("1771", "1772"), (stryMutAct_9fa48("1774") ? !failed && !loading || !isEmpty : stryMutAct_9fa48("1773") ? true : (stryCov_9fa48("1773", "1774"), (stryMutAct_9fa48("1776") ? !failed || !loading : stryMutAct_9fa48("1775") ? true : (stryCov_9fa48("1775", "1776"), (stryMutAct_9fa48("1777") ? failed : (stryCov_9fa48("1777"), !failed)) && (stryMutAct_9fa48("1778") ? loading : (stryCov_9fa48("1778"), !loading)))) && (stryMutAct_9fa48("1779") ? isEmpty : (stryCov_9fa48("1779"), !isEmpty)))) && totals.isSuccess)) && entries.isSuccess)) && <>
          <DailyTotalsChart data={totals.data} prefix={narrow ? stryMutAct_9fa48("1780") ? "" : (stryCov_9fa48("1780"), "Last 2 weeks · ") : undefined} />
          <Box component="section" aria-labelledby="entries-title" sx={stryMutAct_9fa48("1781") ? {} : (stryCov_9fa48("1781"), {
          ...card,
          mt: 2,
          pb: 1.5
        })}>
            <Box sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            mb: 1.5
          }}>
              <Box sx={{
              flex: 1
            }}>
                <Typography id="entries-title" variant="h3" component="h2" sx={{
                fontSize: 16,
                fontWeight: 600,
                width: "fit-content"
              }}>
                  {scopeAll ? stryMutAct_9fa48("1788") ? "" : (stryCov_9fa48("1788"), "Everyone's entries") : stryMutAct_9fa48("1789") ? "" : (stryCov_9fa48("1789"), "Your entries")}
                </Typography>
                <Typography variant="caption" sx={{
                color: "text.secondary"
              }}>
                  {scopeAll ? stryMutAct_9fa48("1792") ? "" : (stryCov_9fa48("1792"), "All users · newest first") : stryMutAct_9fa48("1793") ? "" : (stryCov_9fa48("1793"), "Newest first")} ·{stryMutAct_9fa48("1794") ? "" : (stryCov_9fa48("1794"), " ")}
                  {narrow ? stryMutAct_9fa48("1795") ? "" : (stryCov_9fa48("1795"), "use Sort to reorder") : stryMutAct_9fa48("1796") ? "" : (stryCov_9fa48("1796"), "select a column to sort")}
                </Typography>
              </Box>
              {stryMutAct_9fa48("1799") ? isAdmin || <FormControlLabel label="Everyone's entries" sx={{
              m: 0,
              "& .MuiFormControlLabel-label": {
                fontWeight: 600,
                fontSize: 14
              }
            }} control={<Switch checked={everyone} onChange={e => {
              setEveryone(e.target.checked);
              setPaging(p => ({
                ...p,
                page: 0
              }));
            }} />} /> : stryMutAct_9fa48("1798") ? false : stryMutAct_9fa48("1797") ? true : (stryCov_9fa48("1797", "1798", "1799"), isAdmin && <FormControlLabel label="Everyone's entries" sx={{
              m: 0,
              "& .MuiFormControlLabel-label": {
                fontWeight: 600,
                fontSize: 14
              }
            }} control={<Switch checked={everyone} onChange={e => {
              if (stryMutAct_9fa48("1802")) {
                {}
              } else {
                stryCov_9fa48("1802");
                if (stryMutAct_9fa48("1803")) {
                  ;
                } else {
                  stryCov_9fa48("1803");
                  setEveryone(e.target.checked);
                }
                setPaging(stryMutAct_9fa48("1805") ? () => undefined : (stryCov_9fa48("1805"), p => stryMutAct_9fa48("1806") ? {} : (stryCov_9fa48("1806"), {
                  ...p,
                  page: 0
                })));
              }
            }} />} />)}
            </Box>
            {narrow ? <EntriesList rows={entries.data.content} rowCount={entries.data.totalElements} everyone={scopeAll} field={field} direction={direction} page={paging.page} pageSize={paging.pageSize} onSort={(f, d) => {
            if (stryMutAct_9fa48("1807")) {
              {}
            } else {
              stryCov_9fa48("1807");
              if (stryMutAct_9fa48("1808")) {
                ;
              } else {
                stryCov_9fa48("1808");
                setField(f);
              }
              if (stryMutAct_9fa48("1809")) {
                ;
              } else {
                stryCov_9fa48("1809");
                setDirection(d);
              }
            }
          }} onPage={page => {
            if (stryMutAct_9fa48("1810")) {
              {}
            } else {
              stryCov_9fa48("1810");
              setPaging(stryMutAct_9fa48("1812") ? () => undefined : (stryCov_9fa48("1812"), p => stryMutAct_9fa48("1813") ? {} : (stryCov_9fa48("1813"), {
                ...p,
                page
              })));
            }
          }} /> : <EntriesTable rows={entries.data.content} rowCount={entries.data.totalElements} everyone={scopeAll} loading={entries.isFetching} field={field} direction={direction} paging={stryMutAct_9fa48("1814") ? {} : (stryCov_9fa48("1814"), {
            page: paging.page,
            pageSize: paging.pageSize
          })} onSort={(f, d) => {
            if (stryMutAct_9fa48("1815")) {
              {}
            } else {
              stryCov_9fa48("1815");
              if (stryMutAct_9fa48("1816")) {
                ;
              } else {
                stryCov_9fa48("1816");
                setField(f);
              }
              if (stryMutAct_9fa48("1817")) {
                ;
              } else {
                stryCov_9fa48("1817");
                setDirection(d);
              }
            }
          }} onPaging={m => {
            if (stryMutAct_9fa48("1818")) {
              {}
            } else {
              stryCov_9fa48("1818");
              setPaging(stryMutAct_9fa48("1820") ? {} : (stryCov_9fa48("1820"), {
                page: m.page,
                pageSize: m.pageSize
              }));
            }
          }} />}
          </Box>
          {stryMutAct_9fa48("1823") ? isAdmin || <SoftAlert severity="info" sx={{
          mt: 2
        }}>
              Weeks run Monday to Sunday. <b>Lock a week</b> stops anyone adding or changing entries
              dated in it.
            </SoftAlert> : stryMutAct_9fa48("1822") ? false : stryMutAct_9fa48("1821") ? true : (stryCov_9fa48("1821", "1822", "1823"), isAdmin && <SoftAlert severity="info" sx={{
          mt: 2
        }}>
              Weeks run Monday to Sunday. <b>Lock a week</b> stops anyone adding or changing entries
              dated in it.
            </SoftAlert>)}
        </>)}
      {stryMutAct_9fa48("1827") ? isAdmin || <LockWeekDialog open={lockOpen} onClose={() => {
        setLockOpen(false);
      }} onLocked={week => {
        setLocked(week);
        setLockOpen(false);
      }} /> : stryMutAct_9fa48("1826") ? false : stryMutAct_9fa48("1825") ? true : (stryCov_9fa48("1825", "1826", "1827"), isAdmin && <LockWeekDialog open={lockOpen} onClose={() => {
        if (stryMutAct_9fa48("1828")) {
          {}
        } else {
          stryCov_9fa48("1828");
          setLockOpen(stryMutAct_9fa48("1830") ? true : (stryCov_9fa48("1830"), false));
        }
      }} onLocked={week => {
        if (stryMutAct_9fa48("1831")) {
          {}
        } else {
          stryCov_9fa48("1831");
          if (stryMutAct_9fa48("1832")) {
            ;
          } else {
            stryCov_9fa48("1832");
            setLocked(week);
          }
          setLockOpen(stryMutAct_9fa48("1834") ? true : (stryCov_9fa48("1834"), false));
        }
      }} />)}
    </>;
  }
}