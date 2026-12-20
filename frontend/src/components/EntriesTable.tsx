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
import type { ReactNode } from "react";
import { DataGrid, type GridColDef, type GridPaginationModel, type GridSortModel } from "@mui/x-data-grid";
import { longDate, shortUser, type Entry, type SortDirection, type SortField } from "../lib/reviewEntries";
const mono = stryMutAct_9fa48("519") ? {} : (stryCov_9fa48("519"), {
  fontFamily: stryMutAct_9fa48("520") ? "" : (stryCov_9fa48("520"), "ui-monospace, 'SF Mono', 'Cascadia Mono', Consolas, monospace"),
  fontSize: 13
});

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
  empty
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
  if (stryMutAct_9fa48("521")) {
    {}
  } else {
    stryCov_9fa48("521");
    const columns: GridColDef<Entry>[] = stryMutAct_9fa48("522") ? [] : (stryCov_9fa48("522"), [...(everyone ? stryMutAct_9fa48("523") ? [] : (stryCov_9fa48("523"), [(stryMutAct_9fa48("524") ? {} : (stryCov_9fa48("524"), {
      field: stryMutAct_9fa48("525") ? "" : (stryCov_9fa48("525"), "userId"),
      headerName: stryMutAct_9fa48("526") ? "" : (stryCov_9fa48("526"), "User ID"),
      width: 170,
      sortable: stryMutAct_9fa48("527") ? true : (stryCov_9fa48("527"), false),
      renderCell: stryMutAct_9fa48("528") ? () => undefined : (stryCov_9fa48("528"), p => <Box component="span" title={p.row.userId} sx={mono}>
                {shortUser(p.row.userId)}
              </Box>)
    })) satisfies GridColDef<Entry>]) : stryMutAct_9fa48("529") ? ["Stryker was here"] : (stryCov_9fa48("529"), [])), stryMutAct_9fa48("530") ? {} : (stryCov_9fa48("530"), {
      field: stryMutAct_9fa48("531") ? "" : (stryCov_9fa48("531"), "entryDate"),
      headerName: stryMutAct_9fa48("532") ? "" : (stryCov_9fa48("532"), "Date"),
      width: 190,
      valueGetter: stryMutAct_9fa48("533") ? () => undefined : (stryCov_9fa48("533"), (_v, row) => row.date),
      renderCell: stryMutAct_9fa48("534") ? () => undefined : (stryCov_9fa48("534"), p => <Box component="span" sx={mono}>
          {longDate(p.row.date)}
        </Box>)
    }), stryMutAct_9fa48("535") ? {} : (stryCov_9fa48("535"), {
      field: stryMutAct_9fa48("536") ? "" : (stryCov_9fa48("536"), "hours"),
      headerName: stryMutAct_9fa48("537") ? "" : (stryCov_9fa48("537"), "Hours"),
      type: stryMutAct_9fa48("538") ? "" : (stryCov_9fa48("538"), "number"),
      width: 120,
      renderCell: stryMutAct_9fa48("539") ? () => undefined : (stryCov_9fa48("539"), p => <Box component="span" sx={mono}>
          {p.row.hours.toFixed(2)} h
        </Box>)
    }), stryMutAct_9fa48("540") ? {} : (stryCov_9fa48("540"), {
      field: stryMutAct_9fa48("541") ? "" : (stryCov_9fa48("541"), "note"),
      headerName: stryMutAct_9fa48("542") ? "" : (stryCov_9fa48("542"), "Note"),
      flex: 1,
      minWidth: 200,
      sortable: stryMutAct_9fa48("543") ? true : (stryCov_9fa48("543"), false)
    })]);
    const sortModel: GridSortModel = stryMutAct_9fa48("544") ? [] : (stryCov_9fa48("544"), [stryMutAct_9fa48("545") ? {} : (stryCov_9fa48("545"), {
      field,
      sort: direction
    })]);
    return <DataGrid rows={rows} columns={columns} loading={loading} rowCount={rowCount} paginationMode="server" sortingMode="server" paginationModel={paging} onPaginationModelChange={onPaging} pageSizeOptions={stryMutAct_9fa48("546") ? [] : (stryCov_9fa48("546"), [10, 20, 50, 100])} sortModel={sortModel} sortingOrder={stryMutAct_9fa48("547") ? [] : (stryCov_9fa48("547"), [stryMutAct_9fa48("548") ? "" : (stryCov_9fa48("548"), "asc"), stryMutAct_9fa48("549") ? "" : (stryCov_9fa48("549"), "desc")])} onSortModelChange={model => {
      if (stryMutAct_9fa48("550")) {
        {}
      } else {
        stryCov_9fa48("550");
        const next = model[0];
        if (stryMutAct_9fa48("553") ? next !== undefined || next.field === "entryDate" || next.field === "hours" : stryMutAct_9fa48("552") ? false : stryMutAct_9fa48("551") ? true : (stryCov_9fa48("551", "552", "553"), (stryMutAct_9fa48("555") ? next === undefined : stryMutAct_9fa48("554") ? true : (stryCov_9fa48("554", "555"), next !== undefined)) && (stryMutAct_9fa48("557") ? next.field === "entryDate" && next.field === "hours" : stryMutAct_9fa48("556") ? true : (stryCov_9fa48("556", "557"), (stryMutAct_9fa48("559") ? next.field !== "entryDate" : stryMutAct_9fa48("558") ? false : (stryCov_9fa48("558", "559"), next.field === (stryMutAct_9fa48("560") ? "" : (stryCov_9fa48("560"), "entryDate")))) || (stryMutAct_9fa48("562") ? next.field !== "hours" : stryMutAct_9fa48("561") ? false : (stryCov_9fa48("561", "562"), next.field === (stryMutAct_9fa48("563") ? "" : (stryCov_9fa48("563"), "hours")))))))) {
          if (stryMutAct_9fa48("564")) {
            {}
          } else {
            stryCov_9fa48("564");
            onSort(next.field, (stryMutAct_9fa48("568") ? next.sort !== "asc" : stryMutAct_9fa48("567") ? false : stryMutAct_9fa48("566") ? true : (stryCov_9fa48("566", "567", "568"), next.sort === (stryMutAct_9fa48("569") ? "" : (stryCov_9fa48("569"), "asc")))) ? stryMutAct_9fa48("570") ? "" : (stryCov_9fa48("570"), "asc") : stryMutAct_9fa48("571") ? "" : (stryCov_9fa48("571"), "desc"));
          }
        }
      }
    }} disableColumnMenu disableRowSelectionOnClick disableVirtualization autoHeight columnHeaderHeight={(stryMutAct_9fa48("574") ? empty !== undefined : stryMutAct_9fa48("573") ? false : stryMutAct_9fa48("572") ? true : (stryCov_9fa48("572", "573", "574"), empty === undefined)) ? 40 : 0} hideFooter={stryMutAct_9fa48("577") ? empty === undefined : stryMutAct_9fa48("576") ? false : stryMutAct_9fa48("575") ? true : (stryCov_9fa48("575", "576", "577"), empty !== undefined)} slots={stryMutAct_9fa48("578") ? {} : (stryCov_9fa48("578"), {
      noRowsOverlay: stryMutAct_9fa48("579") ? () => undefined : (stryCov_9fa48("579"), () => empty)
    })} rowHeight={40} localeText={stryMutAct_9fa48("580") ? {} : (stryCov_9fa48("580"), {
      paginationRowsPerPage: stryMutAct_9fa48("581") ? "" : (stryCov_9fa48("581"), "Rows per page"),
      paginationItemAriaLabel: stryMutAct_9fa48("582") ? () => undefined : (stryCov_9fa48("582"), type => (stryMutAct_9fa48("585") ? type !== "previous" : stryMutAct_9fa48("584") ? false : stryMutAct_9fa48("583") ? true : (stryCov_9fa48("583", "584", "585"), type === (stryMutAct_9fa48("586") ? "" : (stryCov_9fa48("586"), "previous")))) ? stryMutAct_9fa48("587") ? "" : (stryCov_9fa48("587"), "Previous page") : (stryMutAct_9fa48("590") ? type !== "next" : stryMutAct_9fa48("589") ? false : stryMutAct_9fa48("588") ? true : (stryCov_9fa48("588", "589", "590"), type === (stryMutAct_9fa48("591") ? "" : (stryCov_9fa48("591"), "next")))) ? stryMutAct_9fa48("592") ? "" : (stryCov_9fa48("592"), "Next page") : stryMutAct_9fa48("593") ? `` : (stryCov_9fa48("593"), `Go to ${type} page`))
    })} sx={stryMutAct_9fa48("594") ? {} : (stryCov_9fa48("594"), {
      border: 0,
      "--DataGrid-t-header-background-base": stryMutAct_9fa48("595") ? () => undefined : (stryCov_9fa48("595"), t => t.palette.background.default),
      "& .MuiDataGrid-columnHeaders": {
        bgcolor: "background.default"
      },
      "& .MuiDataGrid-columnHeaderTitle": {
        fontSize: 12,
        fontWeight: 600,
        color: "text.secondary"
      },
      "& .MuiDataGrid-columnHeader--sorted .MuiDataGrid-columnHeaderTitle": {
        color: "text.primary"
      },
      "& .MuiDataGrid-cell": {
        borderColor: "divider"
      },
      "& .MuiTablePagination-root, & .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
        fontSize: 12,
        color: "text.secondary"
      }
    })} />;
  }
}