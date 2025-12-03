// Think JS

// Variables
var _recipeImage = document.getElementById('_recipeImage');
var _recipeRating = document.getElementById('_recipeRating');
var _recipeReviews = document.getElementById('_recipeReviews');

var _recipePrepTime = document.getElementById('_recipePrepTime');
var _recipeCookTime = document.getElementById('_recipeCookTime');
var _recipeServings = document.getElementById('_recipeServings');

var _recipeSkill = document.getElementById('_recipeSkill');
var _recipeOrigin = document.getElementById('_recipeOrigin');
var _recipeTitle = document.getElementById('_recipeTitle');
var _recipeDesc = document.getElementById('_recipeDesc');

var _recipeNoteContainer = document.getElementById('timePrep');

var ingredients = document.getElementById('ingredients');
var instructions = document.getElementById('instructions');
var tips = document.getElementById('tips');

// Functions

// Reset Function
function recipeReset() {
    // Inge
    ingredients.innerHTML = '';
    // instructions
    instructions.innerHTML = '';
    // Tips
    tips.innerHTML = '';
}
// Reciepe One
function Recipe_Greek_Moussaka() {
    // Top
    _recipeImage.src = './images/recipe-1.webp';
    _recipeRating.innerHTML = '4.8';
    _recipeReviews.innerHTML = '(234 reviews)';
    _recipePrepTime.innerHTML = '30 min';
    _recipeCookTime.innerHTML = '60 min';
    _recipeServings.innerHTML = '4 people';
    // Bottom
    _recipeSkill.innerHTML = 'Intermediate';
    _recipeOrigin.innerHTML = 'Mediterranean';
    _recipeTitle.innerHTML = 'Greek Moussaka';
    _recipeDesc.innerHTML = 'Traditional layered eggplant casserole with lamb';

    // Note
    _recipeNoteContainer.style.setProperty('display', 'flex', 'important');
    // Inge
    var recipeOneIngredients = [
        '3 large eggplants, sliced',
        '500g ground lamb',
        '400g canned tomatoes',
        '1 onion, diced',
        '3 cloves garlic, minced',
        '500ml béchamel sauce',
        '100g parmesan cheese',
        'Cinnamon and oregano',
        'Olive oil'
    ]
    for (var i = 0; i < recipeOneIngredients.length; i++) {
        ingredients.innerHTML += `<li class="d-flex gap-2">
                                <div class="p-1 fs-smaller text-white fw-700 rounded-circle d-flex justify-content-center align-items-center">
                                    ${i + 1}</div>${recipeOneIngredients[i]}</li>`
    }
    // instructions
    var recipeOneInstructions = [
        'Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.',
        'Brush eggplant slices with olive oil, grill or bake until softened.',
        'Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.',
        'Preheat oven to 180°C (350°F).',
        'Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.',
        'Bake for 45 minutes until golden. Let rest 15 minutes before serving.'
    ]
    for (var i = 0; i < recipeOneInstructions.length; i++) {
        instructions.innerHTML += `<li class="d-flex gap-2 align-items-center">
                                                <div class="p-1 small text-white fw-700 rounded-4 d-flex justify-content-center align-items-center">
                                                    ${i + 1}</div>${recipeOneInstructions[i]}</li>`
    }
    // nutrition
    var recipeOneNutritionFacts = ['calorie', 'protien', 'carb', 'fat', 'fiber', 'sodium'];
    var recipeOneNutritionValues = ['580 kcal', '36g', '32g', '32g', '8g', '820mg'];
    for (var i = 0; i < recipeOneNutritionFacts.length; i++) {
        document.getElementById(recipeOneNutritionFacts[i]).innerHTML = recipeOneNutritionValues[i];
    }
    // Tips
    var recipeOneTips = [
        'Salt eggplant to remove bitterness',
        'Don\'t skip the resting time - it helps set the layers',
        'Use ground beef if lamb is unavailable',
        'Make ahead and reheat for easier serving'
    ]

    for (let i = 0; i < recipeOneTips.length; i++) {
        tips.innerHTML += `<li class="d-flex gap-2 align-items-center p-3 rounded-3">
                                <div class="d-flex gap-2 align-items-center">
                                    <div class="check-color"><i class="fa-solid fa-circle-check"></i></div>
                                    <span>${recipeOneTips[i]}</span>
                                </div>
                            </li>`
    }

}
// Recipe Two
function Recipe_Italian_Lasagna() {
    // Top
    _recipeImage.src = './images/recipe-2.webp';
    _recipeRating.innerHTML = '4.9';
    _recipeReviews.innerHTML = '(412 reviews)';
    _recipePrepTime.innerHTML = '40 min';
    _recipeCookTime.innerHTML = '75 min';
    _recipeServings.innerHTML = '6 people';
    // Bottom
    _recipeSkill.innerHTML = 'Intermediate';
    _recipeOrigin.innerHTML = 'Italian';
    _recipeTitle.innerHTML = 'Classic Italian Lasagna';
    _recipeDesc.innerHTML = 'Rich layers of pasta, cheese, and meat sauce baked to perfection.';
    // Note
    // _recipeNoteContainer.style.setProperty('display', 'flex', 'important');
    // Ingredients
    var recipeOneIngredients = [
        '12 lasagna noodles',
        '500g ground beef',
        '1 onion, diced',
        '2 cloves garlic, minced',
        '800g canned tomatoes',
        '200g mozzarella cheese',
        '100g parmesan cheese',
        '500g ricotta cheese',
        'Olive oil, basil, salt, pepper'
    ];
    for (var i = 0; i < recipeOneIngredients.length; i++) {
        ingredients.innerHTML += `<li class="d-flex gap-2"><div class="p-1 fs-smaller text-white fw-700 rounded-circle d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneIngredients[i]}</li>`;
    }
    // Instructions
    var recipeOneInstructions = [
        'Cook noodles according to package directions.',
        'Sauté onion and garlic in olive oil, add beef and cook until browned.',
        'Add tomatoes and herbs, simmer for 20 minutes.',
        'Layer noodles, meat sauce, ricotta, and cheeses in a baking dish.',
        'Repeat layers and top with mozzarella and parmesan.',
        'Bake at 180°C for 45 minutes. Let rest 10 minutes before serving.'
    ];
    for (var i = 0; i < recipeOneInstructions.length; i++) {
        instructions.innerHTML += `<li class="d-flex gap-2 align-items-center"><div class="p-1 small text-white fw-700 rounded-4 d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneInstructions[i]}</li>`;
    }
    // Nutrition
    var recipeOneNutritionFacts = ['calorie', 'protien', 'carb', 'fat', 'fiber', 'sodium'];
    var recipeOneNutritionValues = ['620 kcal', '40g', '45g', '28g', '5g', '890mg'];
    for (var i = 0; i < recipeOneNutritionFacts.length; i++) {
        document.getElementById(recipeOneNutritionFacts[i]).innerHTML = recipeOneNutritionValues[i];
    }
    // Tips
    var recipeOneTips = [
        'Use fresh basil for best flavor.',
        'Let lasagna rest before slicing.',
        'Prepare a day ahead for richer taste.',
        'Try with spinach layers for variation.'
    ];
    for (let i = 0; i < recipeOneTips.length; i++) {
        tips.innerHTML += `<li class="d-flex gap-2 align-items-center p-3 rounded-3"><div class="d-flex gap-2 align-items-center"><div class="check-color"><i class="fa-solid fa-circle-check"></i></div><span>${recipeOneTips[i]}</span></div></li>`;
    }
}
// Recipe Three
function Recipe_Indian_Butter_Chicken() {
    // Top
    _recipeImage.src = './images/recipe-3.webp';
    _recipeRating.innerHTML = '4.7';
    _recipeReviews.innerHTML = '(521 reviews)';
    _recipePrepTime.innerHTML = '25 min';
    _recipeCookTime.innerHTML = '45 min';
    _recipeServings.innerHTML = '4 people';
    // Bottom
    _recipeSkill.innerHTML = 'Easy';
    _recipeOrigin.innerHTML = 'Indian';
    _recipeTitle.innerHTML = 'Butter Chicken';
    _recipeDesc.innerHTML = 'Creamy tomato-based curry with tender chicken pieces.';
    _recipeNoteContainer.style.setProperty('display', 'flex', 'important');
    // Ingredients
    var recipeOneIngredients = [
        '600g chicken breast, cubed',
        '1 cup yogurt',
        '2 tbsp butter',
        '1 onion, finely chopped',
        '3 cloves garlic, minced',
        '1 tbsp ginger paste',
        '2 cups tomato puree',
        '1 cup cream',
        'Garam masala, chili powder, salt'
    ];
    for (var i = 0; i < recipeOneIngredients.length; i++) {
        ingredients.innerHTML += `<li class="d-flex gap-2"><div class="p-1 fs-smaller text-white fw-700 rounded-circle d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneIngredients[i]}</li>`;
    }
    // Instructions
    var recipeOneInstructions = [
        'Marinate chicken in yogurt and spices for 1 hour.',
        'Cook chicken until browned, set aside.',
        'In the same pan, sauté onion, garlic, and ginger.',
        'Add tomato puree, butter, and cream; simmer 10 minutes.',
        'Add chicken and simmer until sauce thickens.',
        'Serve with rice or naan.'
    ];
    for (var i = 0; i < recipeOneInstructions.length; i++) {
        instructions.innerHTML += `<li class="d-flex gap-2 align-items-center"><div class="p-1 small text-white fw-700 rounded-4 d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneInstructions[i]}</li>`;
    }
    // Nutrition
    var recipeOneNutritionFacts = ['calorie', 'protien', 'carb', 'fat', 'fiber', 'sodium'];
    var recipeOneNutritionValues = ['490 kcal', '38g', '20g', '30g', '4g', '760mg'];
    for (var i = 0; i < recipeOneNutritionFacts.length; i++) {
        document.getElementById(recipeOneNutritionFacts[i]).innerHTML = recipeOneNutritionValues[i];
    }
    // Tips
    var recipeOneTips = [
        'Use boneless thighs for more flavor.',
        'Toast spices for a deeper aroma.',
        'Add extra cream for richer sauce.',
        'Pairs well with garlic naan.'
    ];
    for (let i = 0; i < recipeOneTips.length; i++) {
        tips.innerHTML += `<li class="d-flex gap-2 align-items-center p-3 rounded-3"><div class="d-flex gap-2 align-items-center"><div class="check-color"><i class="fa-solid fa-circle-check"></i></div><span>${recipeOneTips[i]}</span></div></li>`;
    }
}
// Recipe Four
function Recipe_Mexican_Burrito_Bowl() {
    // Top
    _recipeImage.src = './images/recipe-4.webp';
    _recipeRating.innerHTML = '4.6';
    _recipeReviews.innerHTML = '(348 reviews)';
    _recipePrepTime.innerHTML = '20 min';
    _recipeCookTime.innerHTML = '30 min';
    _recipeServings.innerHTML = '2 people';
    // Bottom
    _recipeSkill.innerHTML = 'Easy';
    _recipeOrigin.innerHTML = 'Mexican';
    _recipeTitle.innerHTML = 'Chicken Burrito Bowl';
    _recipeDesc.innerHTML = 'A healthy and flavorful rice bowl loaded with chicken and fresh toppings.';
    // Note
    // _recipeNoteContainer.style.setProperty('display', 'flex', 'important');
    // Ingredients
    var recipeOneIngredients = [
        '200g grilled chicken breast, sliced',
        '1 cup cooked rice',
        '1/2 cup black beans',
        '1/2 cup corn',
        '1/2 cup diced tomatoes',
        '1/4 cup shredded cheese',
        'Avocado slices',
        'Lime wedges',
        'Cilantro for garnish'
    ];
    for (var i = 0; i < recipeOneIngredients.length; i++) {
        ingredients.innerHTML += `<li class="d-flex gap-2"><div class="p-1 fs-smaller text-white fw-700 rounded-circle d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneIngredients[i]}</li>`;
    }
    // Instructions
    var recipeOneInstructions = [
        'Cook rice and set aside.',
        'Prepare grilled chicken and slice into strips.',
        'In a bowl, layer rice, beans, corn, tomatoes, and chicken.',
        'Top with cheese, avocado, and cilantro.',
        'Squeeze lime juice before serving.'
    ];
    for (var i = 0; i < recipeOneInstructions.length; i++) {
        instructions.innerHTML += `<li class="d-flex gap-2 align-items-center"><div class="p-1 small text-white fw-700 rounded-4 d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneInstructions[i]}</li>`;
    }
    // Nutrition
    var recipeOneNutritionFacts = ['calorie', 'protien', 'carb', 'fat', 'fiber', 'sodium'];
    var recipeOneNutritionValues = ['520 kcal', '35g', '45g', '18g', '10g', '680mg'];
    for (var i = 0; i < recipeOneNutritionFacts.length; i++) {
        document.getElementById(recipeOneNutritionFacts[i]).innerHTML = recipeOneNutritionValues[i];
    }
    // Tips
    var recipeOneTips = [
        'Use brown rice for extra fiber.',
        'Add jalapeños for heat.',
        'Mix with sour cream or salsa.',
        'Perfect for meal prep!'
    ];
    for (let i = 0; i < recipeOneTips.length; i++) {
        tips.innerHTML += `<li class="d-flex gap-2 align-items-center p-3 rounded-3"><div class="d-flex gap-2 align-items-center"><div class="check-color"><i class="fa-solid fa-circle-check"></i></div><span>${recipeOneTips[i]}</span></div></li>`;
    }
}
// Recipe Five
function Recipe_French_Ratatouille() {
    // Top
    _recipeImage.src = './images/recipe-5.webp';
    _recipeRating.innerHTML = '4.8';
    _recipeReviews.innerHTML = '(298 reviews)';
    _recipePrepTime.innerHTML = '25 min';
    _recipeCookTime.innerHTML = '45 min';
    _recipeServings.innerHTML = '4 people';
    // Bottom
    _recipeSkill.innerHTML = 'Intermediate';
    _recipeOrigin.innerHTML = 'French';
    _recipeTitle.innerHTML = 'French Ratatouille';
    _recipeDesc.innerHTML = 'Colorful Provençal vegetable stew rich with olive oil and herbs.';
    _recipeNoteContainer.style.setProperty('display', 'flex', 'important');
    // Ingredients
    var recipeOneIngredients = [
        '1 eggplant, diced',
        '1 zucchini, diced',
        '1 yellow squash, diced',
        '1 red bell pepper, diced',
        '1 onion, chopped',
        '3 tomatoes, chopped',
        '3 cloves garlic, minced',
        'Olive oil, thyme, basil, salt, pepper'
    ];
    for (var i = 0; i < recipeOneIngredients.length; i++) {
        ingredients.innerHTML += `<li class="d-flex gap-2"><div class="p-1 fs-smaller text-white fw-700 rounded-circle d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneIngredients[i]}</li>`;
    }
    // Instructions
    var recipeOneInstructions = [
        'Sauté onions and garlic in olive oil until soft.',
        'Add eggplant and cook for 5 minutes.',
        'Add zucchini, squash, and peppers, cook 10 more minutes.',
        'Add tomatoes and herbs, simmer gently for 20 minutes.',
        'Adjust seasoning and serve warm.'
    ];
    for (var i = 0; i < recipeOneInstructions.length; i++) {
        instructions.innerHTML += `<li class="d-flex gap-2 align-items-center"><div class="p-1 small text-white fw-700 rounded-4 d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneInstructions[i]}</li>`;
    }
    // Nutrition
    var recipeOneNutritionFacts = ['calorie', 'protien', 'carb', 'fat', 'fiber', 'sodium'];
    var recipeOneNutritionValues = ['180 kcal', '4g', '18g', '9g', '6g', '420mg'];
    for (var i = 0; i < recipeOneNutritionFacts.length; i++) {
        document.getElementById(recipeOneNutritionFacts[i]).innerHTML = recipeOneNutritionValues[i];
    }
    // Tips
    var recipeOneTips = [
        'Use ripe tomatoes for natural sweetness.',
        'Do not overcook to keep vegetables distinct.',
        'Drizzle with balsamic glaze before serving.',
        'Serve with crusty bread or rice.'
    ];
    for (let i = 0; i < recipeOneTips.length; i++) {
        tips.innerHTML += `<li class="d-flex gap-2 align-items-center p-3 rounded-3"><div class="d-flex gap-2 align-items-center"><div class="check-color"><i class="fa-solid fa-circle-check"></i></div><span>${recipeOneTips[i]}</span></div></li>`;
    }
}
// Recipe Six
function Recipe_Japanese_Ramen() {
    // Top
    _recipeImage.src = './images/recipe-6.webp';
    _recipeRating.innerHTML = '4.9';
    _recipeReviews.innerHTML = '(654 reviews)';
    _recipePrepTime.innerHTML = '20 min';
    _recipeCookTime.innerHTML = '40 min';
    _recipeServings.innerHTML = '2 people';
    // Bottom
    _recipeSkill.innerHTML = 'Intermediate';
    _recipeOrigin.innerHTML = 'Japanese';
    _recipeTitle.innerHTML = 'Japanese Ramen';
    _recipeDesc.innerHTML = 'Warm umami broth with noodles, soft-boiled egg, and tender pork.';
    // Note
    // _recipeNoteContainer.style.setProperty('display', 'flex', 'important');
    // Ingredients
    var recipeOneIngredients = [
        '200g ramen noodles',
        '300g sliced pork belly',
        '2 soft-boiled eggs',
        '1L chicken broth',
        '2 tbsp soy sauce',
        '1 tbsp miso paste',
        '1 tsp sesame oil',
        'Green onions, seaweed, chili oil for garnish'
    ];
    for (var i = 0; i < recipeOneIngredients.length; i++) {
        ingredients.innerHTML += `<li class="d-flex gap-2"><div class="p-1 fs-smaller text-white fw-700 rounded-circle d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneIngredients[i]}</li>`;
    }
    // Instructions
    var recipeOneInstructions = [
        'Prepare broth with chicken stock, soy sauce, and miso paste.',
        'Cook noodles according to package directions.',
        'Pan-fry pork belly until crispy.',
        'Assemble bowl with noodles, broth, and toppings.',
        'Add soft-boiled egg and drizzle sesame oil before serving.'
    ];
    for (var i = 0; i < recipeOneInstructions.length; i++) {
        instructions.innerHTML += `<li class="d-flex gap-2 align-items-center"><div class="p-1 small text-white fw-700 rounded-4 d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneInstructions[i]}</li>`;
    }
    // Nutrition
    var recipeOneNutritionFacts = ['calorie', 'protien', 'carb', 'fat', 'fiber', 'sodium'];
    var recipeOneNutritionValues = ['560 kcal', '32g', '45g', '22g', '3g', '920mg'];
    for (var i = 0; i < recipeOneNutritionFacts.length; i++) {
        document.getElementById(recipeOneNutritionFacts[i]).innerHTML = recipeOneNutritionValues[i];
    }
    // Tips
    var recipeOneTips = [
        'Simmer broth slowly for rich flavor.',
        'Use marinated eggs for extra taste.',
        'Add chili oil for spice.',
        'Serve immediately to keep noodles springy.'
    ];
    for (let i = 0; i < recipeOneTips.length; i++) {
        tips.innerHTML += `<li class="d-flex gap-2 align-items-center p-3 rounded-3"><div class="d-flex gap-2 align-items-center"><div class="check-color"><i class="fa-solid fa-circle-check"></i></div><span>${recipeOneTips[i]}</span></div></li>`;
    }
}
// Recipe Seven
function Recipe_American_Cheeseburger() {
    // Top
    _recipeImage.src = './images/recipe-7.webp';
    _recipeRating.innerHTML = '4.5';
    _recipeReviews.innerHTML = '(589 reviews)';
    _recipePrepTime.innerHTML = '15 min';
    _recipeCookTime.innerHTML = '15 min';
    _recipeServings.innerHTML = '2 people';
    // Bottom
    _recipeSkill.innerHTML = 'Easy';
    _recipeOrigin.innerHTML = 'American';
    _recipeTitle.innerHTML = 'Classic Cheeseburger';
    _recipeDesc.innerHTML = 'Juicy grilled beef patty with melted cheese and fresh toppings.';
    _recipeNoteContainer.style.setProperty('display', 'flex', 'important');
    // Ingredients
    var recipeOneIngredients = [
        '2 beef patties (150g each)',
        '2 burger buns',
        '2 slices cheddar cheese',
        'Lettuce leaves',
        'Tomato slices',
        'Onion rings',
        'Pickles',
        'Ketchup, mustard, mayo'
    ];
    for (var i = 0; i < recipeOneIngredients.length; i++) {
        ingredients.innerHTML += `<li class="d-flex gap-2"><div class="p-1 fs-smaller text-white fw-700 rounded-circle d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneIngredients[i]}</li>`;
    }
    // Instructions
    var recipeOneInstructions = [
        'Season patties with salt and pepper.',
        'Grill patties 3-4 minutes per side.',
        'Top with cheese slices and let melt.',
        'Toast buns lightly on the grill.',
        'Assemble burger with toppings and sauces.',
        'Serve immediately with fries.'
    ];
    for (var i = 0; i < recipeOneInstructions.length; i++) {
        instructions.innerHTML += `<li class="d-flex gap-2 align-items-center"><div class="p-1 small text-white fw-700 rounded-4 d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneInstructions[i]}</li>`;
    }
    // Nutrition
    var recipeOneNutritionFacts = ['calorie', 'protien', 'carb', 'fat', 'fiber', 'sodium'];
    var recipeOneNutritionValues = ['700 kcal', '42g', '35g', '40g', '3g', '980mg'];
    for (var i = 0; i < recipeOneNutritionFacts.length; i++) {
        document.getElementById(recipeOneNutritionFacts[i]).innerHTML = recipeOneNutritionValues[i];
    }
    // Tips
    var recipeOneTips = [
        'Use fresh ground beef for best flavor.',
        'Butter buns for extra crisp.',
        'Add caramelized onions for sweetness.',
        'Melt cheese completely for gooey texture.'
    ];
    for (let i = 0; i < recipeOneTips.length; i++) {
        tips.innerHTML += `<li class="d-flex gap-2 align-items-center p-3 rounded-3"><div class="d-flex gap-2 align-items-center"><div class="check-color"><i class="fa-solid fa-circle-check"></i></div><span>${recipeOneTips[i]}</span></div></li>`;
    }
}
// Recipe Eight
function Recipe_Egyptian_Koshari() {
    // Top
    _recipeImage.src = './images/recipe-8.webp';
    _recipeRating.innerHTML = '4.9';
    _recipeReviews.innerHTML = '(845 reviews)';
    _recipePrepTime.innerHTML = '30 min';
    _recipeCookTime.innerHTML = '40 min';
    _recipeServings.innerHTML = '4 people';
    // Bottom
    _recipeSkill.innerHTML = 'Intermediate';
    _recipeOrigin.innerHTML = 'Egyptian';
    _recipeTitle.innerHTML = 'Egyptian Koshari';
    _recipeDesc.innerHTML = 'A hearty mix of rice, pasta, lentils, and crispy onions topped with spicy tomato sauce.';
    // Note
    // _recipeNoteContainer.style.setProperty('display', 'flex', 'important');

    // Ingredients
    var recipeOneIngredients = [
        '1 cup rice',
        '1 cup brown lentils',
        '1 cup elbow pasta',
        '2 onions, sliced and fried',
        '3 cloves garlic, minced',
        '2 cups tomato sauce',
        '2 tbsp vinegar',
        'Chili flakes, cumin, salt, pepper'
    ];
    for (var i = 0; i < recipeOneIngredients.length; i++) {
        ingredients.innerHTML += `<li class="d-flex gap-2"><div class="p-1 fs-smaller text-white fw-700 rounded-circle d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneIngredients[i]}</li>`;
    }

    // Instructions
    var recipeOneInstructions = [
        'Cook lentils until tender; drain.',
        'Boil rice and pasta separately.',
        'Prepare tomato sauce with garlic, vinegar, and spices.',
        'Layer lentils, rice, pasta, and sauce.',
        'Top with crispy onions and serve hot.'
    ];
    for (var i = 0; i < recipeOneInstructions.length; i++) {
        instructions.innerHTML += `<li class="d-flex gap-2 align-items-center"><div class="p-1 small text-white fw-700 rounded-4 d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneInstructions[i]}</li>`;
    }

    // Nutrition
    var recipeOneNutritionFacts = ['calorie', 'protien', 'carb', 'fat', 'fiber', 'sodium'];
    var recipeOneNutritionValues = ['620 kcal', '22g', '110g', '12g', '10g', '640mg'];
    for (var i = 0; i < recipeOneNutritionFacts.length; i++) {
        document.getElementById(recipeOneNutritionFacts[i]).innerHTML = recipeOneNutritionValues[i];
    }

    // Tips
    var recipeOneTips = [
        'Fry onions until dark golden for real flavor.',
        'Use short-grain rice for the best texture.',
        'Make extra tomato sauce for serving.',
        'Add chickpeas for an authentic touch.'
    ];
    for (let i = 0; i < recipeOneTips.length; i++) {
        tips.innerHTML += `<li class="d-flex gap-2 align-items-center p-3 rounded-3"><div class="d-flex gap-2 align-items-center"><div class="check-color"><i class="fa-solid fa-circle-check"></i></div><span>${recipeOneTips[i]}</span></div></li>`;
    }
}
// Recipe Nine
function Recipe_Greek_Salad() {
    // Top
    _recipeImage.src = './images/recipe-9.webp';
    _recipeRating.innerHTML = '4.6';
    _recipeReviews.innerHTML = '(276 reviews)';
    _recipePrepTime.innerHTML = '10 min';
    _recipeCookTime.innerHTML = '0 min';
    _recipeServings.innerHTML = '2 people';
    // Bottom
    _recipeSkill.innerHTML = 'Easy';
    _recipeOrigin.innerHTML = 'Greek';
    _recipeTitle.innerHTML = 'Greek Salad';
    _recipeDesc.innerHTML = 'Fresh mix of tomatoes, cucumber, olives, feta, and olive oil.';
    _recipeNoteContainer.style.setProperty('display', 'flex', 'important');

    // Ingredients
    var recipeOneIngredients = [
        '2 tomatoes, chopped',
        '1 cucumber, sliced',
        '1/2 red onion, thinly sliced',
        '1/2 cup kalamata olives',
        '100g feta cheese, cubed',
        '2 tbsp olive oil',
        '1 tbsp lemon juice',
        'Oregano, salt, pepper'
    ];
    for (var i = 0; i < recipeOneIngredients.length; i++) {
        ingredients.innerHTML += `<li class="d-flex gap-2"><div class="p-1 fs-smaller text-white fw-700 rounded-circle d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneIngredients[i]}</li>`;
    }

    // Instructions
    var recipeOneInstructions = [
        'Combine all chopped vegetables in a large bowl.',
        'Add feta cheese and olives.',
        'Whisk olive oil, lemon juice, and oregano together.',
        'Pour dressing over salad and toss gently.',
        'Serve chilled.'
    ];
    for (var i = 0; i < recipeOneInstructions.length; i++) {
        instructions.innerHTML += `<li class="d-flex gap-2 align-items-center"><div class="p-1 small text-white fw-700 rounded-4 d-flex justify-content-center align-items-center">${i + 1}</div>${recipeOneInstructions[i]}</li>`;
    }

    // Nutrition
    var recipeOneNutritionFacts = ['calorie', 'protien', 'carb', 'fat', 'fiber', 'sodium'];
    var recipeOneNutritionValues = ['310 kcal', '8g', '14g', '24g', '4g', '520mg'];
    for (var i = 0; i < recipeOneNutritionFacts.length; i++) {
        document.getElementById(recipeOneNutritionFacts[i]).innerHTML = recipeOneNutritionValues[i];
    }

    // Tips
    var recipeOneTips = [
        'Use high-quality olive oil.',
        'Add capers for extra tang.',
        'Do not over-mix to keep feta intact.',
        'Chill before serving for best taste.'
    ];
    for (let i = 0; i < recipeOneTips.length; i++) {
        tips.innerHTML += `<li class="d-flex gap-2 align-items-center p-3 rounded-3"><div class="d-flex gap-2 align-items-center"><div class="check-color"><i class="fa-solid fa-circle-check"></i></div><span>${recipeOneTips[i]}</span></div></li>`;
    }
}
// Main Function
function main() {
    recipeReset();
    var recipeFunctionGenerator = [
        Recipe_Greek_Moussaka,
        Recipe_Italian_Lasagna,
        Recipe_Indian_Butter_Chicken,
        Recipe_Mexican_Burrito_Bowl,
        Recipe_French_Ratatouille,
        Recipe_Japanese_Ramen,
        Recipe_American_Cheeseburger,
        Recipe_Egyptian_Koshari,
        Recipe_Greek_Salad
    ]
    var recipeRandomNum = Math.floor(Math.random() * recipeFunctionGenerator.length);
    recipeFunctionGenerator[recipeRandomNum]();
}

main();