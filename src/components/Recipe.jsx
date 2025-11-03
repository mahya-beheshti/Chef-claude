import Markdown from "react-markdown";
import remarkGfm from "remark-gfm"; 
export default function Recipe(props) {
    const markdown = props.recipeMarkdown;

    return (
        <section className="suggested-recipe-container">
            <Markdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h2: ({ node, ...props }) => (
                        <h2 className="recipe-title" {...props} />
                    ),
                    h3: ({ node, ...props }) => (
                        <h3 className="recipe-subtitle" {...props} />
                    ),
                    ul: ({ node, ...props }) => (
                        <ul className="ingredients-list" {...props} />
                    ),
                    ol: ({ node, ...props }) => (
                        <ol className="instructions-list" {...props} />
                    ),
                    li: ({ node, ...props }) => (
                        <li className="recipe-step" {...props} />
                    ),
                    strong: ({ node, children, ...props }) => {
                        const text = children;
                        return (
                            <strong
                                className={
                                    text === "Prep Time:" ||
                                    text === "Cook Time:"
                                        ? "time-label"
                                        : "highlight-text"
                                }
                                {...props}
                            >
                                {children}
                            </strong>
                        );
                    },
                    p: ({ node, ...props }) => (
                        <p className="recipe-text" {...props} />
                    ),
                }}
            >
                {markdown}
            </Markdown>
        </section>
    );
}
