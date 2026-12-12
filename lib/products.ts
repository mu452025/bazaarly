
export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  cat: string;
  desc: string;
  emoji: string;
  department?: string;
  subcategory?: string;
};

const data: [string, string, number, string][] = [
  ["Dishwashing Liquid 250ml", "Dishwashing Liquid", 130, "Daily use pack."],
  ["Dishwashing Liquid 500ml", "Dishwashing Liquid", 250, "Bartan chamkane wala liquid."],
  ["Dishwashing Liquid 1L", "Dishwashing Liquid", 450, "Family size."],
  ["Dishwashing Liquid 5L", "Dishwashing Liquid", 1900, "Large family pack."],
  ["Lemon Dishwashing Liquid 500ml", "Dishwashing Liquid", 270, "Lemon fragrance."],
  ["Dishwashing Paste 400g", "Dishwashing Liquid", 180, "Thick cleaning paste."],
  ["Dishwashing Bar (Pack of 3)", "Dishwashing Liquid", 120, "Dish cleaning bars."],
  ["Floor Cleaner 500ml", "Floor Cleaner", 220, "Floor cleaning."],
  ["Floor Cleaner 1L", "Floor Cleaner", 400, "Family size."],
  ["Floor Cleaner 5L", "Floor Cleaner", 1700, "Large pack."],
  ["Lavender Floor Cleaner 1L", "Floor Cleaner", 420, "Lavender fragrance."],
  ["Pine Floor Cleaner 1L", "Floor Cleaner", 420, "Pine fragrance."],
  ["Tile Cleaner 750ml", "Floor Cleaner", 350, "Tile cleaning."],
  ["Toilet Cleaner 500ml", "Toilet Cleaner", 220, "Toilet cleaning."],
  ["Toilet Cleaner 750ml", "Toilet Cleaner", 300, "Strong toilet cleaner."],
  ["Toilet Cleaner 1L", "Toilet Cleaner", 380, "Family size."],
  ["Toilet Bowl Gel 500ml", "Toilet Cleaner", 260, "Toilet bowl gel."],
  ["Toilet Freshener Block (Pack of 2)", "Toilet Cleaner", 160, "Fresh fragrance."],
  ["Drain Opener 500g", "Toilet Cleaner", 350, "Drain cleaning."],
  ["Glass Cleaner 250ml", "Glass Cleaner", 160, "Glass and mirrors."],
  ["Glass Cleaner 500ml", "Glass Cleaner", 280, "Streak-free shine."],
  ["Glass Cleaner 1L", "Glass Cleaner", 480, "Large pack."],
  ["Mirror Cleaner Spray 400ml", "Glass Cleaner", 250, "Spray bottle."],
  ["Glass Cleaning Wipes (Pack of 20)", "Glass Cleaner", 300, "Ready-to-use wipes."],
  ["Multipurpose Cleaner 500ml", "Multipurpose Cleaner", 240, "All-purpose cleaning."],
  ["Multipurpose Cleaner 1L", "Multipurpose Cleaner", 420, "Family size."],
  ["Kitchen Degreaser 500ml", "Multipurpose Cleaner", 300, "Kitchen grease cleaning."],
  ["Bathroom Cleaner 750ml", "Multipurpose Cleaner", 330, "Bathroom cleaning."],
  ["Disinfectant Spray 400ml", "Multipurpose Cleaner", 350, "Disinfectant spray."],
  ["Furniture Polish 300ml", "Multipurpose Cleaner", 280, "Furniture shine."],
  ["Scrub Sponge (Pack of 3)", "Brushes & Sponges", 150, "Scrub sponges."],
  ["Scrub Sponge (Pack of 6)", "Brushes & Sponges", 270, "Value pack."],
  ["Steel Wire Scrubber (Pack of 3)", "Brushes & Sponges", 120, "Steel scrubbers."],
  ["Toilet Brush with Holder", "Brushes & Sponges", 350, "Brush with holder."],
  ["Bottle Cleaning Brush", "Brushes & Sponges", 180, "Bottle cleaning."],
  ["Floor Scrubbing Brush", "Brushes & Sponges", 300, "Floor scrubbing."],
  ["Dish Brush with Handle", "Brushes & Sponges", 160, "Dish cleaning brush."],
  ["Cleaning Sponge (Pack of 10)", "Brushes & Sponges", 250, "Cleaning sponges."],
  ["Laundry Detergent 500g", "Laundry", 280, "Washing powder."],
  ["Laundry Detergent 1kg", "Laundry", 500, "Family size powder."],
  ["Laundry Detergent 3kg", "Laundry", 1350, "Large pack."],
  ["Liquid Detergent 1L", "Laundry", 650, "Liquid detergent."],
  ["Fabric Softener 1L", "Laundry", 450, "Soft and fresh clothes."],
  ["Stain Remover 500ml", "Laundry", 350, "Stain remover."],
  ["Laundry Bleach 1L", "Laundry", 280, "Laundry bleach."],
  ["Laundry Soap Bar (Pack of 3)", "Laundry", 180, "Laundry soap."],
  ["Cleaning Cloth (Pack of 5)", "Household Accessories", 200, "Microfiber cloths."],
  ["Dust Mop", "Household Accessories", 550, "Dust cleaning mop."],
  ["Floor Wiper", "Household Accessories", 450, "Rubber floor wiper."],
  ["Dustpan with Brush", "Household Accessories", 300, "Dustpan set."],
  ["Broom (Jharoo)", "Household Accessories", 250, "Household broom."],
  ["Mop Bucket", "Household Accessories", 900, "Mop bucket."],
  ["Rubber Gloves", "Household Accessories", 150, "Cleaning gloves."],
  ["Garbage Bags (Pack of 30)", "Household Accessories", 220, "Garbage bags."]
];

const emojis: Record<string, string> = {
  "Dishwashing Liquid": "🧽",
  "Floor Cleaner": "🧹",
  "Toilet Cleaner": "🚽",
  "Glass Cleaner": "🪟",
  "Multipurpose Cleaner": "🧴",
  "Brushes & Sponges": "🧼",
  "Laundry": "👕",
  "Household Accessories": "🏠"
};

const clothingData: [string, string, string, number, string, string][] = [
  ["Basic Cotton T-Shirt", "Men's Clothing", "T-Shirts", 1200, "Comfortable everyday cotton T-shirt.", "👕"],
  ["Men's Casual Shirt", "Men's Clothing", "Shirts", 2200, "Smart casual shirt for daily wear.", "👔"],
  ["Men's Denim Jeans", "Men's Clothing", "Jeans", 2800, "Classic denim jeans.", "👖"],

  ["Women's Casual Top", "Women's Clothing", "Tops", 1600, "Stylish everyday casual top.", "👚"],
  ["Women's Kurti", "Women's Clothing", "Kurtis", 2400, "Comfortable everyday kurti.", "👗"],
  ["Women's Jeans", "Women's Clothing", "Jeans", 2900, "Modern fit denim jeans.", "👖"],

  ["Kids T-Shirt", "Kids' Clothing", "T-Shirts", 850, "Soft everyday T-shirt for kids.", "👕"],
  ["Kids Casual Shirt", "Kids' Clothing", "Shirts", 1100, "Casual shirt for children.", "👔"],
  ["Kids Trousers", "Kids' Clothing", "Trousers", 1300, "Comfortable kids trousers.", "👖"],

  ["Casual Sneakers", "Shoes & Accessories", "Shoes", 3200, "Everyday casual sneakers.", "👟"],
  ["Classic Sports Shoes", "Shoes & Accessories", "Sports Shoes", 3800, "Comfortable sports shoes.", "👟"],
  ["Everyday Backpack", "Shoes & Accessories", "Accessories", 1800, "Useful everyday backpack.", "🎒"]
];

const homeProducts: Product[] = data.map(
  ([name, category, price, description], index) => ({
    id: index + 1,
    name,
    category,
    price,
    description,
    cat: category,
    desc: description,
    emoji: emojis[category] || "🧴",
    department: "Home & Cleaning",
    subcategory: category
  })
);

const clothingProducts: Product[] = clothingData.map(
  ([name, category, subcategory, price, description, emoji], index) => ({
    id: data.length + index + 1,
    name,
    category,
    price,
    description,
    cat: category,
    desc: description,
    emoji,
    department: "Clothing & Fashion",
    subcategory
  })
);

export const products: Product[] = [
  ...homeProducts,
  ...clothingProducts
];

export const PRODUCTS = products;

export const CATEGORIES = Array.from(
  new Set(products.map((product) => product.cat))
);

export const rs = (amount: number) =>
  "Rs. " + amount.toLocaleString("en-PK");

export function getProduct(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}
