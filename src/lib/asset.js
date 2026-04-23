// Prefija import.meta.env.BASE_URL para que las rutas a /public funcionen
// tanto en dev (BASE_URL = "/") como en GitHub Pages bajo subpath (BASE_URL = "./" o "/repo-name/")
export const asset = (path) =>
  `${import.meta.env.BASE_URL}${String(path).replace(/^\//, "")}`;
