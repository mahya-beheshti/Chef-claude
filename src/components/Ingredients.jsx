export default function Ingredients(props) {
    const liElememnts = props.ingredients.map((x) => (
        <li className="ingredient-item" key={x}>
            {x}
        </li>
    ));

    return (
        <>
            {props.ingredients.length > 0 && (
                <section className="current-ingeridient">
                    <h2 className="ingredient-on-hand">Ingredients on hand:</h2>
                    <ul className="ingredient-list">{liElememnts}</ul>
                    {props.ingredients.length > 3 ? (
                        <div className="ready-recipe">
                            <div className="ready-txt">
                                <h3 className="ready-h3">
                                    Ready for a recipe?
                                </h3>
                                <p className="ready-discription">
                                    Generate a recipe from your list of
                                    ingredients.
                                </p>
                            </div>
                            <button
                                className="ready-button"
                                onClick={props.getRecipe}
                            >
                                Get a recipe
                            </button>
                        </div>
                    ) : (
                        <p className="ready-not">
                            *You need at least 4 ingeredients!
                        </p>
                    )}
                </section>
            )}
        </>
    );
}
