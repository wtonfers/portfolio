function updateClock() {
  const clockEl = document.getElementById('local-clock');
  if (!clockEl) return;

  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    hour: '2-digit',
    minute: '2-digit',
  });
}

updateClock();
setInterval(updateClock, 1000);