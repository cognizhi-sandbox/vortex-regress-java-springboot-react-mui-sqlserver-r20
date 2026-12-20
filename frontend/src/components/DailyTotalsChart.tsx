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
  listStyle: "none",
} as const;

/** The card of hours per day, with public holidays marked; holidays are optional extras. */
export function DailyTotalsChart({ data, prefix }: { data: DailyTotals; prefix?: string }) {
  const theme = useTheme();
  const days = eachDay(data.from, data.to);
  const hours = new Map(data.totals.map((t) => [t.date, t.totalHours]));
  const holidays = data.holidays.filter((h) => h.date >= data.from && h.date <= data.to);
  return (
    <Box
      component="section"
      aria-labelledby="chart-title"
      sx={{
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        borderRadius: 1,
        p: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { md: "center" },
          gap: { xs: 1, md: 1.5 },
          mb: 1.5,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Typography
            id="chart-title"
            variant="h3"
            component="h2"
            sx={{ fontSize: 16, fontWeight: 600, width: "fit-content" }}
          >
            Your hours per day
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            {prefix}
            {shortDate(data.from)} – {shortDate(data.to)} {data.to.slice(0, 4)}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 2, fontSize: 12, color: "text.secondary" }}>
          <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
            <Box
              component="i"
              sx={{ width: 10, height: 10, borderRadius: "2px", bgcolor: "primary.main" }}
            />
            Hours
          </Box>
          {data.holidaysAvailable && (
            <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
              <Box component="i" sx={{ width: 4, height: 10, bgcolor: "secondary.main" }} />
              Public holiday ({data.country})
            </Box>
          )}
        </Box>
      </Box>
      {!data.holidaysAvailable && (
        <SoftAlert severity="info" sx={{ mb: 1.5 }}>
          <AlertTitle>Public holidays couldn’t be loaded</AlertTitle>
          Your hours are shown, but holidays aren’t marked this time. They’ll appear the next time
          the page loads.
        </SoftAlert>
      )}
      <Box data-testid="daily-totals-chart" sx={{ position: "relative" }}>
        <BarChart
          height={220}
          xAxis={[
            {
              scaleType: "band",
              data: days,
              valueFormatter: (d: string) => shortDate(d),
              tickInterval: (d: string) => isMonday(d),
            },
          ]}
          yAxis={[{ min: 0 }]}
          series={[
            {
              data: days.map((d) => hours.get(d) ?? 0),
              color: theme.palette.primary.main,
              label: "Hours",
              valueFormatter: (v) => `${String(v)} h`,
            },
          ]}
          hideLegend
          grid={{ horizontal: true }}
        >
          {holidays.map((h) => (
            <ChartsReferenceLine
              key={h.date}
              x={h.date}
              label={`${h.name} · ${shortDate(h.date)}`}
              lineStyle={{ stroke: theme.palette.secondary.main, strokeDasharray: "3 3" }}
              labelAlign="start"
              labelStyle={{ fill: theme.palette.secondary.dark, fontSize: 11, fontWeight: 600 }}
            />
          ))}
        </BarChart>
        <Box component="ul" aria-label="Hours per day, as a list" sx={hidden}>
          {data.totals.map((t) => (
            <li key={t.date} data-testid="daily-total" data-date={t.date} data-hours={t.totalHours}>
              {longDate(t.date)}: {t.totalHours} hours
            </li>
          ))}
          {holidays.map((h) => (
            <li key={h.date} data-testid="holiday-marker" data-date={h.date}>
              {longDate(h.date)}: public holiday, {h.name}
            </li>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
