// Текст ответа на /stats: сколько людей пользуется ботом. Видит только владелец (TG_CHAT_ID).
const WEEK = 7 * 24 * 60 * 60 * 1000;

function statsText(subs, now = Date.now()) {
  const all = Object.values(subs);
  const withQueue = all.filter((v) => v.qs && v.qs.length);
  const muted = withQueue.filter((v) => v.mute).length;
  const newWeek = all.filter((v) => v.joined && now - v.joined < WEEK).length;
  const noDate = all.filter((v) => !v.joined).length;

  const byQueue = {};
  for (const v of withQueue) for (const q of v.qs) byQueue[q] = (byQueue[q] || 0) + 1;
  const queues = Object.keys(byQueue).sort().map((q) => `${q} — ${byQueue[q]}`);

  const lines = [
    "📊 Статистика бота",
    `Подписчиков с очередью: ${withQueue.length}`,
    `Из них выключили уведомления: ${muted}`,
    `Новых за 7 дней: ${newWeek}`,
  ];
  if (all.length > withQueue.length) lines.push(`Начали, но не выбрали очередь: ${all.length - withQueue.length}`);
  if (noDate) lines.push(`Без даты подписки (пришли до появления /stats): ${noDate}`);
  lines.push("", "По очередям:", queues.length ? queues.join("\n") : "пока никого");
  return lines.join("\n");
}

module.exports = { statsText };
