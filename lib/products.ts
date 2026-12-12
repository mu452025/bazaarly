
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
  sizes?: string[];
  sizeLabel?: string;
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
  ["Glass Cleaner 500ml", "Glass Cleaner", 280, "Glass and mirrors."],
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

const clothingData: {
  name: string;
  category: string;
  subcategory: string;
  price: number;
  description: string;
  emoji: string;
  sizes?: string[];
  sizeLabel?: string;
}[] = [
  {
    name: "Basic Cotton T-Shirt",
    category: "Men's Clothing",
    subcategory: "T-Shirts",
    price: 1200,
    description: "Comfortable everyday cotton T-shirt.",
    emoji: "👕",
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizeLabel: "Select Size"
  },
  {
    name: "Men's Casual Shirt",
    category: "Men's Clothing",
    subcategory: "Shirts",
    price: 2200,
    description: "Smart casual shirt for daily wear.",
    emoji: "👔",
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizeLabel: "Select Size"
  },
  {
    name: "Men's Denim Jeans",
    category: "Men's Clothing",
    subcategory: "Jeans",
    price: 2800,
    description: "Classic denim jeans.",
    emoji: "👖",
    sizes: ["28", "30", "32", "34", "36", "38", "40"],
    sizeLabel: "Select Waist Size"
  },
  {
    name: "Women's Casual Top",
    category: "Women's Clothing",
    subcategory: "Tops",
    price: 1600,
    description: "Stylish everyday casual top.",
    emoji: "👚",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    sizeLabel: "Select Size"
  },
  {
    name: "Women's Kurti",
    category: "Women's Clothing",
    subcategory: "Kurtis",
    price: 2400,
    description: "Comfortable everyday kurti.",
    emoji: "👗",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    sizeLabel: "Select Size"
  },
  {
    name: "Women's Jeans",
    category: "Women's Clothing",
    subcategory: "Jeans",
    price: 2900,
    description: "Modern fit denim jeans.",
    emoji: "👖",
    sizes: ["26", "28", "30", "32", "34", "36"],
    sizeLabel: "Select Waist Size"
  },
  {
    name: "Kids T-Shirt",
    category: "Kids' Clothing",
    subcategory: "T-Shirts",
    price: 850,
    description: "Soft everyday T-shirt for kids.",
    emoji: "👕",
    sizes: ["2-3 Years", "4-5 Years", "6-7 Years", "8-9 Years", "10-11 Years", "12-13 Years"],
    sizeLabel: "Select Age"
  },
  {
    name: "Kids Casual Shirt",
    category: "Kids' Clothing",
    subcategory: "Shirts",
    price: 1100,
    description: "Casual shirt for children.",
    emoji: "👔",
    sizes: ["2-3 Years", "4-5 Years", "6-7 Years", "8-9 Years", "10-11 Years", "12-13 Years"],
    sizeLabel: "Select Age"
  },
  {
    name: "Kids Trousers",
    category: "Kids' Clothing",
    subcategory: "Trousers",
    price: 1300,
    description: "Comfortable kids trousers.",
    emoji: "👖",
    sizes: ["2-3 Years", "4-5 Years", "6-7 Years", "8-9 Years", "10-11 Years", "12-13 Years"],
    sizeLabel: "Select Age"
  },
  {
    name: "Casual Sneakers",
    category: "Shoes & Accessories",
    subcategory: "Shoes",
    price: 3200,
    description: "Everyday casual sneakers.",
    emoji: "👟",
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    sizeLabel: "Select Shoe Size"
  },
  {
    name: "Classic Sports Shoes",
    category: "Shoes & Accessories",
    subcategory: "Sports Shoes",
    price: 3800,
    description: "Comfortable sports shoes.",
    emoji: "👟",
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    sizeLabel: "Select Shoe Size"
  },
  {
    name: "Everyday Backpack",
    category: "Shoes & Accessories",
    subcategory: "Accessories",
    price: 1800,
    description: "Useful everyday backpack.",
    emoji: "🎒"
  }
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
  (item, index) => ({
    id: data.length + index + 1,
    name: item.name,
    category: item.category,
    price: item.price,
    description: item.description,
    cat: item.category,
    desc: item.description,
    emoji: item.emoji,
    department: "Clothing & Fashion",
    subcategory: item.subcategory,
    sizes: item.sizes,
    sizeLabel: item.sizeLabel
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
