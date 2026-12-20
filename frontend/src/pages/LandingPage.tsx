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
import Chip from "@mui/material/Chip";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";
import { useMe } from "../auth/useMe";
import { ArrowIcon, AreaIcon, InfoIcon } from "../components/icons";
import { PageHeader } from "../components/PageHeader";
import { primaryAreas } from "../components/primaryAreas";

/** The root route: one card per primary area, built from the same list as the navigation. */
export function LandingPage() {
  if (stryMutAct_9fa48("1197")) {
    {}
  } else {
    stryCov_9fa48("1197");
    const me = useMe();
    const firstName = stryMutAct_9fa48("1198") ? me.name.split(/\s+/)[0] : (stryCov_9fa48("1198"), me?.name.split(stryMutAct_9fa48("1200") ? /\S+/ : stryMutAct_9fa48("1199") ? /\s/ : (stryCov_9fa48("1199", "1200"), /\s+/))[0]);
    return <>
      <PageHeader title={(stryMutAct_9fa48("1203") ? firstName !== undefined : stryMutAct_9fa48("1202") ? false : stryMutAct_9fa48("1201") ? true : (stryCov_9fa48("1201", "1202", "1203"), firstName === undefined)) ? stryMutAct_9fa48("1204") ? "" : (stryCov_9fa48("1204"), "Welcome") : stryMutAct_9fa48("1205") ? `` : (stryCov_9fa48("1205"), `Welcome, ${firstName}`)} description="Record the hours you work and review them in one place." crumbs={stryMutAct_9fa48("1206") ? true : (stryCov_9fa48("1206"), false)} />
      <Box sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "1fr 1fr"
        },
        gap: 2
      }}>
        {primaryAreas.map(stryMutAct_9fa48("1212") ? () => undefined : (stryCov_9fa48("1212"), (area, i) => <Card key={area.key} variant="outlined" sx={{
          "&:hover": {
            boxShadow: 3
          }
        }}>
            <CardActionArea component={RouterLink} to={area.path} sx={{
            typography: "body2",
            textAlign: "left",
            p: 2.5,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            gap: 1.5
          }}>
              <Box sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5
            }}>
                <Box sx={stryMutAct_9fa48("1225") ? {} : (stryCov_9fa48("1225"), {
                width: 40,
                height: 40,
                borderRadius: 1,
                display: "grid",
                placeItems: "center",
                bgcolor: (stryMutAct_9fa48("1230") ? i % 2 !== 0 : stryMutAct_9fa48("1229") ? false : stryMutAct_9fa48("1228") ? true : (stryCov_9fa48("1228", "1229", "1230"), (stryMutAct_9fa48("1231") ? i * 2 : (stryCov_9fa48("1231"), i % 2)) === 0)) ? "primary.light" : "secondary.light",
                color: (stryMutAct_9fa48("1236") ? i % 2 !== 0 : stryMutAct_9fa48("1235") ? false : stryMutAct_9fa48("1234") ? true : (stryCov_9fa48("1234", "1235", "1236"), (stryMutAct_9fa48("1237") ? i * 2 : (stryCov_9fa48("1237"), i % 2)) === 0)) ? "primary.main" : "secondary.main"
              })}>
                  <AreaIcon areaKey={area.key} />
                </Box>
                <Typography variant="h2" sx={{
                fontSize: 16
              }}>
                  {area.label}
                </Typography>
              </Box>
              <Typography variant="body2" sx={{
              color: "text.secondary"
            }}>
                {area.description}
              </Typography>
              <Box component="ul" sx={{
              listStyle: "none",
              m: 0,
              p: 0,
              display: "flex",
              flexDirection: "column",
              gap: 0.75
            }}>
                {area.points.map(stryMutAct_9fa48("1247") ? () => undefined : (stryCov_9fa48("1247"), point => <Box component="li" key={point} sx={{
                display: "flex",
                gap: 1,
                alignItems: "flex-start"
              }}>
                    <Box sx={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  bgcolor: "text.disabled",
                  mt: 0.875,
                  flex: "none"
                }} />
                    <span>{point}</span>
                  </Box>))}
              </Box>
              {stryMutAct_9fa48("1257") ? area.key === "review-entries" && me?.roles.includes("Admin") === true || <Box sx={{
              display: "flex",
              gap: 1,
              alignItems: "center",
              px: 1.25,
              py: 1,
              bgcolor: "background.default",
              borderRadius: 0.75,
              fontSize: 13
            }}>
                  <Chip size="small" label="Admin" sx={{
                bgcolor: "primary.light",
                color: "primary.dark",
                fontWeight: 600,
                fontSize: 12
              }} />
                  <Box sx={{
                color: "text.secondary"
              }}>
                    Switch to Everyone&rsquo;s entries and lock finished weeks
                  </Box>
                </Box> : stryMutAct_9fa48("1256") ? false : stryMutAct_9fa48("1255") ? true : (stryCov_9fa48("1255", "1256", "1257"), (stryMutAct_9fa48("1259") ? area.key === "review-entries" || me?.roles.includes("Admin") === true : stryMutAct_9fa48("1258") ? true : (stryCov_9fa48("1258", "1259"), (stryMutAct_9fa48("1261") ? area.key !== "review-entries" : stryMutAct_9fa48("1260") ? true : (stryCov_9fa48("1260", "1261"), area.key === (stryMutAct_9fa48("1262") ? "" : (stryCov_9fa48("1262"), "review-entries")))) && (stryMutAct_9fa48("1264") ? me?.roles.includes("Admin") !== true : stryMutAct_9fa48("1263") ? true : (stryCov_9fa48("1263", "1264"), (stryMutAct_9fa48("1265") ? me.roles.includes("Admin") : (stryCov_9fa48("1265"), me?.roles.includes(stryMutAct_9fa48("1266") ? "" : (stryCov_9fa48("1266"), "Admin")))) === (stryMutAct_9fa48("1267") ? false : (stryCov_9fa48("1267"), true)))))) && <Box sx={{
              display: "flex",
              gap: 1,
              alignItems: "center",
              px: 1.25,
              py: 1,
              bgcolor: "background.default",
              borderRadius: 0.75,
              fontSize: 13
            }}>
                  <Chip size="small" label="Admin" sx={{
                bgcolor: "primary.light",
                color: "primary.dark",
                fontWeight: 600,
                fontSize: 12
              }} />
                  <Box sx={{
                color: "text.secondary"
              }}>
                    Switch to Everyone&rsquo;s entries and lock finished weeks
                  </Box>
                </Box>)}
              <Box sx={{
              mt: "auto",
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              color: "primary.main",
              fontWeight: 600
            }}>
                {area.label}
                <ArrowIcon sx={{
                fontSize: 16
              }} />
              </Box>
            </CardActionArea>
          </Card>))}
      </Box>
      <Card variant="outlined" sx={{
        display: "flex",
        gap: 1.5,
        p: 2,
        mt: 2,
        bgcolor: "info.light",
        borderColor: "info.light"
      }}>
        <InfoIcon sx={{
          fontSize: 18,
          color: "info.main",
          mt: 0.125
        }} />
        <Box>
          <Typography variant="body2" sx={{
            fontWeight: 600
          }}>
            Weeks run Monday to Sunday
          </Typography>
          <Typography variant="body2" sx={{
            mt: 0.25
          }}>
            You can change the hours and note of your own entries until an Admin locks that week.
            After that, nobody can add or change entries dated in it.
          </Typography>
        </Box>
      </Card>
    </>;
  }
}