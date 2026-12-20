import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";

import { ArrowIcon, AreaIcon } from "../components/icons";
import { PageHeader } from "../components/PageHeader";
import { primaryAreas } from "../components/primaryAreas";

/** The root route: one card per primary area, built from the same list as the navigation. */
export function LandingPage() {
  return (
    <>
      <PageHeader
        title="Welcome"
        description="Record the hours you work and review them in one place."
        crumbs={false}
      />
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2 }}>
        {primaryAreas.map((area, i) => (
          <Card key={area.key} variant="outlined" sx={{ "&:hover": { boxShadow: 3 } }}>
            <CardActionArea
              component={RouterLink}
              to={area.path}
              sx={{
                p: 2.5,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                gap: 1.5,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 1,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: i % 2 === 0 ? "primary.light" : "secondary.light",
                    color: i % 2 === 0 ? "primary.main" : "secondary.main",
                  }}
                >
                  <AreaIcon areaKey={area.key} />
                </Box>
                <Typography variant="h2" sx={{ fontSize: 16 }}>
                  {area.label}
                </Typography>
              </Box>
              <Typography color="text.secondary">{area.description}</Typography>
              <Box
                component="ul"
                sx={{
                  listStyle: "none",
                  m: 0,
                  p: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.75,
                }}
              >
                {area.points.map((point) => (
                  <Box
                    component="li"
                    key={point}
                    sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}
                  >
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        bgcolor: "text.disabled",
                        mt: 0.875,
                        flex: "none",
                      }}
                    />
                    <span>{point}</span>
                  </Box>
                ))}
              </Box>
              <Box
                sx={{
                  mt: "auto",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.75,
                  color: "primary.main",
                  fontWeight: 600,
                }}
              >
                {area.label}
                <ArrowIcon sx={{ fontSize: 16 }} />
              </Box>
            </CardActionArea>
          </Card>
        ))}
      </Box>
      <Card
        variant="outlined"
        sx={{
          display: "flex",
          gap: 1.5,
          p: 2,
          mt: 2,
          bgcolor: "info.light",
          borderColor: "info.light",
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 600 }}>Weeks run Monday to Sunday</Typography>
          <Typography sx={{ mt: 0.25 }}>
            You can change the hours and note of your own entries until an Admin locks that week.
            After that, nobody can add or change entries dated in it.
          </Typography>
        </Box>
      </Card>
    </>
  );
}
