// ResultDisplay.jsx
import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Alert,
  Grid,
  Stack,
  useMediaQuery,
  useTheme,
} from "@mui/material";

export default function ResultDisplay({ result }) {
  if (!result) return null;

  const { atsChecks, isATSCompliant } = result;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const renderChip = (label, value) => (
    <Chip
      label={`${label}: ${value ? "✔️ Yes" : "❌ No"}`}
      color={value ? "success" : "error"}
      variant="outlined"
      sx={{
        fontWeight: "bold",
        margin: "6px",
        flex: isMobile ? "1 1 100%" : "0 1 auto",
      }}
    />
  );

  return (
    <Card sx={{ maxWidth: 800, margin: "20px auto", boxShadow: 4 }}>
      <CardContent>
        <Typography
          variant={isMobile ? "h6" : "h5"}
          gutterBottom
          textAlign="center"
        >
          ATS Compliance Results
        </Typography>

        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={12} sm={6} md={3}>
            {renderChip("Education Section", atsChecks.education)}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            {renderChip("Experience Section", atsChecks.experience)}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            {renderChip("Skills Section", atsChecks.skills)}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            {renderChip("Certifications Section", atsChecks.certifications)}
          </Grid>
        </Grid>

        <Stack alignItems="center" sx={{ marginTop: 3 }}>
          <Alert
            severity={isATSCompliant ? "success" : "error"}
            sx={{ width: isMobile ? "100%" : "80%", textAlign: "center" }}
          >
            {isATSCompliant
              ? "✅ Your resume is ATS‑friendly!"
              : "⚠️ Your resume may not be ATS‑compliant."}
          </Alert>
        </Stack>
      </CardContent>
    </Card>
  );
}
