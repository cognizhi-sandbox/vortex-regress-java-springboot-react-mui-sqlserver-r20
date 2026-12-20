import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Typography from "@mui/material/Typography";

import {
  longDate,
  shortUser,
  type Entry,
  type SortDirection,
  type SortField,
} from "../lib/reviewEntries";

const OPTIONS: { value: string; label: string }[] = [
  { value: "entryDate,desc", label: "Date, newest first" },
  { value: "entryDate,asc", label: "Date, oldest first" },
  { value: "hours,desc", label: "Hours, most first" },
  { value: "hours,asc", label: "Hours, fewest first" },
];

const mono = { fontFamily: "ui-monospace, 'SF Mono', 'Cascadia Mono', Consolas, monospace" };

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
  onPage,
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
  const first = rowCount === 0 ? 0 : page * pageSize + 1;
  const last = Math.min(rowCount, (page + 1) * pageSize);
  return (
    <Box>
      <Select
        size="small"
        value={`${field},${direction}`}
        onChange={(e) => {
          const [f, d] = e.target.value.split(",");
          onSort(f === "hours" ? "hours" : "entryDate", d === "asc" ? "asc" : "desc");
        }}
        renderValue={(v) => `Sort: ${OPTIONS.find((o) => o.value === v)?.label ?? ""}`}
        inputProps={{ "aria-label": "Sort" }}
        sx={{ mb: 1.5, fontWeight: 500, fontSize: 14, bgcolor: "background.paper" }}
      >
        {OPTIONS.map((o) => (
          <MenuItem key={o.value} value={o.value}>
            {o.label}
          </MenuItem>
        ))}
      </Select>
      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
        {rows.map((e) => (
          <Box
            component="li"
            key={e.id}
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              columnGap: 2,
              py: 1.25,
              borderTop: 1,
              borderColor: "divider",
            }}
          >
            <Typography sx={{ ...mono, fontSize: 13, color: "text.secondary" }}>
              {longDate(e.date)}
              {everyone ? ` · ${shortUser(e.userId)}` : ""}
            </Typography>
            <Typography sx={{ ...mono, fontSize: 14, fontWeight: 600, textAlign: "right" }}>
              {e.hours.toFixed(2)} h
            </Typography>
            <Typography sx={{ gridColumn: "1 / -1", fontSize: 14 }}>{e.note}</Typography>
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pt: 1,
          fontSize: 12,
          color: "text.secondary",
        }}
      >
        <span>
          {first}–{last} of {rowCount}
        </span>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            size="small"
            variant="outlined"
            color="inherit"
            disabled={page === 0}
            onClick={() => {
              onPage(page - 1);
            }}
            sx={{ textTransform: "none", borderColor: "divider" }}
          >
            Previous page
          </Button>
          <Button
            size="small"
            variant="outlined"
            color="inherit"
            disabled={last >= rowCount}
            onClick={() => {
              onPage(page + 1);
            }}
            sx={{ textTransform: "none", borderColor: "divider" }}
          >
            Next page
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
