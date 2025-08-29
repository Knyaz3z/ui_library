export const colors = {
    gray: "#6B7280",
    red: "#EF4444",
    green: "#22C55E",
    blue: "#3B82F6",
    indigo: "#6366F1",
    yellow: "#FACC15",
    purple: "#A855F7",
    teal: "#14B8A6"
};

// простая функция для затемнения цвета
export function darkenColor(hex, amount = 0.15) {
    const col = hex.replace("#", "");
    const num = parseInt(col, 16);
    let r = Math.max(0, ((num >> 16) & 0xff) * (1 - amount));
    let g = Math.max(0, ((num >> 8) & 0xff) * (1 - amount));
    let b = Math.max(0, (num & 0xff) * (1 - amount));
    return "#" + ((1 << 24) + (Math.round(r) << 16) + (Math.round(g) << 8) + Math.round(b)).toString(16).slice(1);
}
