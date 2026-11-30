const API = '/api/entregas';
let deliveries = [];

const body = document.getElementById('deliveriesBody');
const modal = document.getElementById('deliveryModal');
const form = document.getElementById('deliveryForm');
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');

const stateLabels = { PENDIENTE: 'Pendiente', EN_RUTA: 'En ruta', ENTREGADA: 'Entregada', CANCELADA: 'Cancelada' };

async function api(path = '', options = {}) {
  const response = await fetch(API + path, { ...options, headers: { 'Content-Type': 'application/json', ...(options.headers || {}) } });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'No se pudo completar la operación');
  }
  return response.status === 204 ? null : response.json();
}

async function loadDeliveries() {
  try {
    deliveries = await api(statusFilter.value ? `?estado=${statusFilter.value}` : '');
    render();
  } catch (error) {
    showToast(error.message, true);
  }
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = deliveries.filter(item => [item.codigoSeguimiento, item.destinatario, item.ciudad, item.direccion]
    .some(value => (value || '').toLowerCase().includes(query)));

  body.innerHTML = filtered.map(item => `
    <article class="delivery-card ${item.estado.toLowerCase()}">
      <header class="delivery-card-header">
        <div class="delivery-code"><span class="package-icon">▰</span><div><strong>${escapeHtml(item.codigoSeguimiento)}</strong><small>#${item.id}</small></div></div>
        <div class="row-actions"><button class="row-button" data-edit="${item.id}" title="Editar" aria-label="Editar entrega">✎</button><button class="row-button danger" data-delete="${item.id}" title="Eliminar" aria-label="Eliminar entrega">⌫</button></div>
      </header>
      <div class="delivery-card-body">
        <div class="recipient"><span>Destinatario</span><strong>${escapeHtml(item.destinatario)}</strong><small>${escapeHtml(item.telefono || 'Sin teléfono')}</small></div>
        <div class="route"><span>Dirección</span><strong>${escapeHtml(item.ciudad)}</strong><small>${escapeHtml(item.direccion)}</small></div>
      </div>
      <footer class="delivery-card-footer">
        <select class="status-badge ${item.estado.toLowerCase()}" data-id="${item.id}" aria-label="Cambiar estado">
          ${Object.entries(stateLabels).map(([value, label]) => `<option value="${value}" ${item.estado === value ? 'selected' : ''}>${label}</option>`).join('')}
        </select>
        <div class="updated"><span>Actualizada</span><strong>${formatDate(item.fechaActualizacion)}</strong></div>
      </footer>
    </article>`).join('');

  document.getElementById('emptyState').hidden = filtered.length !== 0;
  updateMetrics();
}

async function updateMetrics() {
  let all = deliveries;
  if (statusFilter.value) {
    try { all = await api(''); } catch (_) {}
  }
  document.getElementById('totalMetric').textContent = all.length;
  document.getElementById('pendingMetric').textContent = all.filter(x => x.estado === 'PENDIENTE').length;
  document.getElementById('routeMetric').textContent = all.filter(x => x.estado === 'EN_RUTA').length;
  document.getElementById('deliveredMetric').textContent = all.filter(x => x.estado === 'ENTREGADA').length;
  document.getElementById('navCount').textContent = all.length;
  document.getElementById('deliveredRate').textContent = all.length ? `${Math.round(all.filter(x => x.estado === 'ENTREGADA').length / all.length * 100)}% completado` : '0% completado';
}

function openModal(item = null) {
  document.getElementById('modalTitle').textContent = item ? 'Editar entrega' : 'Nueva entrega';
  document.getElementById('saveButton').textContent = item ? 'Guardar cambios' : 'Crear entrega';
  document.getElementById('deliveryId').value = item?.id || '';
  document.getElementById('destinatario').value = item?.destinatario || '';
  document.getElementById('ciudad').value = item?.ciudad || '';
  document.getElementById('direccion').value = item?.direccion || '';
  document.getElementById('telefono').value = item?.telefono || '';
  document.getElementById('repartidor').value = item?.repartidor || '';
  document.getElementById('descripcion').value = item?.descripcion || '';
  modal.hidden = false;
  document.body.classList.add('modal-open');
  setTimeout(() => document.getElementById('destinatario').focus(), 50);
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  form.reset();
}

form.addEventListener('submit', async event => {
  event.preventEvent?.();
  event.preventDefault();
  const id = document.getElementById('deliveryId').value;
  const payload = {
    destinatario: document.getElementById('destinatario').value.trim(),
    ciudad: document.getElementById('ciudad').value.trim(),
    direccion: document.getElementById('direccion').value.trim(),
    telefono: document.getElementById('telefono').value.trim(),
    repartidor: document.getElementById('repartidor').value.trim(),
    descripcion: document.getElementById('descripcion').value.trim()
  };

  try {
    await api(id ? `/${id}` : '', { method: id ? 'PUT' : 'POST', body: JSON.stringify(payload) });
    closeModal();
    await loadDeliveries();
    showToast(id ? 'Entrega actualizada' : 'Entrega creada correctamente');
  } catch (error) {
    showToast(error.message, true);
  }
});

body.addEventListener('change', async event => {
  if (!event.target.matches('.status-badge')) return;
  const id = event.target.dataset.id;
  try {
    await api(`/${id}/estado`, { method: 'PATCH', body: JSON.stringify({ estado: event.target.value }) });
    await loadDeliveries();
    showToast('Estado actualizado');
  } catch (error) {
    showToast(error.message, true);
    await loadDeliveries();
  }
});

body.addEventListener('click', async event => {
  const edit = event.target.closest('[data-edit]');
  const remove = event.target.closest('[data-delete]');
  if (edit) openModal(deliveries.find(item => item.id === Number(edit.dataset.edit)));
  if (remove) {
    const item = deliveries.find(item => item.id === Number(remove.dataset.delete));
    if (confirm(`¿Eliminar la entrega ${item?.codigoSeguimiento || ''}?`)) {
      try {
        await api(`/${item.id}`, { method: 'DELETE' });
        await loadDeliveries();
        showToast('Entrega eliminada');
      } catch (error) { showToast(error.message, true); }
    }
  }
});

function showToast(message, error = false) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${error ? 'error' : ''}`;
  setTimeout(() => toast.className = 'toast', 3000);
}

function formatDate(value) { return value ? new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(value)) : 'Sin fecha'; }
function formatTime(value) { return value ? new Intl.DateTimeFormat('es', { hour: '2-digit', minute: '2-digit' }).format(new Date(value)) : ''; }
function escapeHtml(value) { const div = document.createElement('div'); div.textContent = value ?? ''; return div.innerHTML; }

document.getElementById('newDeliveryButton').addEventListener('click', () => openModal());
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('cancelModal').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
searchInput.addEventListener('input', render);
statusFilter.addEventListener('change', loadDeliveries);
document.getElementById('menuButton').addEventListener('click', () => document.querySelector('.sidebar').classList.toggle('open'));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

loadDeliveries();
