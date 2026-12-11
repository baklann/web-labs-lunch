const localDishes = [
  {
    "keyword": "gazpacho",
    "name": "Гаспачо",
    "price": 195,
    "category": "soup",
    "count": "350 г",
    "image": "assets/gazpacho.png",
    "kind": "veg"
  },
  {
    "keyword": "mushroom_soup",
    "name": "Грибной суп-пюре",
    "price": 185,
    "category": "soup",
    "count": "330 г",
    "image": "assets/mushroom_soup.png",
    "kind": "veg"
  },
  {
    "keyword": "norwegian_soup",
    "name": "Норвежский суп",
    "price": 270,
    "category": "soup",
    "count": "330 г",
    "image": "assets/norwegian_soup.png",
    "kind": "fish"
  },
  {
    "keyword": "ramen",
    "name": "Рамен",
    "price": 375,
    "category": "soup",
    "count": "425 г",
    "image": "assets/ramen.png",
    "kind": "meat"
  },
  {
    "keyword": "tom_yum",
    "name": "Том ям с креветками",
    "price": 650,
    "category": "soup",
    "count": "500 г",
    "image": "assets/tom_yum.png",
    "kind": "fish"
  },
  {
    "keyword": "chicken_soup",
    "name": "Куриный суп",
    "price": 330,
    "category": "soup",
    "count": "350 г",
    "image": "assets/chicken_soup.png",
    "kind": "meat"
  },
  {
    "keyword": "fried_potatoes",
    "name": "Жареная картошка с грибами",
    "price": 150,
    "category": "main-course",
    "count": "250 г",
    "image": "assets/fried_potatoes.png",
    "kind": "veg"
  },
  {
    "keyword": "lasagna",
    "name": "Лазанья",
    "price": 385,
    "category": "main-course",
    "count": "310 г",
    "image": "assets/lasagna.png",
    "kind": "meat"
  },
  {
    "keyword": "chicken_cutlets",
    "name": "Котлеты из курицы с картофельным пюре",
    "price": 225,
    "category": "main-course",
    "count": "280 г",
    "image": "assets/chicken_cutlets.png",
    "kind": "meat"
  },
  {
    "keyword": "fish_cutlet",
    "name": "Рыбная котлета с рисом и спаржей",
    "price": 320,
    "category": "main-course",
    "count": "270 г",
    "image": "assets/fish_cutlet.png",
    "kind": "fish"
  },
  {
    "keyword": "pizza_margherita",
    "name": "Пицца Маргарита",
    "price": 450,
    "category": "main-course",
    "count": "470 г",
    "image": "assets/pizza_margherita.png",
    "kind": "veg"
  },
  {
    "keyword": "shrimp_pasta",
    "name": "Паста с креветками",
    "price": 340,
    "category": "main-course",
    "count": "280 г",
    "image": "assets/shrimp_pasta.png",
    "kind": "fish"
  },
  {
    "keyword": "korean_salad",
    "name": "Корейский салат с овощами и яйцом",
    "price": 330,
    "category": "salad",
    "count": "250 г",
    "image": "assets/korean_salad.png",
    "kind": "veg"
  },
  {
    "keyword": "caesar",
    "name": "Цезарь с цыплёнком",
    "price": 370,
    "category": "salad",
    "count": "220 г",
    "image": "assets/caesar.png",
    "kind": "meat"
  },
  {
    "keyword": "caprese",
    "name": "Капрезе с моцареллой",
    "price": 350,
    "category": "salad",
    "count": "235 г",
    "image": "assets/caprese.png",
    "kind": "veg"
  },
  {
    "keyword": "tuna_salad",
    "name": "Салат с тунцом",
    "price": 480,
    "category": "salad",
    "count": "250 г",
    "image": "assets/tuna_salad.png",
    "kind": "fish"
  },
  {
    "keyword": "fries_caesar",
    "name": "Картофель фри с соусом Цезарь",
    "price": 280,
    "category": "salad",
    "count": "235 г",
    "image": "assets/fries_caesar.png",
    "kind": "veg"
  },
  {
    "keyword": "fries_ketchup",
    "name": "Картофель фри с кетчупом",
    "price": 260,
    "category": "salad",
    "count": "235 г",
    "image": "assets/fries_ketchup.png",
    "kind": "veg"
  },
  {
    "keyword": "orange_juice",
    "name": "Апельсиновый сок",
    "price": 120,
    "category": "drink",
    "count": "300 мл",
    "image": "assets/orange_juice.png",
    "kind": "cold"
  },
  {
    "keyword": "apple_juice",
    "name": "Яблочный сок",
    "price": 90,
    "category": "drink",
    "count": "300 мл",
    "image": "assets/apple_juice.png",
    "kind": "cold"
  },
  {
    "keyword": "carrot_juice",
    "name": "Морковный сок",
    "price": 110,
    "category": "drink",
    "count": "300 мл",
    "image": "assets/carrot_juice.png",
    "kind": "cold"
  },
  {
    "keyword": "cappuccino",
    "name": "Капучино",
    "price": 180,
    "category": "drink",
    "count": "300 мл",
    "image": "assets/cappuccino.png",
    "kind": "hot"
  },
  {
    "keyword": "green_tea",
    "name": "Зелёный чай",
    "price": 100,
    "category": "drink",
    "count": "300 мл",
    "image": "assets/green_tea.png",
    "kind": "hot"
  },
  {
    "keyword": "black_tea",
    "name": "Чёрный чай",
    "price": 90,
    "category": "drink",
    "count": "300 мл",
    "image": "assets/black_tea.png",
    "kind": "hot"
  },
  {
    "keyword": "baklava",
    "name": "Пахлава",
    "price": 220,
    "category": "dessert",
    "count": "300 г",
    "image": "assets/baklava.png",
    "kind": "medium"
  },
  {
    "keyword": "cheesecake",
    "name": "Чизкейк",
    "price": 240,
    "category": "dessert",
    "count": "125 г",
    "image": "assets/cheesecake.png",
    "kind": "small"
  },
  {
    "keyword": "chocolate_cheesecake",
    "name": "Шоколадный чизкейк",
    "price": 260,
    "category": "dessert",
    "count": "125 г",
    "image": "assets/chocolate_cheesecake.png",
    "kind": "small"
  },
  {
    "keyword": "chocolate_cake",
    "name": "Шоколадный торт",
    "price": 270,
    "category": "dessert",
    "count": "140 г",
    "image": "assets/chocolate_cake.png",
    "kind": "small"
  },
  {
    "keyword": "donuts_small",
    "name": "Пончики (3 штуки)",
    "price": 410,
    "category": "dessert",
    "count": "350 г",
    "image": "assets/donuts_small.png",
    "kind": "medium"
  },
  {
    "keyword": "donuts_large",
    "name": "Пончики (6 штук)",
    "price": 650,
    "category": "dessert",
    "count": "700 г",
    "image": "assets/donuts_large.png",
    "kind": "large"
  }
];
