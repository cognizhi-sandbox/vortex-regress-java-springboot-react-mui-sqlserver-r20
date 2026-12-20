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
import Alert from "@mui/material/Alert";
import { SoftAlert } from "./SoftAlert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { addDays, dayLabel, formatDayMonthYear, longDate, lockWeek, mondayOf, parseDayMonthYear, shortDate, type LockedWeek } from "../lib/reviewEntries";
import { CloseIcon, LockIcon } from "./icons";

/** Asks which week to lock, shows its Monday to Sunday, and locks it once the Admin confirms. */
export function LockWeekDialog({
  open,
  onClose,
  onLocked
}: {
  open: boolean;
  onClose: () => void;
  onLocked: (week: LockedWeek) => void;
}) {
  if (stryMutAct_9fa48("606")) {
    {}
  } else {
    stryCov_9fa48("606");
    const [text, setText] = useState(stryMutAct_9fa48("607") ? () => undefined : (stryCov_9fa48("607"), () => formatDayMonthYear(stryMutAct_9fa48("608") ? new Date().toISOString() : (stryCov_9fa48("608"), new Date().toISOString().slice(0, 10)))));
    const iso = parseDayMonthYear(text);
    const monday = (stryMutAct_9fa48("611") ? iso !== null : stryMutAct_9fa48("610") ? false : stryMutAct_9fa48("609") ? true : (stryCov_9fa48("609", "610", "611"), iso === null)) ? null : mondayOf(iso);
    const lock = useMutation(stryMutAct_9fa48("612") ? {} : (stryCov_9fa48("612"), {
      mutationFn: lockWeek,
      onSuccess: week => {
        if (stryMutAct_9fa48("613")) {
          {}
        } else {
          stryCov_9fa48("613");
          if (stryMutAct_9fa48("614")) {
            ;
          } else {
            stryCov_9fa48("614");
            onLocked(week);
          }
        }
      }
    }));
    return <Dialog open={open} onClose={onClose} fullWidth maxWidth={stryMutAct_9fa48("615") ? true : (stryCov_9fa48("615"), false)} aria-labelledby="lock-title" slotProps={stryMutAct_9fa48("616") ? {} : (stryCov_9fa48("616"), {
      paper: stryMutAct_9fa48("617") ? {} : (stryCov_9fa48("617"), {
        sx: stryMutAct_9fa48("618") ? {} : (stryCov_9fa48("618"), {
          width: 480,
          maxWidth: stryMutAct_9fa48("619") ? "" : (stryCov_9fa48("619"), "calc(100% - 32px)"),
          borderRadius: stryMutAct_9fa48("620") ? "" : (stryCov_9fa48("620"), "12px")
        })
      })
    })}>
      <DialogTitle id="lock-title" sx={{
        fontSize: 18,
        fontWeight: 600,
        display: "flex",
        alignItems: "center"
      }}>
        <Box component="span" sx={{
          flex: 1
        }}>
          Lock a week
        </Box>
        <IconButton aria-label="Close" onClick={onClose} edge="end">
          <CloseIcon sx={{
            fontSize: 18
          }} />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Typography sx={{
          color: "text.secondary",
          mb: 2
        }}>
          Pick any date. The whole week it falls in, Monday to Sunday, is locked.
        </Typography>
        <TextField label="Date in the week" value={text} onChange={e => {
          if (stryMutAct_9fa48("628")) {
            {}
          } else {
            stryCov_9fa48("628");
            if (stryMutAct_9fa48("629")) {
              ;
            } else {
              stryCov_9fa48("629");
              setText(e.target.value);
            }
          }
        }} error={stryMutAct_9fa48("632") ? iso !== null : stryMutAct_9fa48("631") ? false : stryMutAct_9fa48("630") ? true : (stryCov_9fa48("630", "631", "632"), iso === null)} helperText={(stryMutAct_9fa48("635") ? iso !== null : stryMutAct_9fa48("634") ? false : stryMutAct_9fa48("633") ? true : (stryCov_9fa48("633", "634", "635"), iso === null)) ? stryMutAct_9fa48("636") ? "" : (stryCov_9fa48("636"), "Enter a real date as day/month/year.") : stryMutAct_9fa48("637") ? "" : (stryCov_9fa48("637"), "Dates are day/month/year.")} fullWidth size="small" slotProps={stryMutAct_9fa48("638") ? {} : (stryCov_9fa48("638"), {
          htmlInput: stryMutAct_9fa48("639") ? {} : (stryCov_9fa48("639"), {
            inputMode: stryMutAct_9fa48("640") ? "" : (stryCov_9fa48("640"), "numeric")
          })
        })} />
        {stryMutAct_9fa48("643") ? monday !== null || <Box sx={{
          mt: 1.5,
          p: 1.5,
          border: 1,
          borderColor: "divider",
          borderRadius: 1,
          bgcolor: "background.default"
        }}>
            <Box sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            fontWeight: 600
          }}>
              <LockIcon sx={{
              fontSize: 16
            }} />
              Week of {longDate(monday).slice(0, -5)} – {longDate(addDays(monday, 6))}
            </Box>
            <Box sx={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: 0.5,
            mt: 1
          }}>
              {Array.from({
              length: 7
            }, (_, i) => <Box key={i} component="span" sx={{
              height: 28,
              borderRadius: "6px",
              display: "grid",
              placeItems: "center",
              fontSize: 12,
              fontWeight: 600,
              bgcolor: "primary.light",
              color: "primary.dark"
            }}>
                  {dayLabel(addDays(monday, i))}
                </Box>)}
            </Box>
          </Box> : stryMutAct_9fa48("642") ? false : stryMutAct_9fa48("641") ? true : (stryCov_9fa48("641", "642", "643"), (stryMutAct_9fa48("645") ? monday === null : stryMutAct_9fa48("644") ? true : (stryCov_9fa48("644", "645"), monday !== null)) && <Box sx={{
          mt: 1.5,
          p: 1.5,
          border: 1,
          borderColor: "divider",
          borderRadius: 1,
          bgcolor: "background.default"
        }}>
            <Box sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            fontWeight: 600
          }}>
              <LockIcon sx={{
              fontSize: 16
            }} />
              Week of {stryMutAct_9fa48("653") ? longDate(monday) : (stryCov_9fa48("653"), longDate(monday).slice(0, stryMutAct_9fa48("654") ? +5 : (stryCov_9fa48("654"), -5)))} – {longDate(addDays(monday, 6))}
            </Box>
            <Box sx={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: 0.5,
            mt: 1
          }}>
              {Array.from(stryMutAct_9fa48("658") ? {} : (stryCov_9fa48("658"), {
              length: 7
            }), stryMutAct_9fa48("659") ? () => undefined : (stryCov_9fa48("659"), (_, i) => <Box key={i} component="span" sx={{
              height: 28,
              borderRadius: "6px",
              display: "grid",
              placeItems: "center",
              fontSize: 12,
              fontWeight: 600,
              bgcolor: "primary.light",
              color: "primary.dark"
            }}>
                  {dayLabel(addDays(monday, i))}
                </Box>))}
            </Box>
          </Box>)}
        <SoftAlert severity="warning" sx={{
          mt: 1.5
        }}>
          Once it’s locked, nobody — Admins included — can add or change entries dated in this week.
          Locking can’t be undone here.
        </SoftAlert>
        {stryMutAct_9fa48("669") ? lock.isError || <Alert severity="error" sx={{
          mt: 1.5
        }}>
            {lock.error.message}
          </Alert> : stryMutAct_9fa48("668") ? false : stryMutAct_9fa48("667") ? true : (stryCov_9fa48("667", "668", "669"), lock.isError && <Alert severity="error" sx={{
          mt: 1.5
        }}>
            {lock.error.message}
          </Alert>)}
      </DialogContent>
      <DialogActions sx={{
        px: 3,
        pb: 2.5
      }}>
        <Button color="inherit" variant="outlined" onClick={onClose} sx={{
          textTransform: "none",
          borderColor: "divider"
        }}>
          Cancel
        </Button>
        <Button color="error" variant="contained" startIcon={<LockIcon sx={{
          fontSize: 16
        }} />} disabled={stryMutAct_9fa48("678") ? iso === null && lock.isPending : stryMutAct_9fa48("677") ? false : stryMutAct_9fa48("676") ? true : (stryCov_9fa48("676", "677", "678"), (stryMutAct_9fa48("680") ? iso !== null : stryMutAct_9fa48("679") ? false : (stryCov_9fa48("679", "680"), iso === null)) || lock.isPending)} onClick={() => {
          if (stryMutAct_9fa48("681")) {
            {}
          } else {
            stryCov_9fa48("681");
            if (stryMutAct_9fa48("684") ? monday === null : stryMutAct_9fa48("683") ? false : stryMutAct_9fa48("682") ? true : (stryCov_9fa48("682", "683", "684"), monday !== null)) if (stryMutAct_9fa48("685")) {
              ;
            } else {
              stryCov_9fa48("685");
              lock.mutate(monday);
            }
          }
        }} sx={{
          textTransform: "none"
        }}>
          Lock week of {(stryMutAct_9fa48("690") ? monday !== null : stryMutAct_9fa48("689") ? false : stryMutAct_9fa48("688") ? true : (stryCov_9fa48("688", "689", "690"), monday === null)) ? stryMutAct_9fa48("691") ? "" : (stryCov_9fa48("691"), "…") : shortDate(monday)}
        </Button>
      </DialogActions>
    </Dialog>;
  }
}