# Primary-source policy

## Tier 1

- Issuer investor-relations releases and statutory filings
- HKEX, SSE, SZSE, BSE, SEC EDGAR
- Federal Reserve, HKMA, PBOC
- BLS, BEA, US Treasury, China NBS and government ministries
- SFC and CSRC regulatory releases

## Tier 2

- Licensed market-data vendors and official open-data distributors
- Use for prices and normalized datasets; identify the actual provider.

## Tier 3

- Reputable news organizations and research providers
- Use for discovery or context, then seek the underlying Tier 1 document.

## Tier 4

- Blogs, forums, social media, and unverified commentary
- Exclude by default.

Every stored item should include `publisher`, `sourceTier`, `publishedAt`, `fetchedAt`, `language`, `market`, `eventType`, and `url`.
