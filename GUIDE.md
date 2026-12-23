# Open Electrical Survey 0.1

Open index.html in a modern browser. No installation required. Alternatively run python -m http.server 8000 --bind 127.0.0.1 and open http://127.0.0.1:8000.

Try sample data saves three fictional flats (9 MCBs on floor 1, 6 on floor 2). Delete them before real use. Enter a floor and flat starting with a letter or digit, one distribution board size and at least one MCB. Record whole-flat counts and use Edit for corrections.

Export CSV opens in spreadsheet software. Filter Scope to Flat, Floor or Building before summing to avoid double counting. A filtered floor export excludes building totals. Import IDs as text to preserve leading zeros.

One building per browser origin and profile. Moving the file or clearing storage may lose data. No sync, restore or concurrent editing. Keep exports and never publish real surveys. This tool counts materials only and cannot validate electrical design.

Run node test_counts.cjs with Node 20+ for logic tests. For browser testing run python -m pip install playwright, python -m playwright install chromium and then python test_survey.py.

Report issues with browser version, fictional data and expected versus actual results. Include regression tests for counting changes.
