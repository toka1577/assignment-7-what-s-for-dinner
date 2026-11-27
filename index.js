var meals = [
  {
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    image: "./imegs/photo-1467003909585-2f8a72700288.jpg",
    rating: "4.9",
    reviews: "(187 reviews)",
    difficulty: "Easy",
    category: "Seafood",
    prepTime: "10 min",
    cookTime: "15 min",
    totalMinutes: 25,
    servings: "2 people",
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes."
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "35g",
      carbs: "28g",
      fat: "14g",
      fiber: "0g",
      sodium: "720mg"
    },
    tips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal"
    ]
  },
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "./imegs/photo-1547592166-23ac45744acd.jpg",
    rating: "4.7",
    reviews: "(267 reviews)",
    difficulty: "Intermediate",
    category: "Mediterranean",
    prepTime: "15 min",
    cookTime: "60 min",
    totalMinutes: 75,
    servings: "4 people",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white grape juice",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated"
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese."
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg"
    },
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning"
    ]
  },
  {
    name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    image: "./imegs/photo-1546069901-ba9599a7e63c.jpg",
    rating: "4.7",
    reviews: "(367 reviews)",
    difficulty: "Easy",
    category: "Asian",
    prepTime: "15 min",
    cookTime: "20 min",
    totalMinutes: 35,
    servings: "2 people",
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil"
    ],
    instructions: [
      "Cook rice according to package instructions.",
      "Heat sesame oil in a large skillet and sear chicken thighs until golden.",
      "Add broccoli florets and carrots, stir-frying for 4 minutes.",
      "Pour teriyaki sauce and simmer until thick and glossy.",
      "Serve hot over rice and top with sesame seeds and green onions."
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "38g",
      carbs: "58g",
      fat: "14g",
      fiber: "5g",
      sodium: "840mg"
    },
    tips: [
      "Chicken thighs stay much juicier than chicken breast",
      "Toast sesame seeds in a dry pan for 1 minute for extra aroma",
      "Cut vegetables evenly so they cook at the same speed"
    ]
  }
];

var currentMealIndex = -1;
var currentTab = "ingredients";

var mealImg = document.getElementById("meal-img");
var mealRating = document.getElementById("meal-rating");
var mealReviews = document.getElementById("meal-reviews");
var prepTime = document.getElementById("prep-time");
var cookTime = document.getElementById("cook-time");
var servings = document.getElementById("servings");
var mealDifficulty = document.getElementById("meal-difficulty");
var mealCategory = document.getElementById("meal-category");
var mealTitle = document.getElementById("meal-title");
var mealDesc = document.getElementById("meal-desc");
var timeWarning = document.getElementById("time-warning");
var tabContent = document.getElementById("tab-content");
var tabButtons = document.querySelectorAll(".tab-btn");
var randomBtn = document.getElementById("random-btn");

function renderTab(meal) {
  var html = "";

  if (currentTab === "ingredients") {
    html += '<div class="ingredients-box">';
    for (var i = 0; i < meal.ingredients.length; i++) {
      html += '<div class="ingredient-item">' +
                '<span class="num-circle">' + (i + 1) + '</span>' +
                '<span>' + meal.ingredients[i] + '</span>' +
              '</div>';
    }
    html += '</div>';
  } else if (currentTab === "instructions") {
    html += '<div class="instructions-list">';
    for (var j = 0; j < meal.instructions.length; j++) {
      html += '<div class="instruction-item">' +
                '<span class="step-square">' + (j + 1) + '</span>' +
                '<p>' + meal.instructions[j] + '</p>' +
              '</div>';
    }
    html += '</div>';
  } else if (currentTab === "nutrition") {
    var n = meal.nutrition;
    html += '<div class="nutrition-grid">' +
              '<div class="nutri-card"><div class="nutri-left"><i class="fa-solid fa-fire orange-icon"></i><span>Calories</span></div><strong>' + n.calories + '</strong></div>' +
              '<div class="nutri-card"><div class="nutri-left"><i class="fa-solid fa-dumbbell blue-icon"></i><span>Protein</span></div><strong>' + n.protein + '</strong></div>' +
              '<div class="nutri-card"><div class="nutri-left"><i class="fa-solid fa-wheat-awn orange-icon"></i><span>Carbohydrates</span></div><strong>' + n.carbs + '</strong></div>' +
              '<div class="nutri-card"><div class="nutri-left"><i class="fa-solid fa-droplet red-icon"></i><span>Fat</span></div><strong>' + n.fat + '</strong></div>' +
              '<div class="nutri-card"><div class="nutri-left"><i class="fa-solid fa-seedling" style="color:#16a34a;"></i><span>Fiber</span></div><strong>' + n.fiber + '</strong></div>' +
              '<div class="nutri-card"><div class="nutri-left"><i class="fa-solid fa-cube" style="color:#ec4899;"></i><span>Sodium</span></div><strong>' + n.sodium + '</strong></div>' +
            '</div>';
  } else if (currentTab === "tips") {
    html += '<div class="tips-list">';
    for (var k = 0; k < meal.tips.length; k++) {
      html += '<div class="tip-card">' +
                '<i class="fa-solid fa-circle-check"></i>' +
                '<span>' + meal.tips[k] + '</span>' +
              '</div>';
    }
    html += '</div>';
  }

  tabContent.innerHTML = html;
}

function renderMeal(meal) {
  mealImg.src = meal.image;
  mealRating.textContent = meal.rating;
  mealReviews.textContent = meal.reviews;
  prepTime.textContent = meal.prepTime;
  cookTime.textContent = meal.cookTime;
  servings.textContent = meal.servings;
  mealDifficulty.textContent = meal.difficulty;
  mealCategory.textContent = meal.category;
  mealTitle.textContent = meal.name;
  mealDesc.textContent = meal.description;

  if (meal.totalMinutes > 45) {
    timeWarning.classList.remove("hidden");
  } else {
    timeWarning.classList.add("hidden");
  }

  renderTab(meal);
}

function pickRandomMeal() {
  var randomIndex = Math.floor(Math.random() * meals.length);
  if (meals.length > 1 && randomIndex === currentMealIndex) {
    randomIndex = (randomIndex + 1) % meals.length;
  }
  currentMealIndex = randomIndex;
  renderMeal(meals[currentMealIndex]);
}

randomBtn.addEventListener("click", pickRandomMeal);

for (var i = 0; i < tabButtons.length; i++) {
  tabButtons[i].addEventListener("click", function () {
    for (var j = 0; j < tabButtons.length; j++) {
      tabButtons[j].classList.remove("active");
    }
    this.classList.add("active");
    currentTab = this.getAttribute("data-tab");
    renderTab(meals[currentMealIndex]);
  });
}

pickRandomMeal();
