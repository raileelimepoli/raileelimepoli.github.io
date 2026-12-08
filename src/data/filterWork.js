export function filterWork(entries, category, query) {
  const search = query.trim().toLowerCase();
  return entries.filter(
    (entry) =>
      (category === "All" || entry.category === category) &&
      (!search ||
        [
          entry.title,
          entry.subtitle,
          entry.subject,
          entry.description,
          entry.category,
          ...entry.tags,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(search)),
  );
}
export function getActiveProject(entries, selectedId) {
  return entries.find((entry) => entry.id === selectedId) ?? entries[0] ?? null;
}
