export function wrap(content, title = 'XSS Lab') {
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet"></head><body>
<nav class="navbar navbar-expand-lg navbar-dark bg-dark"><div class="container"><span class="navbar-brand">XSS Demo Lab</span>
<div class="navbar-nav"><a class="nav-link" href="/vulnerable">Vulnerable</a><a class="nav-link" href="/seguro">Seguro</a></div></div></nav>
<div class="container mt-5">${content}</div>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script></body></html>`;
}
