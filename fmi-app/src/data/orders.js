export const orders = Array.from({ length: 30 }, (_, i) => ({
  id: `ORD${String(i + 1).padStart(3, "0")}`,
  name: `Customer ${i + 1}`,
  status: ["Pending", "Completed", "Cancelled"][i % 3],
  total: Math.floor(Math.random() * 500000) + 50000,
  date: `2025-04-${String((i % 30) + 1).padStart(2, "0")}`
}));