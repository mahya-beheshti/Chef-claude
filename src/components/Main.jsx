import { useState } from "react";
import Ingredients from "./Ingredients";

export default function Main() {
    const [ingredients, setIngredients] = useState([]);



    function addIngredient(formData) {
        console.log("Form submitted!");
        const ingredient = formData.get("ingeredient");
        setIngredients((prev) => [...prev, ingredient]);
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
            <Ingredients ingredients={ingredients} />
        </main>
    );
}
