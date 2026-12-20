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
import { SoftAlert } from "./SoftAlert";
import AlertTitle from "@mui/material/AlertTitle";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import { BarChart } from "@mui/x-charts/BarChart";
import { ChartsReferenceLine } from "@mui/x-charts/ChartsReferenceLine";
import { eachDay, isMonday, longDate, shortDate, type DailyTotals } from "../lib/reviewEntries";
const hidden = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  m: 0,
  p: 0,
  listStyle: "none"
} as const;

/** The card of hours per day, with public holidays marked; holidays are optional extras. */
export function DailyTotalsChart({
  data,
  prefix
}: {
  data: DailyTotals;
  prefix?: string;
}) {
  if (stryMutAct_9fa48("346")) {
    {}
  } else {
    stryCov_9fa48("346");
    const theme = useTheme();
    const days = eachDay(data.from, data.to);
    const hours = new Map(data.totals.map(stryMutAct_9fa48("347") ? () => undefined : (stryCov_9fa48("347"), t => stryMutAct_9fa48("348") ? [] : (stryCov_9fa48("348"), [t.date, t.totalHours]))));
    const holidays = stryMutAct_9fa48("349") ? data.holidays : (stryCov_9fa48("349"), data.holidays.filter(stryMutAct_9fa48("350") ? () => undefined : (stryCov_9fa48("350"), h => stryMutAct_9fa48("353") ? h.date >= data.from || h.date <= data.to : stryMutAct_9fa48("352") ? false : stryMutAct_9fa48("351") ? true : (stryCov_9fa48("351", "352", "353"), (stryMutAct_9fa48("356") ? h.date < data.from : stryMutAct_9fa48("355") ? h.date > data.from : stryMutAct_9fa48("354") ? true : (stryCov_9fa48("354", "355", "356"), h.date >= data.from)) && (stryMutAct_9fa48("359") ? h.date > data.to : stryMutAct_9fa48("358") ? h.date < data.to : stryMutAct_9fa48("357") ? true : (stryCov_9fa48("357", "358", "359"), h.date <= data.to))))));
    return <Box component="section" aria-labelledby="chart-title" sx={{
      bgcolor: "background.paper",
      border: 1,
      borderColor: "divider",
      borderRadius: 1,
      p: 2
    }}>
      <Box sx={{
        display: "flex",
        flexDirection: {
          xs: "column",
          md: "row"
        },
        alignItems: {
          md: "center"
        },
        gap: {
          xs: 1,
          md: 1.5
        },
        mb: 1.5
      }}>
        <Box sx={{
          flex: 1
        }}>
          <Typography id="chart-title" variant="h3" component="h2" sx={{
            fontSize: 16,
            fontWeight: 600,
            width: "fit-content"
          }}>
            Your hours per day
          </Typography>
          <Typography variant="caption" sx={{
            color: "text.secondary"
          }}>
            {prefix}
            {shortDate(data.from)} – {shortDate(data.to)} {stryMutAct_9fa48("376") ? data.to : (stryCov_9fa48("376"), data.to.slice(0, 4))}
          </Typography>
        </Box>
        <Box sx={{
          display: "flex",
          gap: 2,
          fontSize: 12,
          color: "text.secondary"
        }}>
          <Box component="span" sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75
          }}>
            <Box component="i" sx={{
              width: 10,
              height: 10,
              borderRadius: "2px",
              bgcolor: "primary.main"
            }} />
            Hours
          </Box>
          {stryMutAct_9fa48("388") ? data.holidaysAvailable || <Box component="span" sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75
          }}>
              <Box component="i" sx={{
              width: 4,
              height: 10,
              bgcolor: "secondary.main"
            }} />
              Public holiday ({data.country})
            </Box> : stryMutAct_9fa48("387") ? false : stryMutAct_9fa48("386") ? true : (stryCov_9fa48("386", "387", "388"), data.holidaysAvailable && <Box component="span" sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75
          }}>
              <Box component="i" sx={{
              width: 4,
              height: 10,
              bgcolor: "secondary.main"
            }} />
              Public holiday ({data.country})
            </Box>)}
        </Box>
      </Box>
      {stryMutAct_9fa48("396") ? !data.holidaysAvailable || <SoftAlert severity="info" sx={{
        mb: 1.5
      }}>
          <AlertTitle>Public holidays couldn’t be loaded</AlertTitle>
          Your hours are shown, but holidays aren’t marked this time. They’ll appear the next time
          the page loads.
        </SoftAlert> : stryMutAct_9fa48("395") ? false : stryMutAct_9fa48("394") ? true : (stryCov_9fa48("394", "395", "396"), (stryMutAct_9fa48("397") ? data.holidaysAvailable : (stryCov_9fa48("397"), !data.holidaysAvailable)) && <SoftAlert severity="info" sx={{
        mb: 1.5
      }}>
          <AlertTitle>Public holidays couldn’t be loaded</AlertTitle>
          Your hours are shown, but holidays aren’t marked this time. They’ll appear the next time
          the page loads.
        </SoftAlert>)}
      <Box data-testid="daily-totals-chart" sx={{
        position: "relative"
      }}>
        <BarChart height={220} xAxis={stryMutAct_9fa48("401") ? [] : (stryCov_9fa48("401"), [stryMutAct_9fa48("402") ? {} : (stryCov_9fa48("402"), {
          scaleType: stryMutAct_9fa48("403") ? "" : (stryCov_9fa48("403"), "band"),
          data: days,
          valueFormatter: stryMutAct_9fa48("404") ? () => undefined : (stryCov_9fa48("404"), (d: string) => shortDate(d)),
          tickInterval: stryMutAct_9fa48("405") ? () => undefined : (stryCov_9fa48("405"), (d: string) => isMonday(d))
        })])} yAxis={stryMutAct_9fa48("406") ? [] : (stryCov_9fa48("406"), [stryMutAct_9fa48("407") ? {} : (stryCov_9fa48("407"), {
          min: 0
        })])} series={stryMutAct_9fa48("408") ? [] : (stryCov_9fa48("408"), [stryMutAct_9fa48("409") ? {} : (stryCov_9fa48("409"), {
          data: days.map(stryMutAct_9fa48("410") ? () => undefined : (stryCov_9fa48("410"), d => stryMutAct_9fa48("411") ? hours.get(d) && 0 : (stryCov_9fa48("411"), hours.get(d) ?? 0))),
          color: theme.palette.primary.main,
          label: stryMutAct_9fa48("412") ? "" : (stryCov_9fa48("412"), "Hours"),
          valueFormatter: stryMutAct_9fa48("413") ? () => undefined : (stryCov_9fa48("413"), v => stryMutAct_9fa48("414") ? `` : (stryCov_9fa48("414"), `${String(v)} h`))
        })])} hideLegend grid={stryMutAct_9fa48("415") ? {} : (stryCov_9fa48("415"), {
          horizontal: stryMutAct_9fa48("416") ? false : (stryCov_9fa48("416"), true)
        })}>
          {holidays.map(stryMutAct_9fa48("417") ? () => undefined : (stryCov_9fa48("417"), h => <ChartsReferenceLine key={h.date} x={h.date} label={stryMutAct_9fa48("418") ? `` : (stryCov_9fa48("418"), `${h.name} · ${shortDate(h.date)}`)} lineStyle={stryMutAct_9fa48("419") ? {} : (stryCov_9fa48("419"), {
            stroke: theme.palette.secondary.main,
            strokeDasharray: stryMutAct_9fa48("420") ? "" : (stryCov_9fa48("420"), "3 3")
          })} labelAlign="start" labelStyle={stryMutAct_9fa48("421") ? {} : (stryCov_9fa48("421"), {
            fill: theme.palette.secondary.dark,
            fontSize: 11,
            fontWeight: 600
          })} />))}
        </BarChart>
        <Box component="ul" aria-label="Hours per day, as a list" sx={hidden}>
          {data.totals.map(stryMutAct_9fa48("422") ? () => undefined : (stryCov_9fa48("422"), t => <li key={t.date} data-testid="daily-total" data-date={t.date} data-hours={t.totalHours}>
              {longDate(t.date)}: {t.totalHours} hours
            </li>))}
          {holidays.map(stryMutAct_9fa48("423") ? () => undefined : (stryCov_9fa48("423"), h => <li key={h.date} data-testid="holiday-marker" data-date={h.date}>
              {longDate(h.date)}: public holiday, {h.name}
            </li>))}
        </Box>
      </Box>
    </Box>;
  }
}