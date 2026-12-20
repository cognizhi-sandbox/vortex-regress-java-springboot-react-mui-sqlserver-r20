import Box from "@mui/material/Box";
import type { ReactNode } from "react";
import {
  DataGrid,
  type GridColDef,
  type GridPaginationModel,
  type GridSortModel,
} from "@mui/x-data-grid";

import {
  longDate,
  shortUser,
  type Entry,
  type SortDirection,
  type SortField,
} from "../lib/reviewEntries";

const mono = {
  fontFamily: "ui-monospace, 'SF Mono', 'Cascadia Mono', Consolas, monospace",
  fontSize: 13,
};

/** The entries as a Data Grid whose paging and sorting the server does. */
export function EntriesTable({
  rows,
  rowCount,
  everyone,
  loading,
  field,
  direction,
  paging,
  onSort,
  onPaging,
  empty,
}: {
  rows: Entry[];
  rowCount: number;
  everyone: boolean;
  loading: boolean;
  field: SortField;
  direction: SortDirection;
  paging: GridPaginationModel;
  onSort: (field: SortField, direction: SortDirection) => void;
  onPaging: (model: GridPaginationModel) => void;
  /** Shown in place of the rows (and the column headers) when the user has no entries. */
  empty?: ReactNode;
}) {
  const columns: GridColDef<Entry>[] = [
    ...(everyone
      ? [
          {
            field: "userId",
            headerName: "User ID",
            width: 170,
            sortable: false,
            renderCell: (p) => (
              <Box component="span" title={p.row.userId} sx={mono}>
                {shortUser(p.row.userId)}
              </Box>
            ),
          } satisfies GridColDef<Entry>,
        ]
      : []),
    {
      field: "entryDate",
      headerName: "Date",
      width: 190,
      valueGetter: (_v, row) => row.date,
      renderCell: (p) => (
        <Box component="span" sx={mono}>
          {longDate(p.row.date)}
        </Box>
      ),
    },
    {
      field: "hours",
      headerName: "Hours",
      type: "number",
      width: 120,
      renderCell: (p) => (
        <Box component="span" sx={mono}>
          {p.row.hours.toFixed(2)} h
        </Box>
      ),
    },
    { field: "note", headerName: "Note", flex: 1, minWidth: 200, sortable: false },
  ];
  const sortModel: GridSortModel = [{ field, sort: direction }];
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      loading={loading}
      rowCount={rowCount}
      paginationMode="server"
      sortingMode="server"
      paginationModel={paging}
      onPaginationModelChange={onPaging}
      pageSizeOptions={[10, 20, 50, 100]}
      sortModel={sortModel}
      sortingOrder={["asc", "desc"]}
      onSortModelChange={(model) => {
        const next = model[0];
        if (next !== undefined && (next.field === "entryDate" || next.field === "hours")) {
          onSort(next.field, next.sort === "asc" ? "asc" : "desc");
        }
      }}
      disableColumnMenu
      disableRowSelectionOnClick
      disableVirtualization
      autoHeight
      columnHeaderHeight={empty === undefined ? 40 : 0}
      hideFooter={empty !== undefined}
      slots={{ noRowsOverlay: () => empty }}
      rowHeight={40}
      localeText={{
        paginationRowsPerPage: "Rows per page",
        paginationItemAriaLabel: (type) =>
          type === "previous"
            ? "Previous page"
            : type === "next"
              ? "Next page"
              : `Go to ${type} page`,
      }}
      sx={{
        border: 0,
        "--DataGrid-t-header-background-base": (t) => t.palette.background.default,
        "& .MuiDataGrid-columnHeaders": { bgcolor: "background.default" },
        "& .MuiDataGrid-columnHeaderTitle": {
          fontSize: 12,
          fontWeight: 600,
          color: "text.secondary",
        },
        "& .MuiDataGrid-columnHeader--sorted .MuiDataGrid-columnHeaderTitle": {
          color: "text.primary",
        },
        "& .MuiDataGrid-cell": { borderColor: "divider" },
        "& .MuiTablePagination-root, & .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
          { fontSize: 12, color: "text.secondary" },
      }}
    />
  );
}
