# FindHaul Research Resources

A versioned collection of practical checklists for reviewing shopping-agent links, spreadsheet references, and QC-photo evidence. It is maintained alongside [FindHaul](https://findhaul.com/), an independent research and discovery resource. FindHaul does not sell products, process payments, or guarantee sellers, listings, prices, or shipping outcomes.

## Agent worksheets

[Search 48 worksheets](https://jk130363.github.io/findhaul-resource-repository/spreadsheets/) by item or seller ID, see repeated references and download individual CSVs. The 43 seller sheets cover 77 distinct items in 129 rows. Four blank checklists and a dated shipping example complete the collection.

## Quote Check

[Open the calculator](https://jk130363.github.io/findhaul-resource-repository/quote-check/) or open `docs/quote-check/index.html` after downloading the folder. Search by ID or garment and compare two quotes using whole cents. Blank, negative or incomplete charges leave the total unknown. Calculations run locally. Use Clear both quotes to remove saved amounts.

The [FindHaul catalog](https://findhaul.com/data/owned/catalog.json) supplied 200 distinct item IDs across four category samples. Each CSV contains 50 seller listings with starting prices recorded on 23 November 2026. Group names identify guides. They do not establish agent acceptance, stock or price differences between providers. The original identifiers and source record links are included to help with rechecking.

Run `node tests/quote-check.cjs` to check the arithmetic, search and sample integrity.

## Spreadsheet and link verification

- Record the original publisher, source URL, and review date.
- Inspect the destination domain before signing in or paying.
- Match the item identifier, option, size, and color on the seller page.
- Treat redirects, changed domains, and missing source rows as review flags.
- Verify current price, stock, agent fees, shipping terms, and restrictions separately.
- Do not infer authenticity, seller quality, or safety from inclusion in a spreadsheet.

## QC evidence review

- Confirm that photos belong to the exact item or order under review, not a promotional example.
- Record the image source and observation date.
- Match the visible variant, size label, measurements, and requested details.
- Note missing angles, unreadable labels, and unresolved inconsistencies.
- Treat the presence of QC photos as evidence to inspect, not proof of quality or authenticity.

## Agent comparison notes

- Compare like-for-like services and use dated first-party sources where possible.
- Separate product price, service fee, payment fee, domestic shipping, international shipping, storage, and optional services.
- Mark unavailable information as unknown; do not convert missing data into a zero or a ranking.

For the full consumer checklist, visit the [FindHaul spreadsheet link-safety guide](https://findhaul.com/spreadsheet-link-safety).

## Corrections

Open an issue with the affected URL, what changed, and the date observed. Do not post order numbers, addresses, account details, or other personal information.
