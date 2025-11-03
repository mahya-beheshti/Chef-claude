import { InferenceClient } from "@huggingface/inference";
const apiKey = import.meta.env.VITE_HF_ACCESS_TOKEN;

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients 
that a user has and suggests a recipe they could make with 
some or all of those ingredients. You don't need to use every
ingredient they mention in your recipe. The recipe can include 
additional ingredients they didn't mention, but try not to include 
too many extra ingredients. Your response must be written in **clear, readable Markdown**
format and include A recipe **title** as a level-3 heading (##) ,  A list of **ingredients** , Step-by-step **instructions** and Keep it friendly and concise and add some emojies.
just give the recipe!
**Response Format (Markdown):**
## [Recipe Name]
**Prep Time:** [X minutes/hours]  
**Cook Time:** [X minutes/hours]  

### Ingredients:
- [ ] [Ingredient with quantity]  
...  

### Instructions:
1. [Step 1]  
2. [Step 2]  
...  

**Chef's Tip:** [Optional tip]`;

const hf = new InferenceClient(apiKey);

export async function getRecipeFromMistral(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ");
    try {
        const response = await hf.chatCompletion({
            model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                {
                    role: "user",
                    content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
                },
            ],
            max_tokens: 1024,
        });
        return response.choices[0].message.content;
    } catch (err) {
        console.error(err.message);
        return "Sorry, I couldn't fetch a recipe right now. Try again later!";
    }
}
