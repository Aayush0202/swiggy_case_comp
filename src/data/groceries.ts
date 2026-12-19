import { GroceryItem } from '@/types'

export const GROCERY_CATEGORIES = [
  'All',
  'Dairy & Bread',
  'Instant & Noodles',
  'Snacks & Chips',
  'Beverages',
  'Fruits & Veggies',
  'Hostel Essentials',
] as const

export const GROCERY_ITEMS: GroceryItem[] = [
  // Dairy & Bread (7)
  { id: 'g1', name: 'Fresh Toned Milk Pouch', category: 'Dairy & Bread', brand: 'FarmPure', unit: '500 ml', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=400&q=80', price: 27, mrp: 30, vegType: 'veg', badge: 'Daily Need' },
  { id: 'g2', name: 'Classic White Sandwich Bread', category: 'Dairy & Bread', brand: 'BakeHouse', unit: '400 g', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80', price: 42, mrp: 48, vegType: 'veg' },
  { id: 'g3', name: 'Malai Paneer Block', category: 'Dairy & Bread', brand: 'FarmPure', unit: '200 g', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80', price: 88, mrp: 98, vegType: 'veg' },
  { id: 'g4', name: 'Salted Table Butter', category: 'Dairy & Bread', brand: 'DairyGold', unit: '100 g', image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=400&q=80', price: 54, mrp: 58, vegType: 'veg' },
  { id: 'g5', name: 'Farm Fresh Brown Eggs (6 pcs)', category: 'Dairy & Bread', brand: 'NestFarm', unit: '6 pcs', image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=400&q=80', price: 56, mrp: 65, vegType: 'non-veg' },
  { id: 'g6', name: 'Thick Creamy Dahi Cup', category: 'Dairy & Bread', brand: 'FarmPure', unit: '400 g', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=80', price: 38, mrp: 42, vegType: 'veg' },
  { id: 'g7', name: 'Cheddar Cheese Slices (10s)', category: 'Dairy & Bread', brand: 'DairyGold', unit: '200 g', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=400&q=80', price: 118, mrp: 135, vegType: 'veg' },

  // Instant & Noodles (7)
  { id: 'g8', name: '2-Min Masala Noodles (4 Pack)', category: 'Instant & Noodles', brand: 'QuickBite', unit: '280 g', image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=400&q=80', price: 54, mrp: 60, vegType: 'veg', badge: 'Hostel Hit' },
  { id: 'g9', name: 'Spicy Korean Cup Noodles', category: 'Instant & Noodles', brand: 'SeoulPot', unit: '75 g', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&q=80', price: 49, mrp: 60, vegType: 'veg' },
  { id: 'g10', name: 'Creamy Cheese Pasta Pack', category: 'Instant & Noodles', brand: 'QuickBite', unit: '70 g', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=400&q=80', price: 32, mrp: 38, vegType: 'veg' },
  { id: 'g11', name: 'Creamy Peanut Butter Jar', category: 'Instant & Noodles', brand: 'NutriSpread', unit: '340 g', image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=400&q=80', price: 129, mrp: 165, vegType: 'veg', badge: 'High Protein' },
  { id: 'g12', name: 'Instant Tomato Soup Sachets (4s)', category: 'Instant & Noodles', brand: 'WarmCup', unit: '60 g', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80', price: 44, mrp: 52, vegType: 'veg' },
  { id: 'g13', name: 'Rolled Oats Family Pouch', category: 'Instant & Noodles', brand: 'GrainWell', unit: '500 g', image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=400&q=80', price: 95, mrp: 125, vegType: 'veg' },
  { id: 'g14', name: 'Ready-to-Eat Pav Bhaji Pack', category: 'Instant & Noodles', brand: 'DesiBowl', unit: '285 g', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=400&q=80', price: 99, mrp: 125, vegType: 'veg' },

  // Snacks & Chips (7)
  { id: 'g15', name: 'Classic Salted Kettle Chips', category: 'Snacks & Chips', brand: 'CrunchLab', unit: '90 g', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=400&q=80', price: 35, mrp: 45, vegType: 'veg' },
  { id: 'g16', name: 'Peri-Peri Roasted Makhana', category: 'Snacks & Chips', brand: 'PopLotus', unit: '60 g', image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=400&q=80', price: 69, mrp: 95, vegType: 'veg' },
  { id: 'g17', name: 'Cheese Nachos Triangle Pack', category: 'Snacks & Chips', brand: 'CrispMex', unit: '150 g', image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=400&q=80', price: 65, mrp: 80, vegType: 'veg' },
  { id: 'g18', name: 'Dark Chocolate Almond Cookies', category: 'Snacks & Chips', brand: 'BakeHouse', unit: '120 g', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=400&q=80', price: 59, mrp: 75, vegType: 'veg' },
  { id: 'g19', name: 'Aloo Bhujia Party Pack', category: 'Snacks & Chips', brand: 'SpiceNamkeen', unit: '200 g', image: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=400&q=80', price: 48, mrp: 55, vegType: 'veg' },
  { id: 'g20', name: 'Protein Crunch Choco Bar', category: 'Snacks & Chips', brand: 'WheyLite', unit: '50 g', image: 'https://images.unsplash.com/photo-1622484212850-eb596d769edc?auto=format&fit=crop&w=400&q=80', price: 55, mrp: 70, vegType: 'veg', badge: '20g Protein' },
  { id: 'g21', name: 'Butter Microwave Popcorn', category: 'Snacks & Chips', brand: 'PopMax', unit: '90 g', image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=400&q=80', price: 39, mrp: 50, vegType: 'veg' },

  // Beverages (7)
  { id: 'g22', name: 'Hazelnut Cold Coffee Can', category: 'Beverages', brand: 'BeanBrew', unit: '250 ml', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80', price: 55, mrp: 70, vegType: 'veg', badge: 'Late Night' },
  { id: 'g23', name: 'Sparkling Cola Zero Can', category: 'Beverages', brand: 'FizzUp', unit: '330 ml', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80', price: 38, mrp: 40, vegType: 'veg' },
  { id: 'g24', name: 'Tender Coconut Water', category: 'Beverages', brand: 'TropiPure', unit: '200 ml', image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&w=400&q=80', price: 35, mrp: 45, vegType: 'veg' },
  { id: 'g25', name: 'Peach Iced Tea Bottle', category: 'Beverages', brand: 'LeafChill', unit: '500 ml', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80', price: 48, mrp: 60, vegType: 'veg' },
  { id: 'g26', name: 'Masala Chai Premix (10 Sachets)', category: 'Beverages', brand: 'ChaiCraft', unit: '140 g', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=400&q=80', price: 99, mrp: 120, vegType: 'veg' },
  { id: 'g27', name: 'Alphonso Mango Nectar', category: 'Beverages', brand: 'TropiPure', unit: '1 L', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80', price: 98, mrp: 120, vegType: 'veg' },
  { id: 'g28', name: 'Electrolyte Citrus Drink', category: 'Beverages', brand: 'HydraRush', unit: '500 ml', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80', price: 45, mrp: 50, vegType: 'veg' },

  // Fruits & Veggies (7)
  { id: 'g29', name: 'Yelakki Bananas (6 pcs)', category: 'Fruits & Veggies', brand: 'FreshHarvest', unit: '500 g', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80', price: 42, mrp: 55, vegType: 'veg' },
  { id: 'g30', name: 'Shimla Crisp Apples (4 pcs)', category: 'Fruits & Veggies', brand: 'FreshHarvest', unit: '500 g', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80', price: 95, mrp: 120, vegType: 'veg' },
  { id: 'g31', name: 'Fresh Red Tomatoes', category: 'Fruits & Veggies', brand: 'FreshHarvest', unit: '500 g', image: 'https://images.unsplash.com/photo-1546470427-e26264be0b11?auto=format&fit=crop&w=400&q=80', price: 24, mrp: 32, vegType: 'veg' },
  { id: 'g32', name: 'Red Onions Pack', category: 'Fruits & Veggies', brand: 'FreshHarvest', unit: '1 kg', image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?auto=format&fit=crop&w=400&q=80', price: 38, mrp: 48, vegType: 'veg' },
  { id: 'g33', name: 'Baby Spinach Clean Pack', category: 'Fruits & Veggies', brand: 'GreenPick', unit: '200 g', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=400&q=80', price: 34, mrp: 45, vegType: 'veg' },
  { id: 'g34', name: 'Fresh Lemons (6 pcs)', category: 'Fruits & Veggies', brand: 'FreshHarvest', unit: '250 g', image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=400&q=80', price: 25, mrp: 35, vegType: 'veg' },
  { id: 'g35', name: 'Sweet Corn Kernels Pack', category: 'Fruits & Veggies', brand: 'GreenPick', unit: '200 g', image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=400&q=80', price: 42, mrp: 50, vegType: 'veg' },

  // Hostel Essentials (7) -> total 42 grocery items!
  { id: 'g36', name: 'Mineral Drinking Water (1L)', category: 'Hostel Essentials', brand: 'PureDrop', unit: '1 L', image: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=400&q=80', price: 18, mrp: 20, vegType: 'veg' },
  { id: 'g37', name: 'Eco Paper Bowls & Spoons (10s)', category: 'Hostel Essentials', brand: 'HostelKit', unit: '10 sets', image: 'https://images.unsplash.com/photo-1584736286279-4b8851a89811?auto=format&fit=crop&w=400&q=80', price: 45, mrp: 60, vegType: 'veg' },
  { id: 'g38', name: 'Soft Facial Tissue Box', category: 'Hostel Essentials', brand: 'CleanTouch', unit: '100 pulls', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&w=400&q=80', price: 59, mrp: 75, vegType: 'veg' },
  { id: 'g39', name: 'Pocket Hand Sanitizer Gel', category: 'Hostel Essentials', brand: 'PureGuard', unit: '100 ml', image: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&w=400&q=80', price: 45, mrp: 55, vegType: 'veg' },
  { id: 'g40', name: 'Instant Dishwash Gel Pouch', category: 'Hostel Essentials', brand: 'SparkClean', unit: '250 ml', image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=400&q=80', price: 52, mrp: 65, vegType: 'veg' },
  { id: 'g41', name: 'A4 Exam Ruled Notebook', category: 'Hostel Essentials', brand: 'CampusNote', unit: '180 pgs', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=400&q=80', price: 65, mrp: 85, vegType: 'veg' },
  { id: 'g42', name: 'AA Alkaline Batteries (4 Pack)', category: 'Hostel Essentials', brand: 'VoltPlus', unit: '4 pcs', image: 'https://images.unsplash.com/photo-1619641805634-b867f535071c?auto=format&fit=crop&w=400&q=80', price: 89, mrp: 110, vegType: 'veg' },
]

