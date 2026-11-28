export function rupees(value) {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

export function calorieTarget(weight, goal) {
  const base = Math.round(weight * 30);
  if (goal === "Weight Gain") return base + 300;
  if (goal === "Weight Loss") return Math.max(1200, base - 300);
  return base;
}

export function sumNutrition(lines) {
  return lines.reduce(
    (total, line) => ({
      calories: total.calories + line.meal.calories * line.qty,
      protein: total.protein + line.meal.protein * line.qty,
      carbs: total.carbs + line.meal.carbs * line.qty,
      fat: total.fat + line.meal.fat * line.qty,
      price: total.price + line.meal.price * line.qty,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, price: 0 },
  );
}

export const coupons = {
  WELCOME10: 10,
  HEALTHY15: 15,
  MYMEAL20: 20,
};

export function cartTotals(lines, discountPercent = 0) {
  const subtotal = lines.reduce((sum, line) => sum + line.meal.price * line.qty, 0);
  const discount = Math.round((subtotal * discountPercent) / 100);
  const delivery = subtotal >= 499 || subtotal === 0 ? 0 : 49;
  const total = subtotal - discount + delivery;
  return { subtotal, discount, delivery, total };
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
