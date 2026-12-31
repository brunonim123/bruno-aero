// HSA-700 educational control-surface visualiser. This controls a schematic only.
const lab = document.querySelector('[data-hsa-control-lab]');
if (lab) {
  const controls = [...lab.querySelectorAll('[data-surface-control]')];
  const status = lab.querySelector('[data-surface-status]');
  const readouts = Object.fromEntries([...lab.querySelectorAll('[data-surface-readout]')].map(node => [node.dataset.surfaceReadout, node]));
  const surfaces = { elevator: [['surface-elevator', 17]], aileron: [['surface-aileron-left', 14], ['surface-aileron-right', -14]], rudder: [['surface-rudder', 16]], flap: [['surface-flap-left', 12], ['surface-flap-right', -12]] };
  const stateName = (key, value) => value === 0 ? 'NEUTRAL' : key === 'flap' ? (value > 0 ? 'EXTENDED' : 'RETRACTED') : (value > 0 ? 'OFFSET A' : 'OFFSET B');
  const update = control => {
    const key = control.dataset.surfaceControl, value = Number(control.value);
    for (const [id, max] of surfaces[key] || []) { const node = lab.querySelector('#' + id); if (node) node.style.transform = 'rotate(' + (value / 100 * max) + 'deg)'; }
    if (readouts[key]) readouts[key].textContent = stateName(key, value);
    const active = controls.filter(item => Number(item.value) !== 0).length;
    status.textContent = active ? active + ' surface group' + (active === 1 ? '' : 's') + ' adjusted in visual mode.' : 'All illustrated surfaces are neutral.';
  };
  controls.forEach(control => control.addEventListener('input', () => update(control)));
  lab.querySelector('[data-surface-reset]')?.addEventListener('click', () => { controls.forEach(control => { control.value = '0'; update(control); }); });
}
