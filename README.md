# Open Electrical Survey

[Open the survey](https://namish1948.github.io/open-electrical-survey/) · [User guide](GUIDE.md) · [Report an issue](https://github.com/namish1948/open-electrical-survey/issues)

Record electrical material counts for individual flats, compare floors and export a building-wide inventory. Version 0.1 runs in a browser without a server or sign-in.

## Try a sample building

Open the survey in a fresh browser profile and select **Try sample data**. The three fictional flats give you a quick way to check the totals.

| Floor | Flats | Distribution boards | MCBs |
| --- | --- | ---: | ---: |
| 1 | 101, 102 | 2 | 9 |
| 2 | 201 | 1 | 6 |
| **Building** | **3 flats** | **3** | **15** |

Select floor 1 in **View floor** to see its totals. Return to **Whole building** and choose **Export CSV** to download the full report. In a spreadsheet, filter the Scope column to one level (Flat, Floor or Building) before adding quantities to avoid double counting.

Sample records stay in the browser. Delete them before recording a real survey.

## Record a flat

1. Enter the floor and flat identifiers. Each pair must be unique.
2. Select the size of the flat’s distribution board and enter at least one miniature circuit breaker (MCB).
3. Count switches, sockets, regulators, TV and data outlets, AC points, light and fan points, and switch plates.
4. Select **Save flat**. Use **Edit** to correct an existing entry.

## Run locally

Download the repository ZIP from **Code → Download ZIP**, extract it and open index.html in a modern browser. No installation is required.

## Storage and limitations

- Records stay in browser local storage. The hosted site and a downloaded copy use separate storage. There is no account sync or shared database.
- Use one building at a time. Export before clearing browser data. CSV import and automatic recovery are unavailable.
- The current form assumes one distribution board per flat. It records inventory only and does not verify circuit design or electrical safety.

## Testing and contributions

Run these commands from the project directory with Node.js 20+ and Python installed.

```sh
node test_counts.cjs
python -m pip install playwright
python -m playwright install chromium
python test_survey.py
```

The Node test checks totals, CSV output and duplicate detection. The Playwright test covers a mobile viewport, persistence, filtering, export and editing.

When reporting a bug, include the browser version, steps to reproduce, and expected and actual results. Use fictional examples and remove private site information from screenshots.

## Licence

[MIT](LICENSE)
