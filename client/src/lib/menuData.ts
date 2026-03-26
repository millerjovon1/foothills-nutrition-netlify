// Foothills Nutrition — Full Menu Data
// Source: https://foothills-nutrition-maryville.cloveronline.com/menu/all

export interface MenuItem {
  name: string;
  price: string;
  flavors?: string;
  description?: string;
  highlight?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  icon: string;
  description: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "loaded-teas",
    label: "Loaded Teas",
    icon: "🍵",
    description: "200mg caffeine · 24 calories · Zero sugar · Vitamins B6 & B12 · Thermogenic fat burner & metabolism boost",
    items: [
      { name: "Acai Berry", price: "$8.00", flavors: "Acai Berry" },
      { name: "Bahama Mama", price: "$8.00", flavors: "Orange Pineapple, Cherry Limeade" },
      { name: "Black Pearl", price: "$8.00", flavors: "Blue Blast, Grape" },
      { name: "Blue Thunder", price: "$8.00", flavors: "Blue Raspberry" },
      { name: "Bulldog Blast", price: "$8.00", flavors: "Pomegranate" },
      { name: "Captain America", price: "$8.00", flavors: "Blue Blast, Strawberry" },
      { name: "Cherry Jolly Rancher", price: "$8.00", flavors: "Cherry" },
      { name: "Cotton Candy", price: "$8.00", flavors: "Blue Raspberry, Strawberry" },
      { name: "Cran Grape", price: "$8.00", flavors: "Cranberry, Grape" },
      { name: "Cucumber Melon", price: "$8.00", flavors: "Cucumber, Melon" },
      { name: "Cucumber Watermelon", price: "$8.00", flavors: "Cucumber, Watermelon" },
      { name: "Everest", price: "$8.00", flavors: "Cherry, Grape" },
      { name: "Fanta", price: "$8.00", flavors: "Orange, Melon" },
      { name: "Firecracker", price: "$8.00", flavors: "Orange, Watermelon" },
      { name: "Grape Jolly Rancher", price: "$8.00", flavors: "Grape" },
      { name: "Hurricane", price: "$8.00", flavors: "Pina Colada, Watermelon" },
      { name: "Jingle Bell Juice", price: "$8.00", flavors: "Rainbow Candy" },
      { name: "Melon Bomb", price: "$8.00", flavors: "Melon, Watermelon" },
      { name: "Miami Vice", price: "$8.00", flavors: "Pina Colada, Strawberry" },
      { name: "Peach Passion", price: "$8.00", flavors: "Peach" },
      { name: "Peppa Pig", price: "$8.00", flavors: "Pina Colada, Rainbow Candy" },
      { name: "Pineapple Mango", price: "$8.00", flavors: "Pineapple, Mango" },
      { name: "Pineapple Melon", price: "$8.00", flavors: "Pineapple, Melon" },
      { name: "Rebel Yell", price: "$8.00", flavors: "Blue Blast, Cherry" },
      { name: "Red Dirt", price: "$8.00", flavors: "Grape, Cherry, Blue Blast" },
      { name: "Strawberry Jolly Rancher", price: "$8.00", flavors: "Strawberry" },
      { name: "Tropical Rainbow", price: "$8.00", flavors: "Strawberry, Grape, Blue Blast" },
      { name: "Unicorn", price: "$8.00", flavors: "Blue Blast, Watermelon" },
      { name: "Warhead", price: "$8.00", flavors: "Strawberry, Cherry Limeade" },
      { name: "Watermelon Jolly Rancher", price: "$8.00", flavors: "Watermelon" },
    ],
  },
  {
    id: "specialty-teas",
    label: "Specialty Teas",
    icon: "✨",
    description: "115mg caffeine · 100 calories · 17g Whey protein · Zero sugar · 9 net carbs · Great post-workout with collagen & biotin",
    items: [
      { name: "Beach Babe", price: "$9.00", flavors: "Peach Mango Protein, Strawberry" },
      { name: "Beetle Juice", price: "$9.00", flavors: "Wild Berry Protein, Grape" },
      { name: "Casanova", price: "$9.00", flavors: "Wild Berry Protein, Peach Mango Protein, Blue Blast" },
      { name: "Galaxy", price: "$9.00", flavors: "Wild Berry Protein, Grape" },
      { name: "Hasselhoff", price: "$9.00", flavors: "Wild Berry Protein, Coconut" },
      { name: "Jimmy Buffet", price: "$9.00", flavors: "Peach Mango Protein, Pina Colada" },
      { name: "Nola Vamp", price: "$9.00", flavors: "Peach Mango Protein, Cherry" },
      { name: "Pretty n Pink", price: "$9.00", flavors: "Wild Berry Protein" },
      { name: "Pretty Peachy", price: "$9.00", flavors: "Peach Mango Protein" },
      { name: "Princess", price: "$9.00", flavors: "Wild Berry Protein, Peach Mango Protein" },
      { name: "Southern Belle", price: "$9.00", flavors: "Peach Mango Protein, Watermelon" },
    ],
  },
  {
    id: "shakes",
    label: "Meal Replacement Shakes",
    icon: "🥤",
    description: "Dairy free · Low sugar & low carb · 5–10g sugar · 15g net carbs · 24–27g plant-based protein",
    items: [
      { name: "Meal Replacement Shake", price: "$9.00", description: "Ask about today's flavors! Dairy free, low sugar, packed with plant-based protein." },
      { name: "Shake & Specialty Tea Combo", price: "$15.50", description: "Your favorite shake paired with a Specialty Tea." },
      { name: "Shake & Loaded Tea Combo", price: "$14.50", description: "Your favorite shake paired with a Loaded Tea." },
    ],
  },
  {
    id: "boost-drinks",
    label: "Boost Drinks",
    icon: "⚡",
    description: "Zero sugar · NO caffeine · Packed with Zinc, Echinacea & Vitamin C · Probiotics for gut health · Great for immunity & energy",
    items: [
      { name: "Aquarius", price: "$9.00", flavors: "Blue Blast, Coconut" },
      { name: "Aries", price: "$9.00", flavors: "Strawberry, Watermelon" },
      { name: "Capricorn", price: "$9.00", flavors: "Raspberry Lemonade" },
      { name: "Gemini", price: "$9.00", flavors: "Pineapple" },
      { name: "Leo", price: "$9.00", flavors: "Cherry Limeade" },
      { name: "Libra", price: "$9.00", flavors: "Strawberry Limeade" },
      { name: "Pisces", price: "$9.00", flavors: "Blue Raspberry, Passion Fruit" },
      { name: "Sagittarius", price: "$9.00", flavors: "Blue Blast, Peach" },
      { name: "Scorpio", price: "$9.00", flavors: "Raspberry" },
      { name: "Taurus", price: "$9.00", flavors: "Blackberry, Pomegranate" },
      { name: "The Fourth Sign", price: "$9.00", flavors: "Rainbow Candy" },
      { name: "Virgo", price: "$9.00", flavors: "Grape, Rainbow Candy" },
    ],
  },
  {
    id: "beauty-boost",
    label: "Beauty Tea",
    icon: "💅",
    description: "115mg caffeine · Contains vitamins A, C & E · Supports skin elasticity · Great for hair, skin & nails",
    items: [
      { name: "Beauty Tea", price: "$9.00", description: "Supports skin elasticity and reduces wrinkles and fine lines. Great for hair, skin, and nails." },
    ],
  },
  {
    id: "kids",
    label: "Kids Hydration",
    icon: "🌟",
    description: "Zero caffeine · Low sugar · Packed with electrolytes · Great for kids!",
    items: [
      { name: "Aqua Man", price: "$5.00", flavors: "Grape, Blue Blast" },
      { name: "Barbie", price: "$5.00", flavors: "Strawberry" },
      { name: "Bat Man", price: "$5.00", flavors: "Grape" },
      { name: "Captain America", price: "$5.00", flavors: "Strawberry, Blue Blast" },
      { name: "Cat Boy", price: "$5.00", flavors: "Blue Blast" },
      { name: "Cinderella", price: "$5.00", flavors: "Blue Raspberry" },
      { name: "Iron Man", price: "$5.00", flavors: "Strawberry Lemonade" },
      { name: "Little Mermaid", price: "$5.00", flavors: "Orange, Blue Blast" },
      { name: "Nemo", price: "$5.00", flavors: "Orange, Pineapple" },
      { name: "Peppa Pig", price: "$5.00", flavors: "Rainbow Candy, Pina Colada" },
      { name: "Spider-Man", price: "$5.00", flavors: "Cherry Limeade" },
      { name: "Wonder Woman", price: "$5.00", flavors: "Orange, Strawberry, Blue Blast" },
    ],
  },
  {
    id: "add-ons",
    label: "Add-Ons",
    icon: "➕",
    description: "Customize your drink with health-boosting add-ons",
    items: [
      { name: "Aloe", price: "$1.00" },
      { name: "Probiotic", price: "$1.50" },
      { name: "Herbal Tea", price: "$1.00" },
      { name: "Hydration", price: "$2.00" },
      { name: "Beauty Boost", price: "$2.00" },
      { name: "Best Defense", price: "$2.00" },
      { name: "Extra Flavor", price: "$2.00" },
      { name: "Extra Protein", price: "$2.50" },
      { name: "Fat Release", price: "$2.50" },
      { name: "Lift Off", price: "$2.60" },
      { name: "Mega Up Size", price: "$2.50" },
    ],
  },
];

export const hours = [
  { day: "Monday", time: "7:00 AM – 4:00 PM" },
  { day: "Tuesday", time: "7:00 AM – 4:00 PM" },
  { day: "Wednesday", time: "7:00 AM – 2:00 PM" },
  { day: "Thursday", time: "7:00 AM – 4:00 PM" },
  { day: "Friday", time: "7:00 AM – 4:00 PM" },
  { day: "Saturday", time: "9:00 AM – 2:00 PM" },
  { day: "Sunday", time: "11:00 AM – 3:00 PM" },
];
