var recipes = recipesData.recipes;

function getReceipts() {
  var randomIndex = Math.floor(Math.random() * recipes.length);
  var randomRecipe = recipes[randomIndex];

  document.getElementById('food_image').src = randomRecipe.image;

  document.getElementById('rating').textContent = randomRecipe.rating;
  document.getElementById('reviews').textContent = randomRecipe.reviews;

  document.getElementById('prepTime').textContent = randomRecipe.prepTime;
  document.getElementById('cookTime').textContent = randomRecipe.cookTime;
  document.getElementById('servings').textContent = randomRecipe.servings;

  document.getElementById('difficulty').textContent = randomRecipe.difficulty;
  document.getElementById('origin').textContent = randomRecipe.origin;
  document.getElementById('name').textContent = randomRecipe.name;
  document.getElementById('shortDescription').textContent =
    randomRecipe.shortDescription;

  document.getElementById('calories').textContent =
    randomRecipe.nutritionFacts.calories;
  document.getElementById('protein').textContent =
    randomRecipe.nutritionFacts.protein;
  document.getElementById('carbohydrates').textContent =
    randomRecipe.nutritionFacts.carbohydrates;
  document.getElementById('fat').textContent = randomRecipe.nutritionFacts.fat;
  document.getElementById('fiber').textContent =
    randomRecipe.nutritionFacts.fiber;
  document.getElementById('sodium').textContent =
    randomRecipe.nutritionFacts.sodium;

  var ingredientsList = document.getElementById('ingredients_list');
  ingredientsList.innerHTML = '';
  for (var i = 0; i < randomRecipe.ingredients.length; i++) {
    var ingredient = randomRecipe.ingredients[i];
    var parts = ingredient.split('. ');
    var number = parts[0];
    var text = parts[1];
    var li = document.createElement('li');
    li.className = 'mb-3';
    li.innerHTML = `<i class="fa-solid fa-${number} fa-sm me-2"></i> ${text}`;
    ingredientsList.appendChild(li);
  }

  var instructionsList = document.getElementById('instructions_list');
  instructionsList.innerHTML = '';
  for (var i = 0; i < randomRecipe.instructions.length; i++) {
    var instruction = randomRecipe.instructions[i];
    var parts = instruction.split('. ');
    var number = parts[0];
    var text = parts[1];
    var li = document.createElement('li');
    li.className = 'mb-3';
    li.innerHTML = `<i class="fa-solid fa-${number} fa-sm me-2"></i> ${text}`;
    instructionsList.appendChild(li);
  }

  var chefTipsList = document.getElementById('chef_tips_list');
  chefTipsList.innerHTML = '';
  for (var i = 0; i < randomRecipe.chefTips.length; i++) {
    var tip = randomRecipe.chefTips[i];
    var parts = tip.split('. ');
    var text = parts[1];
    var li = document.createElement('li');
    li.className = 'mb-3';
    li.innerHTML = `<i class="fa-solid fa-check me-2"></i> ${text}`;
    chefTipsList.appendChild(li);
  }

  var warningDiv = document.getElementById('warning');
  var warningTitle = document.getElementById('warningTitle');
  var warningMessage = document.getElementById('warningMessage');

  if (randomRecipe.warning) {
    var parts = randomRecipe.warning.split(': ');
    var title = parts[0];
    var message = parts.slice(1).join(': ');

    warningTitle.textContent = `${title}:`;
    warningMessage.textContent = message;
    warningDiv.style.display = 'flex';
    warningDiv.style.alignItems = 'center';
  } else {
    warningDiv.style.display = 'none';
  }
}
