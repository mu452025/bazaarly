export type Product = {
  id: number;
  name: string;
  category: string;
  price: number; // Rs
  description: string;
};

const data: [string, string, number, string][] = [
  // Dishwashing Liquid
  ["Dishwashing Liquid 250ml", "Dishwashing Liquid", 130, "Chhota pack, rozana istemal ke liye."],
  ["Dishwashing Liquid 500ml", "Dishwashing Liquid", 250, "Bartan chamkane wala liquid."],
  ["Dishwashing Liquid 1L", "Dishwashing Liquid", 450, "Family size dishwashing liquid."],
  ["Dishwashing Liquid 5L", "Dishwashing Liquid", 1900, "Bara pack, hotel aur ghar dono ke liye."],
  ["Lemon Dishwashing Liquid 500ml", "Dishwashing Liquid", 270, "Lemon khushbu, chikna door."],
  ["Dishwashing Paste 400g", "Dishwashing Liquid", 180, "Gaarha paste, pakki hui chikna ke liye."],
  ["Dishwashing Bar (Pack of 3)", "Dishwashing Liquid", 120, "Tikya style dish bar."],

  // Floor Cleaner
  ["Floor Cleaner 500ml", "Floor Cleaner", 220, "Farsh ki safai ke liye."],
  ["Floor Cleaner 1L", "Floor Cleaner", 400, "Family size floor cleaner."],
  ["Floor Cleaner 5L", "Floor Cleaner", 1700, "Bara pack, poore ghar ke liye."],
  ["Lavender Floor Cleaner 1L", "Floor Cleaner", 420, "Lavender khushbu."],
  ["Pine Floor Cleaner 1L", "Floor Cleaner", 420, "Pine khushbu, jaraseem khatam."],
  ["Tile Cleaner 750ml", "Floor Cleaner", 350, "Tiles ke daagh saaf karta hai."],

  // Toilet Cleaner
  ["Toilet Cleaner 500ml", "Toilet Cleaner", 220, "Toilet ke daagh saaf karta hai."],
  ["Toilet Cleaner 750ml", "Toilet Cleaner", 300, "Majboot toilet cleaner."],
  ["Toilet Cleaner 1L", "Toilet Cleaner", 380, "Family size toilet cleaner."],
  ["Toilet Bowl Gel 500ml", "Toilet Cleaner", 260, "Gel formula, bowl par chipakta hai."],
  ["Toilet Freshener Block (Pack of 2)", "Toilet Cleaner", 160, "Lambay waqt tak khushbu."],
  ["Drain Opener 500g", "Toilet Cleaner", 350, "Bandh naali kholne ke liye."],

  // Glass Cleaner
  ["Glass Cleaner 250ml", "Glass Cleaner", 160, "Sheeshe aur mirror ke liye."],
  ["Glass Cleaner 500ml", "Glass Cleaner", 280, "Streak-free chamak."],
  ["Glass Cleaner 1L", "Glass Cleaner", 480, "Bara pack, dukan aur ghar ke liye."],
  ["Mirror Cleaner Spray 400ml", "Glass Cleaner", 250, "Spray bottle ke saath."],
  ["Glass Cleaning Wipes (Pack of 20)", "Glass Cleaner", 300, "Tayyar wipes, aasan istemal."],

  // Multipurpose Cleaner
  ["Multipurpose Cleaner 500ml", "Multipurpose Cleaner", 240, "Har jagah istemal hone wala cleaner."],
  ["Multipurpose Cleaner 1L", "Multipurpose Cleaner", 420, "Family size multipurpose cleaner."],
  ["Kitchen Degreaser 500ml", "Multipurpose Cleaner", 300, "Chulhe aur kitchen ki chikna ke liye."],
  ["Bathroom Cleaner 750ml", "Multipurpose Cleaner", 330, "Bathroom ke daagh aur jam gaya mail."],
  ["Disinfectant Spray 400ml", "Multipurpose Cleaner", 350, "Jaraseem khatam karne wala spray."],
  ["Furniture Polish 300ml", "Multipurpose Cleaner", 280, "Lakri ke furniture ki chamak."],

  // Brushes & Sponges
  ["Scrub Sponge (Pack of 3)", "Brushes & Sponges", 150, "Mazboot scrub sponge."],
  ["Scrub Sponge (Pack of 6)", "Brushes & Sponges", 270, "Bara pack, sasta paray."],
  ["Steel Wire Scrubber (Pack of 3)", "Brushes & Sponges", 120, "Jale hue bartan ke liye."],
  ["Toilet Brush with Holder", "Brushes & Sponges", 350, "Stand ke saath toilet brush."],
  ["Bottle Cleaning Brush", "Brushes & Sponges", 180, "Lambi bottle andar se saaf."],
  ["Floor Scrubbing Brush", "Brushes & Sponges", 300, "Lamba handle, farsh ragarne ke liye."],
  ["Dish Brush with Handle", "Brushes & Sponges", 160, "Handle wala bartan brush."],
  ["Cleaning Sponge (Pack of 10)", "Brushes & Sponges", 250, "Rozana kaam ke sponges."],

  // Laundry
  ["Laundry Detergent 500g", "Laundry", 280, "Kapre dhone ka powder."],
  ["Laundry Detergent 1kg", "Laundry", 500, "Family size powder."],
  ["Laundry Detergent 3kg", "Laundry", 1350, "Bara pack, poore mahine ke liye."],
  ["Liquid Detergent 1L", "Laundry", 650, "Mashin aur haath dono ke liye."],
  ["Fabric Softener 1L", "Laundry", 450, "Kapre naram aur khushbudar."],
  ["Stain Remover 500ml", "Laundry", 350, "Zidd daagh nikalne ke liye."],
  ["Laundry Bleach 1L", "Laundry", 280, "Safaid kapre chamkane ke liye."],
  ["Laundry Soap Bar (Pack of 3)", "Laundry", 180, "Kapre dhone ka sabun."],

  // Household Accessories
  ["Cleaning Cloth (Pack of 5)", "Household Accessories", 200, "Soft microfiber cloths."],
  ["Dust Mop", "Household Accessories", 550, "Dhool saaf karne ke liye."],
  ["Floor Wiper", "Household Accessories", 450, "Rubber wiper, pani khenchne ke liye."],
  ["Dustpan with Brush", "Household Accessories", 300, "Jharoo aur ghera set."],
  ["Broom (Jharoo)", "Household Accessories", 250, "Mazboot jharoo."],
  ["Mop Bucket", "Household Accessories", 900, "Pocha nichorne wali bucket."],
  ["Rubber Gloves", "Household Accessories", 150, "Kaam karte waqt haath bachayen."],
  ["Garbage Bags (Pack of 30)", "Household Accessories", 220, "Bade size ke kachra bags."],
];

export const products: Product[] = data.map(
  ([name, category, price, description], i) => ({
    id: i + 1,
    name,
    category,
    price,
    description,
  })
);

export function getProduct(id: number) {
  return products.find((p) => p.id === id);
}