import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { FoodItem, Restaurant } from '../models/tourism.model';

const FOODS: FoodItem[] = [
  {
    id: 'dhokla',
    name: 'Khaman Dhokla',
    description:
      'Steamed gram-flour cake tempered with mustard seeds, curry leaves, and green chilli—Ahmedabad’s default breakfast pride.',
    whereToTry: 'Gwalia & Das Surti outlets on CG Road; neighbourhood farsan shops in Paldi and Navrangpura.',
    foodCategory: 'street-food',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Dhokla.jpg',
    imageAlt: 'Plate of yellow dhokla garnished with coriander',
  },
  {
    id: 'sev-khaman',
    name: 'Sev Khaman',
    description:
      'Crumbled steamed khaman tossed with sev, pomegranate, and chutneys—served warm from giant handas at breakfast counters.',
    whereToTry: 'Khau Galli–style stalls near Law Garden morning trade; farsan shops across Maninagar.',
    foodCategory: 'street-food',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Sev_khaman.jpg',
    imageAlt: 'Sev khaman Gujarati snack',
  },
  {
    id: 'khandvi',
    name: 'Khandvi',
    description:
      'Rolled sheets of gram flour and yoghurt tempered with coconut and coriander—silky texture and tangy finish.',
    whereToTry: 'Premium farsan counters on CG Road and Law Garden; also plated at thali houses.',
    foodCategory: 'street-food',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Khandvi.jpg',
    imageAlt: 'Rolled khandvi spirals on a plate',
  },
  {
    id: 'fafda-jalebi',
    name: 'Fafda & Jalebi',
    description:
      'Crispy besan strips paired with saffron jalebi—Sunday breakfast ritual after a walk along the Sabarmati.',
    whereToTry: 'Oswal and Gwalbhog on Ashram Road; takeaway queues city-wide on Dhanteras.',
    foodCategory: 'street-food',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Gujarati_breakfast_Fafda%2CKadhi%2CChatni%2Cjalebi-Homemade-Gujarat-_pic_01.jpg',
    imageAlt: 'Gujarati breakfast spread with fafda, kadhi, chutney, and jalebi',
  },
  {
    id: 'khakra',
    name: 'Khakhra',
    description:
      'Thin roasted discs of whole wheat or masala variants—portable snack sold loose in Law Garden and packed for flights out of Sardar Vallabhbhai Patel Airport.',
    whereToTry: 'Law Garden night stalls; airport departure duty-free style shops.',
    foodCategory: 'street-food',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Khakhra.JPG',
    imageAlt: 'Stack of khakhra crackers',
  },
  {
    id: 'undhiyu',
    name: 'Undhiyu',
    description:
      'Winter mixed-vegetable casserole cooked upside-down with muthiya—order between November and February for the authentic seasonal version.',
    whereToTry: 'Gordhan Thal and Vishalla during winter menus; home kitchens in western suburbs.',
    foodCategory: 'main-meals',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Undhiyu.jpg',
    imageAlt: 'Vegetable undhiyu in an earthenware pot',
  },
  {
    id: 'handvo',
    name: 'Handvo',
    description:
      'Savory baked cake of rice, lentils, and bottle gourd—crisp outside, soft inside, often cooked in a pressure cooker or special handvo cooker.',
    whereToTry: 'Jain thali houses and tiffin services in Satellite; weekend farmers’ markets.',
    foodCategory: 'main-meals',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Handvo_Gujarati_Food.jpg',
    imageAlt: 'Handvo Gujarati baked dish',
  },
  {
    id: 'basundi',
    name: 'Basundi',
    description:
      'Reduced sweet milk scented with cardamom and saffron—served chilled at the end of thalis and during festivals.',
    whereToTry: 'Toran Dining buffets; mithai shops along Relief Road and CG Road.',
    foodCategory: 'sweets-desserts',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Basundi_Indian_Dessert_Mithai_Sweets.jpg',
    imageAlt: 'Basundi Indian dessert',
  },
  {
    id: 'shrikhand',
    name: 'Shrikhand',
    description:
      'Strained yoghurt sweetened and flavoured with saffron, mango, or elachi—classic dessert after Gujarati thali.',
    whereToTry: 'Thali houses city-wide; specialty counters at Rajwadu and Agashiye.',
    foodCategory: 'sweets-desserts',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/62/Shrikhand_with_pomegranate_and_pistachio.jpg',
    imageAlt: 'Shrikhand with pomegranate and pistachio',
  },
  {
    id: 'masala-chai',
    name: 'Masala chai',
    description:
      'Milk tea simmered with ginger, cardamom, and cloves—fuel for old-city mornings and highway dhabas.',
    whereToTry: 'Irani cafés on Mirzapur Road; tapri stalls outside textile markets.',
    foodCategory: 'drinks',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Masala_Tea_-_2.jpg',
    imageAlt: 'Masala tea in a glass',
  },
];

const RESTAURANTS: Restaurant[] = [
  {
    id: 'agashiye',
    name: 'Agashiye (The House of MG)',
    restaurantCategory: 'fine-dining',
    cuisineType: 'Gujarati thali & rooftop grills',
    specialty: 'Heritage thali with seasonal farsan, rotlas, and sweets',
    area: 'Lal Darwaza — The House of MG heritage hotel',
    vibe: 'Romantic rooftop lanterns above the old city skyline',
    rating: 4.7,
    priceForTwo: 3200,
    priceBandLabel: '₹2,800–4,500 for thali-style meals (varies by menu)',
    notableFor:
      'Iconic rooftop dining above a restored merchant mansion; combines museum-quality architecture with refined Gujarati flavours—book ahead for weekends.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Mangaldas_ni_haveli.JPG',
    imageAlt: 'Heritage pol haveli facade near The House of MG (old city)',
  },
  {
    id: 'vishalla',
    name: 'Vishalla',
    restaurantCategory: 'fine-dining',
    cuisineType: 'Village-style Gujarati',
    specialty: 'Sit-down thali on patla + folk museum campus',
    area: 'Vasna / Ahmedabad outskirts',
    vibe: 'Lantern-lit village lanes, live folk music on weekends',
    rating: 4.6,
    priceForTwo: 1800,
    priceBandLabel: '₹1,400–2,400 typical thali with museum add-on optional',
    notableFor:
      'Open-air village aesthetic, utensil museum, and live music evenings—favoured by families wanting a full “destination dinner” experience.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Gujarati_Thali_at_Vishalla.jpg/960px-Gujarati_Thali_at_Vishalla.jpg',
    imageAlt: 'Gujarati thali service at Vishalla restaurant campus',
  },
  {
    id: 'toran-dining',
    name: 'Toran Dining (The Grand Bhagwati)',
    restaurantCategory: 'fine-dining',
    cuisineType: 'Gujarati & north Indian buffet',
    specialty: 'Royal thali spreads and banquet buffets',
    area: 'SG Highway / Bodakdev',
    vibe: 'Grand banquet hall energy, wedding-season buzz',
    rating: 4.3,
    priceForTwo: 1600,
    priceBandLabel: '₹1,200–2,200 buffet or à la carte',
    notableFor:
      'Large-format dining hall trusted for wedding-related meals and visitors who want extensive vegetarian choice without entering the old city.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/The_Grand_Bhagwati_Hotel.JPG/960px-The_Grand_Bhagwati_Hotel.JPG',
    imageAlt: 'The Grand Bhagwati hotel tower on SG Highway where Toran Dining operates',
  },
  {
    id: 'gordhan-thal',
    name: 'Gordhan Thal',
    restaurantCategory: 'fine-dining',
    cuisineType: 'Unlimited Gujarati thali',
    specialty: 'Rotating farsan, shaak, kadhi, and sweets',
    area: 'CG Road / Navrangpura',
    vibe: 'Fast-paced office lunch crowd, stainless-steel thali service',
    rating: 4.4,
    priceForTwo: 900,
    priceBandLabel: '₹700–1,200 per person all-inclusive thali',
    notableFor:
      'Mid-priced thali institution popular with office crowds—expect quick service and loud, convivial seating during lunch.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Gujarati_Thali.jpg',
    imageAlt: 'Gujarati thali spread typical of CG Road thali houses',
  },
  {
    id: 'earthen-oven',
    name: 'Earthen Oven (Fortune Landmark)',
    restaurantCategory: 'fine-dining',
    cuisineType: 'North-west frontier & tandoor',
    specialty: 'Dal makhni, kebabs, breads from tandoor',
    area: 'Fortune Landmark, Ashram Road',
    vibe: 'Quiet hotel dining room, business dinners',
    rating: 4.3,
    priceForTwo: 2200,
    priceBandLabel: '₹1,800–3,000 dinner for two',
    notableFor:
      'Hotel flagship restaurant frequented by business travellers wanting quieter air-conditioned dining after old-city walks.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Fortune_Landmark_Hotel_in_Ahmedabad_-_panoramio.jpg',
    imageAlt: 'Fortune Landmark tower on Ashram Road where Earthen Oven is located',
  },
  {
    id: 'manek-chowk',
    name: 'Manek Chowk night stalls',
    restaurantCategory: 'street-food',
    cuisineType: 'Street food (multi-cuisine)',
    specialty: 'Pav bhaji, sandwiches, chocolate pizza, kulfi',
    area: 'Manek Chowk (post 7:30 pm)',
    vibe: 'Carnival lights, crowds, and sizzling tawa aromas',
    rating: 4.5,
    priceForTwo: 450,
    priceBandLabel: '₹300–700 snacks for two',
    notableFor:
      'Transforms from jewellery market to food carnival after dark—quintessential Ahmedabad night energy inside the walled city.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Manek_Chowk_%28Ahmedabad%29_01.jpg',
    imageAlt: 'Manek Chowk square in Ahmedabad old city',
  },
  {
    id: 'gwalia',
    name: 'Gwalia Sweets',
    restaurantCategory: 'street-food',
    cuisineType: 'Mithai & snacks',
    specialty: 'Khaman, khandvi, dry snacks, seasonal mithai',
    area: 'Multiple outlets — Law Garden / CG Road',
    vibe: 'Bright display counters, takeaway crowds',
    rating: 4.4,
    priceForTwo: 500,
    priceBandLabel: '₹200–600 tasting plates + takeaway',
    notableFor:
      'Trusted brand for gifting dry snacks before flights; counters stay busy during Diwali and Uttarayan.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Dhokla.jpg',
    imageAlt: 'Dhokla — signature snack sold at Gwalia counters',
  },
  {
    id: 'kulfi-falooda-stalls',
    name: 'Law Garden kulfi & falooda carts',
    restaurantCategory: 'street-food',
    cuisineType: 'Kulfi, falooda, rabdi',
    specialty: 'Matka kulfi with rose syrup falooda',
    area: 'Law Garden night market',
    vibe: 'Sweet smoke from dry-ice carts, families after shopping',
    rating: 4.3,
    priceForTwo: 350,
    priceBandLabel: '₹150–400 desserts for two',
    notableFor:
      'Post-shopping sugar rush—stalls compete on toppings from nuts to jelly.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Falooda_kulfi_from_India.jpg',
    imageAlt: 'Falooda kulfi dessert glass',
  },
  {
    id: 'new-lucky',
    name: 'New Lucky Restaurant',
    restaurantCategory: 'cafes',
    cuisineType: 'Irani café / quick meals',
    specialty: 'Maska bun, Irani chai, keema pav',
    area: 'Lucky Restaurant Road, Mirzapur',
    vibe: 'Marble-topped Irani café patina beside a historic graveyard',
    rating: 4.2,
    priceForTwo: 350,
    priceBandLabel: '₹150–400 breakfast for two',
    notableFor:
      'Historic Irani café operating beside a graveyard—locals treat coexistence matter-of-factly; draws students and photographers for its unfiltered old-city charm.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Pol_houses_of_Ahmedabad_1.jpg',
    imageAlt: 'Pol houses in Ahmedabad old city near Mirzapur cafés',
  },
  {
    id: 'old-city-irani',
    name: 'Relief Road & Astodia Irani cafés',
    restaurantCategory: 'cafes',
    cuisineType: 'Irani chai, bun-maska, khari',
    specialty: 'Strong tea pulled between two vessels',
    area: 'Relief Road / Astodia textile quarter',
    vibe: 'Wholesale market mornings, stainless tumblers, quick turnover',
    rating: 4.1,
    priceForTwo: 200,
    priceBandLabel: '₹80–200 breakfast for two',
    notableFor:
      'Textile traders break for chai before shutters roll up—arrive before 9 am for the liveliest energy.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/54/Pol_houses_of_Ahmedabad_2.jpg',
    imageAlt: 'Pol lane houses Ahmedabad old city',
  },
];

@Injectable({ providedIn: 'root' })
export class FoodService {
  getFoods(): Observable<FoodItem[]> {
    return of([...FOODS]).pipe(delay(30));
  }

  getRestaurants(): Observable<Restaurant[]> {
    return of([...RESTAURANTS]).pipe(delay(30));
  }

  searchFoodAndRestaurants(query: string): { foods: FoodItem[]; restaurants: Restaurant[] } {
    const q = query.trim().toLowerCase();
    if (!q) return { foods: [...FOODS], restaurants: [...RESTAURANTS] };
    const foods = FOODS.filter((f) => {
      const hay = `${f.name} ${f.description} ${f.whereToTry} ${f.foodCategory}`.toLowerCase();
      return hay.includes(q);
    });
    const restaurants = RESTAURANTS.filter((r) => {
      const hay = `${r.name} ${r.specialty} ${r.area} ${r.cuisineType} ${r.notableFor} ${r.vibe} ${r.restaurantCategory}`.toLowerCase();
      return hay.includes(q);
    });
    return { foods, restaurants };
  }
}
