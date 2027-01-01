# BhookhaBuddy 2.0

A Chrome extension with an AI agent. It finds the food category that appears most on a webpage, asks you to pick a food from it, and shows a brief recipe.

## What an LLM cannot do alone
- **Exact counting:** LLMs often guess when they count. Here, code counts every food on the page.
- **Reading your page and asking you:** the agent needs tools to see the page and wait for your choice.
- **A real recipe:** it is looked up in the Wikibooks Cookbook. If there is no recipe there, the answer says it is from the AI's own knowledge.

## The agent loop
The LLM decides, a tool runs, the result goes back, and the LLM decides again. Every call carries the full history. A normal run takes 5 iterations.

| Iteration | Tool | What it does |
| --- | --- | --- |
| 1 | `read_page` | Reads the text of the page |
| 2 | `count_food_categories` | Counts each food and finds the top category |
| 3 | `ask_user_to_pick` | Shows the foods and waits for a click |
| 4 | `find_recipe` | Looks up the recipe |
| 5 | none | The LLM writes the final answer |

The settings, tools, schemas, validation and agent loop are all in `agent.js`.

## Install
1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose the `BhookhaBuddy2.0` folder.
3. Click the BhookhaBuddy icon, paste your Gemini API key and click **Save**.
4. Open a page about food, click the icon, then **Start the agent on this page**.

The agent opens in its own window and works on the page you were on when you clicked the icon. To use another page, open it and click the icon again.

## Sample output (shortened)
```
User: Which food category appears the most on this page? Let me pick a food from it, then show me a brief recipe.

--- Iteration 1 ---
LLM Response: {"tool_name": "read_page", "tool_arguments": {}}
Tool Result: {"page_text":"A weekend of eating in Bengaluru. We began with masala dosa and filter coffee..."}

--- Iteration 2 ---
LLM Response: {"tool_name": "count_food_categories", "tool_arguments": {"foods": [{"name": "masala dosa", "category": "South Indian"}, ...]}}
Tool Result: {"categories":[{"category":"South Indian","total":9,...},{"category":"North Indian","total":2,...},...],"top_category":"South Indian","not_on_page":[]}

--- Iteration 3 ---
LLM Response: {"tool_name": "ask_user_to_pick", "tool_arguments": {"category": "South Indian"}}
Tool Result: {"picked_food":"masala dosa"}

--- Iteration 4 ---
LLM Response: {"tool_name": "find_recipe", "tool_arguments": {"food": "masala dosa"}}
Tool Result: {"title":"Masala Dosa","recipe":"...","source":"https://en.wikibooks.org/wiki/Cookbook%3AMasala_Dosa"}

--- Iteration 5 ---
Agent Answer: Masala Dosa
Ingredients: ...
```

## Privacy
Page text (the first 15,000 characters) is sent to Google only when you click Start. The API key is saved in your browser and is not part of this code.

Recipes come from the [Wikibooks Cookbook](https://en.wikibooks.org/wiki/Cookbook:Table_of_Contents) (CC BY-SA).
