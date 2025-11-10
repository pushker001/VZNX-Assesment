export const percent = (num, den) => (den === 0 ? 0 : Math.round((num / den) * 100));
export const statusFromProgress = (p) => (p >= 100 ? "Completed" : p <= 0 ? "Not Started" : "In Progress");
