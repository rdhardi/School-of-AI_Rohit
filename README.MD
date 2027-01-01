# School of AI - Rohit

My weekly assignments. Each week has its own folder.

| Week | Project | What it does |
| --- | --- | --- |
| 2 | [Food Finder](Session2/FoodFinder) | Finds food on a webpage, highlights it in blue, and shows its cuisine on right-click |
| 3 | [BhookhaBuddy 2.0](Session3/BhookhaBuddy2.0) | An AI agent that finds the top food category on a page, lets you pick a food, and shows its recipe |

## Food Finder (Chrome extension)

Finds food on a webpage, highlights it in blue, and shows its cuisine when you right-click it.

### How it works
1. The extension sends the page text to Gemini (`gemini-3.5-flash-lite`).
2. Gemini replies with each food's `foodName`, `foodType` and `cuisine`.
3. The extension checks that the reply follows the schema, and shows PASS or FAIL.
4. If it passes, the foods are highlighted on the page.

### How to install
1. Download this repository (**Code > Download ZIP**) and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `FoodFinder` folder.
4. Click the Food Finder icon, paste your own Gemini API key, and click **Save key**.
5. Open a page about food and click **Find food on this page**.

