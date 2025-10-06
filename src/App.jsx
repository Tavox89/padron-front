// /src/App.jsx – v6  (añade botón Estadística Electoral)
import { useState, useEffect } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  GlobalStyles,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Stack,
  Box,
  Container,
  Card,
  CardContent,
  CardActions,
  TextField,
  Button,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Chip,
  CircularProgress,
  InputAdornment,
  Tooltip,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { alpha, darken } from "@mui/material/styles";
import {
  Search as SearchIcon,
  Lock as LockIcon,
  ExitToApp as ExitToAppIcon,
  Visibility as VisibilityIcon,
  ContentCopy as ContentCopyIcon,
  BarChart as BarChartIcon,          // ← icono para el botón
} from "@mui/icons-material";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

/* ─── Paleta ─────────────────────────────────────────────── */
const COLORS = {
  red: "#C63C5D",
  gold: "#e3b252",
  blue: "#0255A5",
  yellow: "#FBDB3B",
  cyan: "#00CAF9",
};

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: COLORS.red, contrastText: "#FFFFFF" },
    secondary: { main: COLORS.blue, contrastText: "#FFFFFF" },
    warning: { main: COLORS.yellow, contrastText: "#000000" },
    info: { main: COLORS.cyan, contrastText: "#FFFFFF" },
    background: { default: "#FFFFFF", paper: "#FFFFFF" },
    text: { primary: "#14202B", secondary: alpha("#14202B", 0.7) },
  },
  shape: { borderRadius: 12 },
  typography: { button: { textTransform: "none", fontWeight: 600 } },
  components: {
    MuiAppBar: {
      styleOverrides: { root: { backgroundColor: COLORS.red } },
    },
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          backgroundColor: COLORS.red,
          "&:hover": { backgroundColor: darken(COLORS.red, 0.15) },
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: COLORS.red,
          "& .MuiTableCell-head": {
            backgroundColor: COLORS.red,
            color: "#FFFFFF",
            fontWeight: 600,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        colorPrimary: { backgroundColor: COLORS.red, color: "#FFFFFF" },
        colorSecondary: { backgroundColor: COLORS.blue, color: "#FFFFFF" },
      },
    },
  },
});

/* ------------ Config API ------------ */
const API = "https://nombres.venezuelaonline.net";
const ACCESS_KEY = "P4dr0n2025";

/* ------------ helpers --------------- */
const dedupRows = (arr = []) => {
  const seen = new Set();
  return arr.filter((r) => {
    const key = `${r.numeroCed}-${r.codParroquia ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};
const calcEdad = (fechaNac) => {
  if (!fechaNac) return "—";
  const b = new Date(fechaNac);
  if (isNaN(b)) return "—";
  const today = new Date();
  let edad = today.getFullYear() - b.getFullYear();
  const m = today.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < b.getDate())) edad--;
  return `${edad} años`;
};

/* ============ Componente principal ============ */
export default function App() {
  const [keyOK, setKeyOK] = useState(false);
  const [typedKey, setTypedKey] = useState("");
  const [q, setQ] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detail, setDetail] = useState(null);
  const [copiedAll, setCopiedAll] = useState(false);

  /* ---- fetch ---- */
  useEffect(() => {
    if (!keyOK || !q.trim()) {
      setRows([]);
      return;
    }
    const ctl = new AbortController();
    const deb = setTimeout(() => {
      setLoading(true);
      const isCed = /^\d+$/.test(q.trim());
      const url = isCed
        ? `${API}/v1/voters/${q.trim()}/full`
        : `${API}/v1/search?q=${encodeURIComponent(q.trim())}&per=50`;

      fetch(url, { signal: ctl.signal })
        .then((r) => (r.ok ? r.json() : []))
        .then((j) => setRows(dedupRows(Array.isArray(j) ? j : j ? [j] : [])))
        .catch(() => {})
        .finally(() => setLoading(false));
    }, 400);
    return () => {
      clearTimeout(deb);
      ctl.abort();
    };
  }, [q, keyOK]);

  /* ============ LOGIN ============ */
  if (!keyOK) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles styles={{ "html, body, #root": { height: "100%", width: "100%" } }} />

        <Box
          sx={{
            position: "fixed",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            bgcolor: "background.default",
            p: 2,
            gap: 3,
          }}
        >
          {/* Logo */}
          <Box component="img" src="/logo.png" alt="Logo" sx={{ width: 110, mb: 1 }} />

          {/* Encabezado doble línea sin Paper */}
          <Stack spacing={0} alignItems="center">
            <Typography variant="h5" sx={{ color: COLORS.red, fontWeight: 700, lineHeight: 1 }}>
              Sala Situacional
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>
              <Box
                component="span"
                sx={{ color: COLORS.gold, textShadow: "0 1px 3px rgba(0,0,0,.10)" }}
              >
                Acopiaserwa
              </Box>{" "}
              <Box component="span" sx={{ color: COLORS.red }}>
                es Luis
              </Box>
            </Typography>
          </Stack>

          {/* Tarjeta de acceso */}
          <Card
            elevation={8}
            sx={{ width: "100%", maxWidth: 400, minWidth: 300, minHeight: 280 }}
          >
            <CardContent>
              <Stack spacing={3} alignItems="center">
                <LockIcon fontSize="large" color="primary" />
                <Typography variant="h6">Acceso padrón</Typography>

                <TextField
                  type="password"
                  label="Clave"
                  fullWidth
                  autoFocus
                  value={typedKey}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <VisibilityIcon />
                      </InputAdornment>
                    ),
                  }}
                  onChange={(e) => setTypedKey(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && typedKey === ACCESS_KEY && setKeyOK(true)}
                />

                {typedKey && typedKey !== ACCESS_KEY && (
                  <Typography color="error" variant="body2">
                    Clave incorrecta
                  </Typography>
                )}
              </Stack>
            </CardContent>

            <CardActions sx={{ p: 2, pt: 0 }}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                endIcon={<ExitToAppIcon />}
                onClick={() => typedKey === ACCESS_KEY && setKeyOK(true)}
              >
                Entrar
              </Button>
            </CardActions>
          </Card>

          {/* Imagen decorativa debajo del login */}
          <Box
            component="img"
            src="/25mayo.png"
            alt="Campaña 25 de Mayo"
            sx={{
              width: "75%",
              maxWidth: 280,
              borderRadius: 2,
              boxShadow: 1,
            }}
          />
        </Box>
      </ThemeProvider>
    );
  }

  /* ============ DASHBOARD ============ */
  const handleCopyAll = () => {
    if (!detail) return;
    const edad = calcEdad(detail.fechaNac);
    const msg = `Datos del votante
Nombre: ${detail.primerNombre} ${detail.segundoNombre ?? ""} ${detail.primerApellido} ${
      detail.segundoApellido ?? ""
    }
Cédula: ${detail.numeroCed}
Edad: ${edad}
Municipio: ${
      detail.nombreMunicipio || detail.centro?.municipio || detail.codMunicipio
    }
Parroquia: ${
      detail.nombreParroquia ||
      detail.centro?.nombreParroquia ||
      detail.centro?.parroquia ||
      detail.codParroquia
    }
Centro de votación: ${detail.centro?.nombreCV || "—"}
Dirección del centro: ${detail.centro?.direccionCV || "—"}`;
    navigator.clipboard.writeText(msg).then(() => {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1500);
    });
  };

  const openEstadistica = () => {
    // abre en una nueva pestaña, pero cámbialo a "_self" si prefieres misma página
    window.open("/estadistica/index.html", "_blank", "noopener,noreferrer");
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles styles={{ "html, body, #root": { height: "100%", width: "100%" } }} />

      <AppBar position="static" elevation={0}>
        <Toolbar sx={{ width: "100%", maxWidth: "lg", mx: "auto" }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Acopiaserwa – Consulta Rápida
          </Typography>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="lg"
        disableGutters
        sx={{ mt: 4, mb: 4, display: "flex", flexDirection: "column", alignItems: "center" }}
      >
        {/* ---------- Botón fuera del Paper ---------- */}
        <Box
          sx={{
            width: "100%",
            maxWidth: 960,
            display: "flex",
            justifyContent: "flex-end",
            mb: 2,
            px: { xs: 2, sm: 3 },
          }}
        >
          <Button
            variant="contained"
            color="secondary"
            startIcon={<BarChartIcon />}
            onClick={openEstadistica}
          >
            Estadística Electoral
          </Button>
        </Box>

        {/* ---------- Paper principal ---------- */}
        <Paper
          elevation={4}
          sx={{ mx: "auto", p: { xs: 2, sm: 3 }, width: "100%", maxWidth: 960 }}
        >
          {/* Buscador sin el botón */}
          <TextField
            fullWidth
            placeholder="Filtrar por cédula, nombre o apellido…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  {q ? (
                    <IconButton edge="end" onClick={() => setQ("")}>
                      <ClearIcon />
                    </IconButton>
                  ) : (
                    <SearchIcon color="disabled" />
                  )}
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />

          <TableContainer
            component={Paper}
            variant="outlined"
            sx={{ maxHeight: { xs: 380, sm: 500, md: 600 } }}
          >
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Cédula</TableCell>
                  <TableCell>Nombre completo</TableCell>
                  <TableCell sx={{ display: { xs: "none", sm: "table-cell" } }}>
                    Parroquia
                  </TableCell>
                  <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                    Centro
                  </TableCell>
                  <TableCell align="center">Acciones</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {loading && (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 5 }}>
                      <CircularProgress size={28} />
                    </TableCell>
                  </TableRow>
                )}

                {!loading && rows.length === 0 && q && (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 5 }}>
                      Sin resultados
                    </TableCell>
                  </TableRow>
                )}

                {rows.map((v, idx) => (
                  <TableRow key={`${v._id}-${v.codParroquia}-${idx}`} hover>
                    <TableCell>{v.numeroCed}</TableCell>
                    <TableCell>{`${v.primerNombre} ${v.segundoNombre ?? ""} ${v.primerApellido} ${v.segundoApellido ?? ""}`}</TableCell>
                    <TableCell sx={{ display: { xs: "none", sm: "table-cell" } }}>
                      {v.nombreParroquia || v.centro?.nombreParroquia || v.centro?.parroquia || v.codParroquia}
                    </TableCell>
                    <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                      {v.centro?.nombreCV || v.centro?.nombre || v.codCentro}
                    </TableCell>
                    <TableCell align="center">
                      <Button size="small" onClick={() => setDetail(v)}>
                        Ver
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Container>

      {/* Imagen decorativa debajo de la tabla */}
      <Box
        component="img"
        src="/25mayo2.png"
        alt="Campaña visual inferior"
        sx={{
          display: "block",
          mx: "auto",
          mb: 4,
          width: "70%",
          maxWidth: 320,
          borderRadius: 2,
          boxShadow: 1,
        }}
      />

      {/* Dialogo detalle */}
      <Dialog open={!!detail} onClose={() => setDetail(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Datos del votante</DialogTitle>
        <DialogContent dividers>
          {detail && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Field label="Cédula" value={detail.numeroCed} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Field label="Sexo" value={detail.sexo} />
              </Grid>
              <Grid item xs={12}>
                <Field
                  label="Nombre completo"
                  value={`${detail.primerNombre} ${detail.segundoNombre ?? ""} ${detail.primerApellido} ${detail.segundoApellido ?? ""}`}
                />
              </Grid>
              {detail.fechaNac && (
                <Grid item xs={12} sm={6}>
                  <Field label="Fecha de nacimiento" value={detail.fechaNac} />
                </Grid>
              )}
              <Grid item xs={12} sm={6}>
                <Field
                  label="Municipio"
                  value={detail.nombreMunicipio || detail.centro?.municipio || detail.codMunicipio}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Field
                  label="Parroquia"
                  value={
                    detail.nombreParroquia ||
                    detail.centro?.nombreParroquia ||
                    detail.centro?.parroquia ||
                    detail.codParroquia
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <Field label="Centro de votación" value={detail.centro?.nombreCV} />
              </Grid>
              {detail.centro?.direccionCV && (
                <Grid item xs={12}>
                  <Field label="Dirección del centro" value={detail.centro.direccionCV} />
                </Grid>
              )}
              <Grid item xs={12}>
                <Chip label="Registro verificado" color="primary" variant="outlined" />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Tooltip title={copiedAll ? "¡Copiado!" : "Copiar todo"} arrow>
            <Button
              variant="outlined"
              startIcon={<ContentCopyIcon />}
              onClick={handleCopyAll}
              disabled={!detail}
            >
              Copiar todos los datos
            </Button>
          </Tooltip>
        </DialogActions>
      </Dialog>
    </ThemeProvider>
  );
}

/* ---------- Field helper ---------- */
function Field({ label, value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {}
  };

  return (
    <Box display="flex" alignItems="flex-start" justifyContent="space-between" sx={{ width: "100%" }}>
      <Box mr={1} flex="1 1 auto" minWidth={0}>
        <Typography variant="caption" color="textSecondary">
          {label}
        </Typography>
        <Typography variant="body2" sx={{ wordBreak: "break-word", whiteSpace: "normal" }}>
          {value ?? "—"}
        </Typography>
      </Box>
      {value && (
        <Tooltip title={copied ? "¡Copiado!" : "Copiar"} arrow>
          <IconButton size="small" onClick={handleCopy}>
            <ContentCopyIcon fontSize="small" color={copied ? "primary" : "inherit"} />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
}
