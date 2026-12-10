# Professional Player Settings Dataset

**Canonical source:** Notion page “Configuración de profesionales” and its 52 individual profile pages.  
**Platform coverage in this website edition:** PC settings recorded in the source profiles.

## Directory structure

The directory contains:
- **50 historical Top 50 profiles**, ordered using the historical Esports Earnings ranking recorded in Notion (data through 18 May 2025).
- **2 featured profiles** outside that historical Top 50: Spoit and Jynxzi.

The historical ranking is a documented career-earnings reference. It is not a current mechanical-skill ranking or an official Ubisoft ranking.

## Fields

The website displays the values present in each Notion profile:
- Player handle and historical directory position.
- DPI and polling rate.
- Horizontal and vertical sensitivity.
- Sensitivity multiplier.
- ADS magnification values.
- FOV.
- Resolution and aspect ratio.
- Source profile link and profile date.

Where a profile does not publish a value, the website displays a neutral dash or “Not published”. No value is inferred from another player, another platform or a different control method.

## Normalized hip-fire comparison

For relative PC hip-fire comparison, the website uses:

`normalized eDPI = DPI × horizontal sensitivity × multiplier ÷ 0.02`

This normalizes values against a 0.02 baseline multiplier. It is a comparison aid, not a measure of player quality. It does not convert PC settings to controller settings or calculate ADS equivalence.

Raw settings remain visible beside the normalized value.

## Notion profile directory

The complete website directory is sourced from the following Notion parent page and its child profiles:

https://app.notion.com/p/41a5e543432881d28b77d0bb9198d7ed

The individual profiles retain their recorded values and ranking labels. The website links each player card to its matching Notion profile.

## Presentation rules

- Keep the player's published PC settings together as one configuration.
- Do not turn PC DPI or mouse sensitivity into controller values.
- Do not infer missing ADS magnifications.
- Keep the historical Top 50 position distinct from current team status or current competitive form.
- Preserve the original source date and source link.
- Use the comparison tool to inspect raw values side by side; do not present one setup as universally optimal.

## Normalized eDPI implementation

The app calculates:

`DPI × horizontal sensitivity × multiplier ÷ 0.02`

If the multiplier or horizontal sensitivity is not present, the normalized value is not calculated.
