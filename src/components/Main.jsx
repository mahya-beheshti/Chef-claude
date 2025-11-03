import { useState } from "react";
import Ingredients from "./Ingredients";
import { getRecipeFromMistral } from "../ai.js";
import Recipe from "./Recipe.jsx";

export default function Main() {
    const [recipe, setRecipe] = useState(null);
    const [recipeLoad, setRecipeLoad] = useState(true);
    const [ingredients, setIngredients] = useState([
        "Tomatoes",
        "Onions",
        "Chicken breasts",
        "Most of the main spices",
    ]);

    function addIngredient(formData) {
        console.log("Form submitted!");
        const ingredient = formData.get("ingeredient");
        setIngredients((prev) => [...prev, ingredient]);
    }

    async function getRecipe() {
        setRecipeLoad(true)
        const recipeMarkdown = await getRecipeFromMistral(ingredients);
        setRecipeLoad(false)
        console.log(recipeMarkdown);
        setRecipe(recipeMarkdown);
        console.log(recipeMarkdown);
    }

    return (
        <main>
            <form className="add-ingredient-form" action={addIngredient}>
                <input
                    type="text"
                    aria-label="Add ingeredient"
                    placeholder="e.g. oregano"
                    className="add-ingredient-input"
                    name="ingeredient"
                />
                <button className="add-ingredient-button">
                    + Add ingredient
                </button>
            </form>
            <Ingredients ingredients={ingredients} getRecipe={getRecipe} />
            {/* {recipeLoad&& <Loader/>} */}
            {recipe && <Recipe recipeMarkdown={recipe} />}
        </main>
    );
}