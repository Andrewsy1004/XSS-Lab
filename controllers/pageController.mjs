import { wrap } from '../views/layout.mjs';
import { allMessages } from '../models/messagesModel.mjs';
import { escapeHtml } from '../utils/escapeHtml.mjs';

export function renderVulnerablePage(req, res) {
  const q = req.query.q || '';
  const storedList = allMessages().map(m => `<li class="list-group-item">${m}</li>`).join('');
  const content = `
    <div class="alert alert-danger" role="alert">
      <h4 class="alert-heading">VULNERABLE a XSS</h4>
      <p>Esta página no escapa el HTML. Cualquier script se ejecutará.</p>
    </div>

    <div class="row">
      <div class="col-md-6">
        <div class="card mb-4">
          <div class="card-header bg-danger text-white"><h5>Reflected XSS</h5></div>
          <div class="card-body">
            <form method="get" action="/vulnerable">
              <div class="mb-3">
                <input name="q" value="${q}" class="form-control" placeholder="Escribe algo"/>
              </div>
              <button class="btn btn-danger">Buscar</button>
            </form>
            <div class="mt-3">
              <strong>Resultado:</strong>
              <div class="alert alert-light">${q}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card mb-4">
          <div class="card-header bg-danger text-white"><h5>Stored XSS</h5></div>
          <div class="card-body">
            <form method="post" action="/vulnerable/msg-vulnerable">
              <div class="mb-3">
                <input name="msg" class="form-control" placeholder="Escribe un mensaje"/>
              </div>
              <button class="btn btn-danger">Enviar</button>
            </form>
            <ul class="list-group mt-3">
              ${storedList || '<li class="list-group-item text-muted">No hay mensajes</li>'}
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header bg-warning"><h5>Payloads para probar</h5></div>
      <div class="card-body">
        <p><strong>Reflected XSS:</strong></p>
        <code>&lt;script&gt;alert('XSS')&lt;/script&gt;</code><br>
        <code>&lt;img src=x onerror="alert('XSS')"&gt;</code><br>
        
<code>&lt;script&gt;document.body.style.background='linear-gradient(45deg,red,purple,blue)'&lt;/script&gt;</code>
        
        <p class="mt-3"><strong>Stored XSS (en el formulario):</strong></p>
        <code>&lt;script&gt;alert('Stored XSS')&lt;/script&gt;</code><br>
        <code>&lt;img src=x onerror="alert('XSS')"&gt;</code>
      </div>
    </div>
  `;
  res.send(wrap(content, 'Vulnerable'));
}

export function renderSecurePage(req, res) {
  const q = req.query.q || '';
  const safeQ = escapeHtml(q);
  const storedList = allMessages().map(m => `<li class="list-group-item">${escapeHtml(m)}</li>`).join('');
  const content = `
    <div class="alert alert-success" role="alert">
      <h4 class="alert-heading">SEGURO contra XSS</h4>
      <p>Esta página escapa todo el HTML. Los scripts se muestran como texto.</p>
    </div>

    <div class="row">
      <div class="col-md-6">
        <div class="card mb-4">
          <div class="card-header bg-success text-white"><h5>Reflected XSS (Protegido)</h5></div>
          <div class="card-body">
            <form method="get" action="/seguro">
              <div class="mb-3">
                <input name="q" value="${safeQ}" class="form-control" placeholder="Escribe algo"/>
              </div>
              <button class="btn btn-success">Buscar</button>
            </form>
            <div class="mt-3">
              <strong>Resultado:</strong>
              <div class="alert alert-light">${safeQ}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card mb-4">
          <div class="card-header bg-success text-white"><h5>Stored XSS (Protegido)</h5></div>
          <div class="card-body">
            <form method="post" action="/seguro/msg-seguro">
              <div class="mb-3">
                <input name="msg" class="form-control" placeholder="Escribe un mensaje"/>
              </div>
              <button class="btn btn-success">Enviar</button>
            </form>
            <ul class="list-group mt-3">
              ${storedList || '<li class="list-group-item text-muted">No hay mensajes</li>'}
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header bg-info text-white"><h5>Protecciones aplicadas</h5></div>
      <div class="card-body">
        <ul>
          <li>Todo el contenido del usuario es escapado con <code>escapeHtml()</code></li>
          <li>Los caracteres especiales se convierten en entidades HTML</li>
          <li>Helmet habilitado para headers de seguridad</li>
        </ul>
      </div>
    </div>

    <div class="mt-3">
      <a href="/clear" class="btn btn-warning">Limpiar mensajes</a>
    </div>
  `;
  res.send(wrap(content, 'Seguro'));
}
