import Alert, { type AlertProps } from "@mui/material/Alert";
import { alpha } from "@mui/material/styles";

/** An alert as the review mockups draw it: a tinted fill, a thin border, body-coloured text. */
export function SoftAlert({
  severity,
  sx,
  ...rest
}: AlertProps & { severity: "info" | "warning" | "success" }) {
  return (
    <Alert
      severity={severity}
      sx={[
        (t) => ({
          bgcolor: t.palette[severity].light,
          color: t.palette.text.primary,
          border: 1,
          borderColor: alpha(t.palette[severity].main, 0.3),
          "& .MuiAlert-icon": { color: t.palette[severity].main },
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...rest}
    />
  );
}
