import { Dish } from '@/types'

const IMG = {
  thali: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&q=80',
  dal: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80',
  paneer: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80',
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80',
  dosa: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=500&q=80',
  idli: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80',
  roll: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=80',
  noodles: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=500&q=80',
  momo: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=500&q=80',
  burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
  pizza: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
  salad: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80',
  samosa: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=500&q=80',
  chai: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=500&q=80',
  paratha: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=500&q=80',
  kebab: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80',
  dessert: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=500&q=80',
  taco: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=500&q=80',
  pasta: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=500&q=80',
  chickenBowl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=500&q=80',
  sweet: 'https://images.unsplash.com/photo-1605197161470-5d2a9af0ac7e?auto=format&fit=crop&w=500&q=80',
  chole: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=500&q=80',
  coffee: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80',
  fries: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=500&q=80',
}

const DEFAULT_SIZES = [
  { id: 'reg', label: 'Regular', priceDelta: 0 },
  { id: 'lrg', label: 'Large (+35% portion)', priceDelta: 50 },
]

const DEFAULT_ADDONS = [
  { id: 'a1', label: 'Extra Butter / Ghee', priceDelta: 20 },
  { id: 'a2', label: 'Mint Chutney & Raita', priceDelta: 25 },
  { id: 'a3', label: 'Extra Protein Topping', priceDelta: 45 },
]

const SPICE = ['Mild', 'Medium', 'Desi Hot']

function mk(
  id: string,
  restaurantId: string,
  name: string,
  category: string,
  price: number,
  vegType: 'veg' | 'non-veg',
  image: string,
  description: string,
  opts?: Partial<Dish>
): Dish {
  return {
    id,
    restaurantId,
    name,
    category,
    price,
    vegType,
    image,
    description,
    rating: opts?.rating ?? 4.4,
    isBestseller: opts?.isBestseller,
    studentPrice: opts?.studentPrice,
    calories: opts?.calories ?? 420,
    proteinGrams: opts?.proteinGrams ?? (vegType === 'veg' ? 14 : 24),
    sizes: opts?.sizes,
    addons: opts?.addons,
    spiceLevels: opts?.spiceLevels,
  }
}

export const DISHES: Dish[] = [
  // r1 SpiceRoute Kitchen (8 dishes, budget kitchen)
  mk('d1', 'r1', 'Mini Dal Makhani Rice Meal', 'Student Menu', 135, 'veg', IMG.dal, 'Creamy black dal over fragrant jeera rice with pickled onions.', { studentPrice: 89, isBestseller: true, spiceLevels: SPICE }),
  mk('d2', 'r1', 'Campus Chicken Curry Bowl', 'Student Menu', 165, 'non-veg', IMG.chickenBowl, 'Homestyle chicken gravy served with steamed basmati rice.', { studentPrice: 119, spiceLevels: SPICE, addons: DEFAULT_ADDONS }),
  mk('d3', 'r1', 'Paneer Tikka Masala Thali', 'Thalis & Combos', 219, 'veg', IMG.thali, 'Paneer tikka masala, dal tadka, 2 butter rotis, jeera rice & gulab jamun.', { isBestseller: true, sizes: DEFAULT_SIZES, addons: DEFAULT_ADDONS }),
  mk('d4', 'r1', 'Smoky Butter Chicken Bowl', 'Bestsellers', 229, 'non-veg', IMG.thali, 'Rich makhani gravy with char-grilled chicken and jeera rice.', { isBestseller: true, sizes: DEFAULT_SIZES, spiceLevels: SPICE }),
  mk('d5', 'r1', 'Rajma Masala & 2 Tandoori Rotis', 'Main Course', 159, 'veg', IMG.dal, 'Thick spiced rajma paired with crisp whole wheat tandoori rotis.', { studentPrice: 99 }),
  mk('d6', 'r1', 'Hyderabadi Chicken Dum Biryani', 'Biryani', 249, 'non-veg', IMG.biryani, 'Long-grain basmati layered with marinated chicken & saffron.', { sizes: DEFAULT_SIZES, addons: DEFAULT_ADDONS }),
  mk('d7', 'r1', 'Garlic Naan (2 pcs)', 'Breads & Sides', 79, 'veg', IMG.paratha, 'Fluffy tandoor-baked naan brushed with roasted garlic butter.'),
  mk('d8', 'r1', 'Salted Jeera Chaas', 'Beverages', 45, 'veg', IMG.chai, 'Chilled buttermilk tempered with roasted cumin and mint.'),

  // r2 Dosa Junction Express (8 dishes, budget kitchen)
  mk('d9', 'r2', 'Student Mini Tiffin Combo', 'Student Menu', 105, 'veg', IMG.idli, '2 steamed idlis, 1 medu vada, mini pongal & coconut chutney.', { studentPrice: 69, isBestseller: true }),
  mk('d10', 'r2', 'Pocket Masala Dosa', 'Student Menu', 110, 'veg', IMG.dosa, 'Crisp golden dosa stuffed with spiced potato masala and sambar.', { studentPrice: 79, addons: DEFAULT_ADDONS }),
  mk('d11', 'r2', 'Ghee Podi Masala Dosa', 'Bestsellers', 139, 'veg', IMG.dosa, 'Roasted in pure cow ghee with fiery gunpowder podi & potato filling.', { isBestseller: true, spiceLevels: SPICE }),
  mk('d12', 'r2', 'Mysore Cheese Onion Dosa', 'Special Dosas', 159, 'veg', IMG.dosa, 'Tangy red Mysore chutney spread with melted cheddar and crisp onions.'),
  mk('d13', 'r2', '2 Idli + 1 Vada Sambar Dip', 'South Indian Classics', 89, 'veg', IMG.idli, 'Pillowy soft idlis & crispy medu vada drenched in hot drumstick sambar.'),
  mk('d14', 'r2', 'Rava Kesari Bath', 'Desserts', 65, 'veg', IMG.sweet, 'Warm saffron-infused semolina dessert studded with roasted cashews.'),
  mk('d15', 'r2', 'Authentic Filter Kaapi', 'Beverages', 49, 'veg', IMG.coffee, 'Freshly brewed brass-filter decoction frothed with hot milk.', { isBestseller: true }),
  mk('d16', 'r2', 'Curd Rice with Pomegranate', 'Rice Bowls', 95, 'veg', IMG.thali, 'Cool tempered yogurt rice with mustard, curry leaves & pomegranate pearls.'),

  // r3 RollCraft Co. (7 dishes, budget kitchen)
  mk('d17', 'r3', 'Classic Aloo Tikki Roll', 'Student Menu', 119, 'veg', IMG.roll, 'Crispy spiced potato patty wrapped in flaky paratha with mint mayo.', { studentPrice: 79, isBestseller: true, spiceLevels: SPICE }),
  mk('d18', 'r3', 'Single Egg Chicken Roll', 'Student Menu', 149, 'non-veg', IMG.roll, 'Juicy charred chicken tikka over an egg-lined laccha paratha.', { studentPrice: 99, spiceLevels: SPICE, addons: DEFAULT_ADDONS }),
  mk('d19', 'r3', 'Double Paneer Bhuna Roll', 'Signature Rolls', 179, 'veg', IMG.roll, 'Slow-roasted paneer cubes tossed in bhuna masala & pickled onions.', { isBestseller: true, sizes: DEFAULT_SIZES }),
  mk('d20', 'r3', 'Double Chicken Seekh Wrap', 'Signature Rolls', 209, 'non-veg', IMG.roll, 'Smoky minced chicken seekh kebab with garlic toum and slaw.', { spiceLevels: SPICE }),
  mk('d21', 'r3', 'Peri-Peri Loaded Fries', 'Sides', 109, 'veg', IMG.fries, 'Crinkle fries dusted with African peri-peri spice and cheese dip.'),
  mk('d22', 'r3', 'Soya Chaap Malai Roll', 'Signature Rolls', 165, 'veg', IMG.roll, 'Creamy tandoori soya chaap wrapped with crisp cabbage & green chutney.'),
  mk('d23', 'r3', 'Mint Lemonade Cooler', 'Beverages', 69, 'veg', IMG.coffee, 'Sparkling fresh lime juice crushed with garden mint.'),

  // r4 Punjabi Dhaba Tales (7 dishes, budget kitchen)
  mk('d24', 'r4', 'Chole Kulche Student Box', 'Student Menu', 139, 'veg', IMG.chole, 'Pindi chole with 2 butter-toasted kulchas & tangy green chili pickle.', { studentPrice: 95, isBestseller: true }),
  mk('d25', 'r4', '2 Aloo Paratha + Curd Meal', 'Student Menu', 135, 'veg', IMG.paratha, 'Stuffed whole-wheat parathas topped with white butter & chilled dahi.', { studentPrice: 89 }),
  mk('d26', 'r4', 'Amritsari Chole Bhature', 'Bestsellers', 169, 'veg', IMG.chole, '2 fluffy bhaturas served with dark spiced Amritsari chole & halwa.', { isBestseller: true, addons: DEFAULT_ADDONS }),
  mk('d27', 'r4', 'Kadai Paneer & 2 Butter Roti', 'Main Course', 219, 'veg', IMG.paneer, 'Cottage cheese simmered with bell peppers & freshly pounded coriander.', { sizes: DEFAULT_SIZES }),
  mk('d28', 'r4', 'Gobhi Onion Stuffed Paratha', 'Parathas', 129, 'veg', IMG.paratha, 'Crisp tandoor-roasted cauliflower paratha with mango pickle.'),
  mk('d29', 'r4', 'Patiala Sweet Lassi (350ml)', 'Beverages', 79, 'veg', IMG.sweet, 'Thick churned yogurt lassi topped with malai & crushed pistachios.'),
  mk('d30', 'r4', 'Dal Tadka & Jeera Rice', 'Main Course', 159, 'veg', IMG.dal, 'Yellow toor dal finished with sizzling garlic-red chili ghee tadka.'),

  // r5 BowlStreet Asia (7 dishes, budget kitchen)
  mk('d31', 'r5', 'Veg Hakka Noodles Half Bowl', 'Student Menu', 145, 'veg', IMG.noodles, 'Wok-tossed noodles with cabbage, bell peppers & soy-garlic glaze.', { studentPrice: 99, isBestseller: true, spiceLevels: SPICE }),
  mk('d32', 'r5', 'Chilli Chicken Fried Rice Bowl', 'Student Menu', 175, 'non-veg', IMG.chickenBowl, 'Egg fried rice topped with saucy crispy chilli chicken.', { studentPrice: 129, spiceLevels: SPICE }),
  mk('d33', 'r5', 'Crispy Veg Manchurian Gravy + Rice', 'Asian Bowls', 189, 'veg', IMG.noodles, 'Veg dumplings in savory garlic-soy gravy with steamed jasmine rice.', { isBestseller: true, sizes: DEFAULT_SIZES }),
  mk('d34', 'r5', 'Schezwan Paneer Hakka Noodles', 'Noodles & Rice', 199, 'veg', IMG.noodles, 'Fiery house-made schezwan sauce tossed with paneer cubes & noodles.', { spiceLevels: SPICE }),
  mk('d35', 'r5', 'Steamed Chicken Momos (6 pcs)', 'Dimsum & Momos', 139, 'non-veg', IMG.momo, 'Juicy minced chicken dumplings with spicy red garlic chutney.'),
  mk('d36', 'r5', 'Honey Chilli Potato', 'Starters', 149, 'veg', IMG.fries, 'Crisp potato fingers glazed with sesame, honey & red chilli flakes.'),
  mk('d37', 'r5', 'Peach Iced Boba Tea', 'Beverages', 119, 'veg', IMG.coffee, 'Chilled brewed peach tea with chewy popping boba pearls.'),

  // r6 Nizam Royal Biryani (7 dishes)
  mk('d38', 'r6', 'Nizami Chicken Dum Biryani', 'Biryani', 279, 'non-veg', IMG.biryani, 'Aromatic saffron basmati cooked on slow dum with tender chicken & mirchi ka salan.', { isBestseller: true, sizes: DEFAULT_SIZES, addons: DEFAULT_ADDONS, spiceLevels: SPICE }),
  mk('d39', 'r6', 'Subz Tarkari Veg Biryani', 'Biryani', 219, 'veg', IMG.biryani, 'Seasonal veggies, paneer & fried onions layered with minty basmati.', { sizes: DEFAULT_SIZES }),
  mk('d40', 'r6', 'Boneless Chicken 65 Biryani', 'Biryani', 299, 'non-veg', IMG.biryani, 'Crispy curry-leaf tossed Chicken 65 served atop dum biryani.', { isBestseller: true }),
  mk('d41', 'r6', 'Mutton Fry Piece Biryani', 'Specials', 349, 'non-veg', IMG.biryani, 'Slow-roasted pepper mutton pieces paired with Hyderabadi rice.'),
  mk('d42', 'r6', 'Paneer Pepper Roast', 'Starters', 209, 'veg', IMG.kebab, 'South-style crushed black pepper and curry leaf seared paneer.'),
  mk('d43', 'r6', 'Double Ka Meetha', 'Desserts', 109, 'veg', IMG.sweet, 'Royal saffron bread pudding soaked in cardamom rabri & almonds.'),
  mk('d44', 'r6', 'Mirchi Ka Salan & Burani Raita', 'Sides', 59, 'veg', IMG.dal, 'Extra roasted peanut-sesame salan and garlic-tempered yogurt.'),

  // r7 GreenLeaf Salad & Bowls (7 dishes)
  mk('d45', 'r7', 'Peri-Peri Paneer Quinoa Bowl', 'Protein Bowls', 239, 'veg', IMG.salad, 'High-protein quinoa, grilled peri-peri paneer, chickpeas & avocado crema.', { isBestseller: true, proteinGrams: 28, addons: DEFAULT_ADDONS }),
  mk('d46', 'r7', 'Mediterranean Falafel Salad', 'Salads', 209, 'veg', IMG.salad, 'Herb falafel, hummus, cucumber-tomato tabbouleh & tahini drizzle.', { proteinGrams: 18 }),
  mk('d47', 'r7', 'Mexican Rajma Burrito Bowl', 'Protein Bowls', 219, 'veg', IMG.taco, 'Cilantro lime rice, slow-cooked black beans, corn salsa & sour cream.', { isBestseller: true, proteinGrams: 21 }),
  mk('d48', 'r7', 'Peanut Sesame Tofu Crunch', 'Salads', 229, 'veg', IMG.salad, 'Crispy sesame-crusted tofu over purple cabbage, edamame & peanut dressing.', { proteinGrams: 24 }),
  mk('d49', 'r7', 'Roasted Pumpkin & Lentil Soup', 'Soups', 149, 'veg', IMG.dal, 'Velvety spiced squash & red lentil soup with multigrain croutons.'),
  mk('d50', 'r7', 'Berry Chia Greek Yogurt Parfait', 'Desserts', 139, 'veg', IMG.dessert, 'High-protein Greek yogurt layered with blueberry compote & granola.'),
  mk('d51', 'r7', 'Cold-Pressed ABC Detox Juice', 'Beverages', 109, 'veg', IMG.coffee, 'Fresh apple, beetroot, carrot & ginger pressed with zero added sugar.'),

  // r8 Campus Canteen Co. (7 dishes, budget kitchen)
  mk('d52', 'r8', 'Hostel Saver Dal Chawal Bowl', 'Student Menu', 89, 'veg', IMG.dal, 'Hot steaming rice with yellow dal tadka, aloo chokha & papad.', { studentPrice: 59, isBestseller: true }),
  mk('d53', 'r8', 'Egg Curry & 3 Phulkas', 'Student Menu', 119, 'non-veg', IMG.thali, '2 boiled eggs simmered in homestyle onion-tomato gravy with 3 soft rotis.', { studentPrice: 85 }),
  mk('d54', 'r8', 'Everyday Veg Mini Thali', 'Student Menu', 129, 'veg', IMG.thali, 'Dal fry, seasonal sabzi, 2 rotis, rice & pickle — complete campus lunch.', { studentPrice: 89, isBestseller: true }),
  mk('d55', 'r8', 'Bread Omelette Toastie', 'Breakfast & Snacks', 69, 'non-veg', IMG.paratha, '2-egg masala omelette folded into buttered toasted bread slices.'),
  mk('d56', 'r8', 'Poha Peanuts Plate', 'Breakfast & Snacks', 55, 'veg', IMG.thali, 'Light lemon-turmeric poha topped with crunchy roasted peanuts & sev.'),
  mk('d57', 'r8', 'Bun Maska & Cutting Chai', 'Snacks', 59, 'veg', IMG.chai, 'Warm sweet milk bun slathered with Amul butter & ginger chai.'),
  mk('d58', 'r8', 'Gulab Jamun (2 pcs)', 'Desserts', 45, 'veg', IMG.sweet, 'Soft khoya dumplings soaked in warm cardamom rose syrup.'),

  // r9 BurgerForge Grill (7 dishes)
  mk('d59', 'r9', 'Double Smash Chicken Burger', 'Bestsellers', 219, 'non-veg', IMG.burger, 'Two seared chicken patties, melted cheddar, caramelized onions & Forge sauce.', { isBestseller: true, sizes: DEFAULT_SIZES, addons: DEFAULT_ADDONS }),
  mk('d60', 'r9', 'Crispy Herb Aloo Crunch Burger', 'Burgers', 129, 'veg', IMG.burger, 'Golden spiced potato-herb patty with iceberg lettuce & smoky mayo.'),
  mk('d61', 'r9', 'Nashville Hot Paneer Burger', 'Burgers', 189, 'veg', IMG.burger, 'Buttermilk-battered spicy paneer fillet with pickles & ranch.', { spiceLevels: SPICE }),
  mk('d62', 'r9', 'Truffle Parmesan Fries', 'Sides', 139, 'veg', IMG.fries, 'Skin-on fries tossed with truffle oil & aged parmesan.'),
  mk('d63', 'r9', 'Cajun Chicken Popcorn', 'Sides', 159, 'non-veg', IMG.chickenBowl, 'Bite-sized crispy chicken nuggets dusted in Cajun seasoning.'),
  mk('d64', 'r9', 'Belgian Chocolate Thickshake', 'Shakes', 149, 'veg', IMG.dessert, 'Rich dark chocolate ice cream blended with roasted hazelnut.'),
  mk('d65', 'r9', 'Classic Salted Fries', 'Sides', 99, 'veg', IMG.fries, 'Golden double-fried potato fries with ketchup sachets.'),

  // r10 OvenCraft Pizzeria (7 dishes)
  mk('d66', 'r10', 'Margherita Woodfired 10"', 'Pizzas', 249, 'veg', IMG.pizza, 'San Marzano tomato base, fresh buffalo mozzarella & hand-torn basil.', { isBestseller: true, sizes: DEFAULT_SIZES, addons: DEFAULT_ADDONS }),
  mk('d67', 'r10', 'Smoky Peri-Peri Paneer Pizza', 'Pizzas', 319, 'veg', IMG.pizza, 'Charred paneer, red paprika, onions & spicy chipotle drizzle.', { sizes: DEFAULT_SIZES, spiceLevels: SPICE }),
  mk('d68', 'r10', 'Pepperoni & Jalapeno Feast', 'Pizzas', 359, 'non-veg', IMG.pizza, 'Smoked chicken pepperoni, pickled jalapenos & stretchy mozzarella.', { isBestseller: true, sizes: DEFAULT_SIZES }),
  mk('d69', 'r10', 'Creamy Alfredo Penne Pasta', 'Pasta', 239, 'veg', IMG.pasta, 'Al dente penne tossed in parmesan garlic cream with broccoli & olives.'),
  mk('d70', 'r10', 'Arrabbiata Chicken Penne', 'Pasta', 269, 'non-veg', IMG.pasta, 'Fiery chilli-garlic tomato sauce with herb grilled chicken strips.'),
  mk('d71', 'r10', 'Cheesy Garlic Breadsticks (4 pcs)', 'Sides', 139, 'veg', IMG.paratha, 'Oven-baked herb butter breadsticks stuffed with mozzarella.'),
  mk('d72', 'r10', 'Warm Choco Lava Cake', 'Desserts', 119, 'veg', IMG.dessert, 'Molten dark chocolate ganache center inside a crisp cocoa sponge.'),

  // r11 Chai & Samosa Adda (7 dishes, budget kitchen)
  mk('d73', 'r11', '2 Punjabi Samosa + Masala Chai', 'Student Menu', 75, 'veg', IMG.samosa, 'Flaky stuffed potato-pea samosas paired with a hot 150ml chai flask.', { studentPrice: 49, isBestseller: true }),
  mk('d74', 'r11', 'Bombay Masala Grill Sandwich', 'Student Menu', 99, 'veg', IMG.paratha, '3-layer grilled sandwich with spiced potato, beets, cheese & green chutney.', { studentPrice: 69 }),
  mk('d75', 'r11', 'Adrak Elaichi Chai Flask (250ml)', 'Chai & Coffee', 65, 'veg', IMG.chai, 'Stays piping hot for 45 mins — crushed ginger & green cardamom.', { isBestseller: true }),
  mk('d76', 'r11', 'Cheese Corn Toasties (4 pcs)', 'Snacks', 95, 'veg', IMG.samosa, 'Crisp open toast topped with sweet corn, jalapeno & melted cheese.'),
  mk('d77', 'r11', 'Kanda Bhajji Onion Pakora', 'Snacks', 79, 'veg', IMG.samosa, 'Crunchy gram-flour onion fritters served with tamarind chutney.'),
  mk('d78', 'r11', 'Vada Pav Duo (2 pcs)', 'Street Food', 69, 'veg', IMG.burger, 'Mumbai-style batata vada tucked in soft pav with dry garlic chutney.'),
  mk('d79', 'r11', 'Cold Rose Badam Milk', 'Beverages', 75, 'veg', IMG.coffee, 'Chilled saffron-rose milk garnished with crushed almonds.'),

  // r12 Malabar Coast Kitchen (7 dishes)
  mk('d80', 'r12', 'Kerala Chicken Roast & 2 Parotta', 'Bestsellers', 239, 'non-veg', IMG.paratha, 'Slow-caramelized onion-pepper chicken roast with flaky Malabar parottas.', { isBestseller: true, spiceLevels: SPICE }),
  mk('d81', 'r12', 'Malabar Prawns Biryani', 'Biryani', 319, 'non-veg', IMG.biryani, 'Short-grain jeerakasala rice layered with coastal spiced prawns.'),
  mk('d82', 'r12', 'Appam & Vegetable Stew', 'Veg Classics', 169, 'veg', IMG.idli, '2 lacy fermented rice hoppers with creamy coconut-pepper veg stew.', { isBestseller: true }),
  mk('d83', 'r12', 'Ghee Roast Chicken Fry', 'Starters', 249, 'non-veg', IMG.kebab, 'Fiery Kundapur-style red chilli & ghee roasted chicken morsels.'),
  mk('d84', 'r12', 'Nadan Egg Roast & 2 Appam', 'Mains', 179, 'non-veg', IMG.dosa, '2 boiled eggs in rich caramelized shallot masala with soft appams.'),
  mk('d85', 'r12', 'Malabar Parotta (2 pcs)', 'Breads', 69, 'veg', IMG.paratha, 'Crisp, multi-layered flaky flatbreads.'),
  mk('d86', 'r12', 'Ada Pradhaman Payasam', 'Desserts', 99, 'veg', IMG.sweet, 'Traditional jaggery & coconut milk dessert with roasted coconut bits.'),

  // r13 Ghar Ka Dabba (7 dishes, budget kitchen)
  mk('d87', 'r13', 'Student Everyday Tiffin Dabba', 'Student Menu', 115, 'veg', IMG.thali, '3 phulkas, jeera dal, aloo gobhi, steamed rice & salad.', { studentPrice: 75, isBestseller: true }),
  mk('d88', 'r13', 'Kadhi Pakora & Chawal Bowl', 'Student Menu', 110, 'veg', IMG.dal, 'Tangy gram-flour yogurt curry with onion pakoras & steamed rice.', { studentPrice: 79 }),
  mk('d89', 'r13', 'Paneer Bhurji & 3 Ghee Phulka', 'Tiffins', 159, 'veg', IMG.paneer, 'Scrambled cottage cheese cooked with tomatoes, peas & ginger.'),
  mk('d90', 'r13', 'Gharwali Moong Dal Khichdi', 'Comfort Bowls', 129, 'veg', IMG.dal, 'Nutritious lentil rice khichdi served with mango pickle & curd.', { isBestseller: true }),
  mk('d91', 'r13', 'Bhindi Do Pyaza + 3 Rotis', 'Tiffins', 139, 'veg', IMG.thali, 'Homestyle okra stir-fry with caramelized onions & soft chapatis.'),
  mk('d92', 'r13', 'Daliya Veggie Khichdi', 'Healthy', 119, 'veg', IMG.salad, 'Broken wheat cooked lightly with carrots, beans & mild spices.'),
  mk('d93', 'r13', 'Homemade Besan Ladoo (2 pcs)', 'Desserts', 59, 'veg', IMG.sweet, 'Ghee-roasted gram flour sweet balls with cardamom.'),

  // r14 MomoVault (7 dishes)
  mk('d94', 'r14', 'Darjeeling Veg Steamed Momos (8 pcs)', 'Steamed Momos', 139, 'veg', IMG.momo, 'Hand-pleated thin-wrapper momos stuffed with cabbage, carrot & ginger.', { isBestseller: true }),
  mk('d95', 'r14', 'Kurkure Paneer Cheese Momos (6 pcs)', 'Crispy Momos', 179, 'veg', IMG.momo, 'Cornflake-crusted fried momos bursting with spiced paneer & cheese.'),
  mk('d96', 'r14', 'Fiery Tandoori Chicken Momos', 'Tandoori Momos', 199, 'non-veg', IMG.momo, 'Char-grilled tikka-marinated chicken momos with mint mayo.', { isBestseller: true, spiceLevels: SPICE }),
  mk('d97', 'r14', 'Hot Chicken Thukpa Noodle Soup', 'Tibetan Bowls', 189, 'non-veg', IMG.noodles, 'Comforting spiced Himalayan broth with noodles, chicken & greens.'),
  mk('d98', 'r14', 'Chilli Garlic Pan-Tossed Momos', 'Crispy Momos', 169, 'veg', IMG.momo, 'Wok-tossed momos coated in smoky schezwan-garlic glaze.'),
  mk('d99', 'r14', 'Veg Clear Wonton Soup', 'Soups', 119, 'veg', IMG.noodles, 'Light ginger-scallion broth with handmade veggie wontons.'),
  mk('d100', 'r14', 'Fresh Lime Iced Tea', 'Beverages', 69, 'veg', IMG.coffee, 'Refreshing cold brewed black tea with tangy lime.'),

  // r15 Midnight Cravings Hub (7 dishes, budget kitchen)
  mk('d101', 'r15', 'Hostel Cheese Masala Maggi', 'Student Menu', 95, 'veg', IMG.noodles, 'Double pack masala Maggi loaded with melted cheddar & butter.', { studentPrice: 65, isBestseller: true, spiceLevels: SPICE }),
  mk('d102', 'r15', 'Egg Bhurji Cheese Maggi', 'Student Menu', 115, 'non-veg', IMG.noodles, 'Spicy scrambled eggs tossed right into hot buttered Maggi.', { studentPrice: 85 }),
  mk('d103', 'r15', 'Peri-Peri Paneer Grilled Toast', 'Sandwiches', 129, 'veg', IMG.paratha, 'Crispy buttered jumbo bread stuffed with spicy paneer & mozzarella.'),
  mk('d104', 'r15', 'Late Night White Sauce Mac', 'Pasta', 159, 'veg', IMG.pasta, 'Creamy herb macaroni baked with sweet corn & chili flakes.'),
  mk('d105', 'r15', 'Chicken Keema Pav (2 pcs)', 'Late Night Specials', 169, 'non-veg', IMG.burger, 'Buttered pav buns with spicy minced chicken keema & lime.'),
  mk('d106', 'r15', 'Nutella Banana Waffle Toast', 'Desserts', 119, 'veg', IMG.dessert, 'Warm toasted brioche slathered with Nutella & sliced bananas.'),
  mk('d107', 'r15', 'Double Espresso Cold Coffee', 'Beverages', 99, 'veg', IMG.coffee, 'Strong all-nighter cold coffee blended with vanilla ice cream.', { isBestseller: true }),

  // r16 SweetTooth Creamery (7 dishes)
  mk('d108', 'r16', 'Belgian Triple Choco Waffle', 'Waffles', 169, 'veg', IMG.dessert, 'Crispy warm waffle topped with dark, milk & white melted chocolate.', { isBestseller: true }),
  mk('d109', 'r16', 'Warm Fudge Brownie Sundae', 'Sundaes', 189, 'veg', IMG.dessert, 'Gooey walnut brownie topped with vanilla bean scoop & hot fudge.', { isBestseller: true }),
  mk('d110', 'r16', 'Lotus Biscoff Cheesecake Jar', 'Jars', 179, 'veg', IMG.dessert, 'No-bake cream cheese mousse layered with caramelized Biscoff spread.'),
  mk('d111', 'r16', 'Red Velvet Cupcake Duo', 'Bakery', 129, 'veg', IMG.dessert, 'Moist cocoa-red velvet sponges crowned with tangy cream cheese frosting.'),
  mk('d112', 'r16', 'Mango Alphonso Gelato Tub (300ml)', 'Ice Cream', 219, 'veg', IMG.sweet, 'Creamy slow-churned Ratnagiri Alphonso mango gelato.'),
  mk('d113', 'r16', 'Salted Caramel Pretzel Shake', 'Shakes', 159, 'veg', IMG.coffee, 'Thick caramel milkshake topped with whipped cream & sea salt.'),
  mk('d114', 'r16', 'Classic Tiramisu Tub', 'Jars', 199, 'veg', IMG.dessert, 'Espresso-soaked savoiardi layered with rich mascarpone cream.'),

  // r17 Tandoor Flame House (7 dishes)
  mk('d115', 'r17', 'Murgh Malai Tikka (6 pcs)', 'Kebabs', 269, 'non-veg', IMG.kebab, 'Cream-cashew marinated boneless chicken grilled over live charcoal.', { isBestseller: true, addons: DEFAULT_ADDONS }),
  mk('d116', 'r17', 'Achari Paneer Tikka (6 pcs)', 'Kebabs', 229, 'veg', IMG.kebab, 'Pickle-spiced cottage cheese chunks roasted with peppers & onions.'),
  mk('d117', 'r17', 'Smoky Dal Bukhara + 2 Butter Naan', 'Mains', 259, 'veg', IMG.dal, '24-hour slow-cooked black urad lentils finished with cream & butter.', { isBestseller: true }),
  mk('d118', 'r17', 'Chicken Seekh Kebab Platter', 'Kebabs', 279, 'non-veg', IMG.kebab, 'Juicy spiced minced chicken skewers with pickled onions & mint dip.'),
  mk('d119', 'r17', 'Rara Chicken & Garlic Naan', 'Mains', 299, 'non-veg', IMG.chickenBowl, 'Chicken pieces cooked in rich spiced minced-chicken gravy.'),
  mk('d120', 'r17', 'Tandoori Mushroom Stuffed', 'Starters', 209, 'veg', IMG.kebab, 'Button mushrooms stuffed with cheese & herbs, char-roasted.'),
  mk('d121', 'r17', 'Shahi Tukda', 'Desserts', 129, 'veg', IMG.sweet, 'Crisp ghee-fried bread steeped in saffron rabri & rose petals.'),

  // r18 Udupi Shree Sagar (7 dishes, budget kitchen)
  mk('d122', 'r18', 'Student Mini South Meals', 'Student Menu', 95, 'veg', IMG.thali, 'Steamed rice, sambar, rasam, poriyal, curd, papad & 1 chapati.', { studentPrice: 55, isBestseller: true }),
  mk('d123', 'r18', '2 Set Dosa + Vegetable Sagu', 'Student Menu', 99, 'veg', IMG.dosa, '2 thick spongy dosas paired with coconut-cashew veggie sagu.', { studentPrice: 69 }),
  mk('d124', 'r18', 'Bisi Bele Bath Bowl', 'Rice Specials', 95, 'veg', IMG.thali, 'Hot spiced lentil-rice medley topped with ghee & crunchy boondi.', { isBestseller: true }),
  mk('d125', 'r18', '2 Thatte Idli Ghee Podi', 'Breakfast', 89, 'veg', IMG.idli, 'Plate-sized fluffy Bidadi idlis smeared with melted ghee & podi.'),
  mk('d126', 'r18', 'Maddur Vada (3 pcs)', 'Snacks', 69, 'veg', IMG.samosa, 'Crispy onion-curry leaf semolina patties from Maddur.'),
  mk('d127', 'r18', 'Mangalore Buns (2 pcs)', 'Breakfast', 75, 'veg', IMG.paratha, 'Fluffy mildly sweet banana puris served with coconut chutney.'),
  mk('d128', 'r18', 'Badam Halwa Cup', 'Desserts', 79, 'veg', IMG.sweet, 'Rich warm almond & saffron halwa.'),

  // r19 TacoMex Fiesta (7 dishes)
  mk('d129', 'r19', 'Crunchy Chipotle Chicken Tacos (2 pcs)', 'Tacos', 219, 'non-veg', IMG.taco, 'Hard corn shells filled with pulled chipotle chicken, pico & sour cream.', { isBestseller: true, spiceLevels: SPICE }),
  mk('d130', 'r19', 'Crispy Bean & Guac Tacos (2 pcs)', 'Tacos', 189, 'veg', IMG.taco, 'Spiced pinto beans, fresh guacamole, pickled onions & cheddar.'),
  mk('d131', 'r19', 'Loaded Fajita Burrito Bowl', 'Bowls', 249, 'veg', IMG.salad, 'Mexican herb rice, charred veggies, black beans, salsa & queso.', { isBestseller: true, sizes: DEFAULT_SIZES }),
  mk('d132', 'r19', 'Supreme Nachos with Queso', 'Starters', 199, 'veg', IMG.taco, 'Corn tortilla chips smothered in warm cheese sauce & jalapenos.'),
  mk('d133', 'r19', 'Grilled Chicken Quesadilla', 'Quesadillas', 229, 'non-veg', IMG.paratha, 'Crisp toasted tortilla stuffed with smoky chicken & Monterey Jack.'),
  mk('d134', 'r19', 'Cinnamon Sugar Churros (4 pcs)', 'Desserts', 149, 'veg', IMG.dessert, 'Crisp piped pastries dusted with cinnamon sugar & dark chocolate dip.'),
  mk('d135', 'r19', 'Watermelon Mint Agua Fresca', 'Beverages', 89, 'veg', IMG.coffee, 'Chilled fresh pressed watermelon cooler with lime.'),

  // r20 Kulfi & Mithai Corner (7 dishes)
  mk('d136', 'r20', 'Malai Matka Kulfi', 'Kulfi', 89, 'veg', IMG.sweet, 'Slow-reduced saffron cardamom milk frozen in an earthen pot.', { isBestseller: true }),
  mk('d137', 'r20', 'Hot Gulab Jamun (4 pcs)', 'Mithai', 99, 'veg', IMG.sweet, 'Melt-in-mouth khoya jamuns served piping hot in rose syrup.', { isBestseller: true }),
  mk('d138', 'r20', 'Kesar Pista Stick Kulfi', 'Kulfi', 69, 'veg', IMG.sweet, 'Classic creamy pistachio-studded kulfi on a wooden stick.'),
  mk('d139', 'r20', 'Gajar Ka Halwa Bowl (200g)', 'Hot Desserts', 139, 'veg', IMG.sweet, 'Winter red carrots slow-cooked in khoya, ghee & roasted cashews.'),
  mk('d140', 'r20', 'Rasmalai (2 pcs)', 'Mithai', 95, 'veg', IMG.sweet, 'Delicate chhena discs soaked in chilled saffron pistachio milk.'),
  mk('d141', 'r20', 'Royal Rose Falooda', 'Falooda', 149, 'veg', IMG.dessert, 'Rose milk, basil seeds, vermicelli & kulfi scoop.'),
  mk('d142', 'r20', 'Kaju Katli Mini Box (150g)', 'Mithai', 169, 'veg', IMG.sweet, 'Smooth silver-leaf cashew fudge squares.'),

  // r21 ProteinBox Kitchen (7 dishes)
  mk('d143', 'r21', '40g Protein Peri-Peri Chicken Bowl', 'High Protein', 259, 'non-veg', IMG.chickenBowl, '200g grilled chicken breast, herb brown rice, broccoli & garlic yogurt dip.', { isBestseller: true, proteinGrams: 42, calories: 520, addons: DEFAULT_ADDONS }),
  mk('d144', 'r21', '32g Paneer Tikka Quinoa Power Box', 'High Protein', 239, 'veg', IMG.salad, 'High-protein char-grilled paneer, tricolor quinoa, edamame & mint dip.', { isBestseller: true, proteinGrams: 32, calories: 490 }),
  mk('d145', 'r21', '6 Egg White & Avocado Scramble', 'Breakfast', 179, 'non-veg', IMG.salad, 'Fluffy herb egg-white scramble with multigrain sourdough toast.', { proteinGrams: 26, calories: 350 }),
  mk('d146', 'r21', 'Soya & Chickpea Masala Macro Bowl', 'High Protein', 199, 'veg', IMG.dal, 'Spiced soya chunks & roasted chickpeas over cauliflower-jeera rice.', { proteinGrams: 30, calories: 440 }),
  mk('d147', 'r21', 'Keto Butter Garlic Chicken', 'Keto', 269, 'non-veg', IMG.chickenBowl, 'Pan-seared chicken thighs with sauteed zucchini, beans & herb butter.', { proteinGrams: 36, calories: 470 }),
  mk('d148', 'r21', 'Peanut Butter Banana Protein Shake', 'Shakes', 139, 'veg', IMG.coffee, 'Whey isolate, banana, unsweetened peanut butter & almond milk (25g protein).', { proteinGrams: 25 }),
  mk('d149', 'r21', 'Roasted Almond & Seed Crunch Pack', 'Sides', 79, 'veg', IMG.salad, 'Lightly salted almonds, pumpkin seeds & sunflower seeds.'),

  // r22 Hostel Mess Express (7 dishes, budget kitchen -> total 156 dishes!)
  mk('d150', 'r22', 'Late-Night Rajma Chawal Box', 'Student Menu', 115, 'veg', IMG.dal, 'Generous bowl of thick Punjabi rajma over steaming rice + onion salad.', { studentPrice: 75, isBestseller: true }),
  mk('d151', 'r22', 'Comfort Curd Rice + Pickle', 'Student Menu', 95, 'veg', IMG.thali, 'Cool creamy curd rice tempered with curry leaves, mustard & ginger.', { studentPrice: 69 }),
  mk('d152', 'r22', 'Desi Ghee Tadka Khichdi', 'Student Menu', 110, 'veg', IMG.dal, 'Soothing moong dal khichdi topped with pure ghee & roasted papad.', { studentPrice: 79, isBestseller: true }),
  mk('d153', 'r22', 'Chole Chawal Student Bowl', 'Rice Bowls', 119, 'veg', IMG.chole, 'Spicy Kabuli chana masala with aromatic jeera rice.', { studentPrice: 85 }),
  mk('d154', 'r22', '2 Aloo Methi Paratha + Curd', 'Parathas', 115, 'veg', IMG.paratha, 'Whole wheat parathas stuffed with fenugreek & spiced potato.'),
  mk('d155', 'r22', 'Bread Pakora + Chutney (2 pcs)', 'Snacks', 69, 'veg', IMG.samosa, 'Crispy stuffed gram-flour fried bread sandwiches.'),
  mk('d156', 'r22', 'Sweet Boondi & Chaas Combo', 'Sides', 55, 'veg', IMG.sweet, 'Salted jeera buttermilk paired with sweet saffron boondi cup.'),
]

