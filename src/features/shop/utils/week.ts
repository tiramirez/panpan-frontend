// TODO: derive from menu_version (newsletter updated_at) once the backend serves it
export function weekLabel(now = new Date()) {
    const sunday = new Date(now);
    sunday.setDate(now.getDate() - now.getDay());
    return sunday.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
