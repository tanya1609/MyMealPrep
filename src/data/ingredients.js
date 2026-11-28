const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=200&q=60`;
export const ingredientGroups = [
    "Base",
    "Protein",
    "Vegetables",
    "Toppings",
    "Sauces",
];
export const ingredients = [
    // Base
    { id: "brown-rice", name: "Brown Rice", group: "Base", image: img("photo-1586201375761-83865001e31c"), calories: 180, protein: 4, carbs: 38, fat: 1, price: 40 },
    { id: "quinoa", name: "Quinoa", group: "Base", image: img("photo-1505253758473-96b7015fcd40"), calories: 160, protein: 6, carbs: 28, fat: 3, price: 60 },
    { id: "greens", name: "Mixed Greens", group: "Base", image: img("photo-1540420773420-3366772f4999"), calories: 25, protein: 2, carbs: 4, fat: 0, price: 35 },
    { id: "whole-wheat-wrap", name: "Whole Wheat Wrap", group: "Base", image: img("photo-1626700051175-6818013e1d4f"), calories: 150, protein: 5, carbs: 26, fat: 3, price: 45 },
    // Protein
    { id: "grilled-chicken", name: "Grilled Chicken", group: "Protein", image: img("photo-1532550907401-a500c9a57435"), calories: 165, protein: 31, carbs: 0, fat: 4, price: 90 },
    { id: "paneer", name: "Grilled Paneer", group: "Protein", image: img("photo-1631452180519-c014fe946bc7"), calories: 190, protein: 18, carbs: 3, fat: 12, price: 80 },
    { id: "tofu", name: "Sesame Tofu", group: "Protein", image: img("photo-1546069901-ba9599a7e63c"), calories: 130, protein: 14, carbs: 4, fat: 7, price: 70 },
    { id: "boiled-egg", name: "Boiled Eggs", group: "Protein", image: img("photo-1482049016688-2d3e1b311543"), calories: 140, protein: 13, carbs: 1, fat: 10, price: 40 },
    { id: "chickpeas", name: "Chickpeas", group: "Protein", image: img("photo-1515543237350-b3eea1ec8082"), calories: 140, protein: 8, carbs: 22, fat: 2, price: 45 },
    // Vegetables
    { id: "broccoli", name: "Charred Broccoli", group: "Vegetables", image: img("photo-1459411621453-7b03977f4bfc"), calories: 45, protein: 4, carbs: 8, fat: 0, price: 35 },
    { id: "peppers", name: "Roasted Peppers", group: "Vegetables", image: img("photo-1563565375-f3fdfdbefa83"), calories: 35, protein: 1, carbs: 7, fat: 0, price: 30 },
    { id: "cherry-tomato", name: "Cherry Tomatoes", group: "Vegetables", image: img("photo-1592841200221-a6898f307baa"), calories: 25, protein: 1, carbs: 5, fat: 0, price: 30 },
    { id: "cucumber", name: "Cucumber", group: "Vegetables", image: img("photo-1449300079323-02e209d9d3a6"), calories: 15, protein: 1, carbs: 3, fat: 0, price: 20 },
    { id: "sweet-potato", name: "Roasted Sweet Potato", group: "Vegetables", image: img("photo-1596097635121-14b63b7a0c19"), calories: 110, protein: 2, carbs: 26, fat: 0, price: 40 },
    // Toppings
    { id: "avocado", name: "Avocado", group: "Toppings", image: img("photo-1523049673857-eb18f1d7b578"), calories: 160, protein: 2, carbs: 9, fat: 15, price: 70 },
    { id: "feta", name: "Feta Crumble", group: "Toppings", image: img("photo-1486297678162-eb2a19b0a32d"), calories: 100, protein: 6, carbs: 1, fat: 8, price: 50 },
    { id: "seeds", name: "Toasted Seeds", group: "Toppings", image: img("photo-1508061253366-f7da158b6d46"), calories: 90, protein: 4, carbs: 4, fat: 7, price: 30 },
    { id: "olives", name: "Kalamata Olives", group: "Toppings", image: img("photo-1611171711912-e3f6b536f532"), calories: 60, protein: 0, carbs: 3, fat: 6, price: 40 },
    // Sauces
    { id: "mint-yoghurt", name: "Mint Yoghurt", group: "Sauces", image: img("photo-1488477181946-6428a0291777"), calories: 45, protein: 3, carbs: 4, fat: 2, price: 25 },
    { id: "tahini", name: "Tahini Drizzle", group: "Sauces", image: img("photo-1594322436404-5a0526db4d13"), calories: 90, protein: 3, carbs: 3, fat: 8, price: 35 },
    { id: "balsamic", name: "Balsamic Glaze", group: "Sauces", image: img("photo-1474979266404-7eaacbcd87c5"), calories: 40, protein: 0, carbs: 9, fat: 0, price: 25 },
    { id: "paprika-aioli", name: "Smoked Paprika Aioli", group: "Sauces", image: img("photo-1552332386-f8dd00dc2f85"), calories: 110, protein: 1, carbs: 2, fat: 11, price: 30 },
];
