# Funsmile keyword research: raw notes

Date: 2026-12-07. Companion to `keyword-map-uk.md` and `keyword-map-us.md`. This file holds the raw question data that feeds the 20-topic blog plan for each market.

## Which sources worked and which were blocked

- Google autosuggest (suggestqueries.google.com): worked for both markets. Seeds, question prefixes and a to z expansion on four seeds per market.
- Bing autosuggest: the endpoint in the brief (api.bing.com/osjson.aspx) returned HTTP 204 with an empty body for every query. The same suggestion feed on www.bing.com/osjson.aspx (market=en-GB / market=en-US) worked and was used instead.
- People Also Ask: worked through Google results pages in Chrome (google.co.uk with gl=uk, google.com with gl=us). No CAPTCHA and no consent wall appeared. Bing results pages were not needed as a fallback.
- Ahrefs free keyword generator: worked for both countries. No CAPTCHA or Cloudflare block. It only gives banded volumes (<100, >100, >1000, >10,000) and an Easy / Medium difficulty label for the first ten rows, with 20 keywords per seed. Where a difficulty label was shown it was Easy, except "is fluoride free toothpaste good" (UK, Medium); many rows showed no label.
- Not used: any paid API or connector, any sign-in, Amazon in any form.

Caveats:

- The research ran from a UK connection. Bing returned near-identical lists for en-GB and en-US, and Google US suggestions sometimes included UK retailers or British spellings. Those rows were removed from the US map, but US Bing data should be treated as weak evidence.
- Google showed no People Also Ask box for the plain head terms "flavoured toothpaste", "flavoured toothpaste for adults", "kids flavoured toothpaste" (UK) or "flavored toothpaste", "flavored toothpaste for adults", "kids fluoride free toothpaste" (US). Those results pages are dominated by shopping units, which says the head terms are product-led, not article-led.
- No brand demand exists yet: "funsmile" autosuggest returns unrelated businesses (a dental clinic, "funsmiles inc", a device model number).

## UK: raw People Also Ask questions (google.co.uk, gl=uk)

Query: fluoride free toothpaste
- Is toothpaste without fluoride better for you?
- Why avoid fluoride in toothpaste?
- Which fluoride-free toothpaste is safe?
- What happens when you stop using fluoride toothpaste?

Query: hydroxyapatite toothpaste
- Do dentists recommend hydroxyapatite toothpaste?
- What are the downsides of hydroxyapatite toothpaste?
- How long does it take for hydroxyapatite toothpaste to remineralize your teeth? (claims territory, do not target)
- What does hydroxyapatite toothpaste do for your teeth?

Query: toothpaste without mint
- Is there a toothpaste with no mint?
- What toothpastes are mint free?
- What is the best toothpaste that doesn't contain mint?
- What toothpaste can I use if I'm allergic to mint?

Query: is flavoured toothpaste bad for you
- Which toothpaste to stay away from?
- What is the healthiest toothpaste for you?
- Can adults use flavored toothpaste?
- Does flavoured water damage teeth?

Query: 1450ppm fluoride toothpaste
- Is 1450 ppm fluoride good?
- Which toothpastes contain 1450 ppm of fluoride?
- Is 1500 ppm fluoride safe?
- What ppm of fluoride should be in toothpaste?

Query: is nano hydroxyapatite toothpaste safe
- What are the negatives of hydroxyapatite toothpaste?
- Do dentists recommend nano-hydroxyapatite?
- Is nano-hydroxyapatite banned in Europe?
- Do the Japanese use hydroxyapatite toothpaste?

Query: can adults use kids toothpaste
- Is it okay to use kids toothpaste?
- Is baby toothpaste safe for adults?
- What's the difference between kids toothpaste and adults toothpaste?
- Can I put toothpaste on a pimple I just popped?

Queries with no PAA box: flavoured toothpaste, flavoured toothpaste for adults, kids flavoured toothpaste.

UK "People also search for" (Google): flavoured toothpaste for adults, flavoured toothpaste kids, flavoured toothpaste UK, flavoured toothpaste for adults UK, fruit flavoured toothpaste for adults, fluoride free toothpaste UK, fluoride free toothpaste kids, hydroxyapatite toothpaste UK, hydroxyapatite toothpaste benefits, hydroxyapatite toothpaste vs fluoride, best hydroxyapatite toothpaste UK, toothpaste without mint UK, toothpaste without mint for adults, toothpaste without mint or menthol, non mint toothpaste with fluoride for adults, unflavored toothpaste, can adults use kids toothpaste, non mint toothpaste.

## UK: most useful informational autosuggest questions

G = Google autosuggest, B = Bing autosuggest.

Flavour and mint
- why is toothpaste mint (G, B)
- why is all adult toothpaste mint (G)
- why is mint the default toothpaste flavor (G)
- why is mint used in toothpaste (G, B)
- why is mint toothpaste so spicy (B) / why is mint toothpaste spicy (G)
- why does mint toothpaste burn my mouth (B)
- why does toothpaste burn my mouth (G) / why does toothpaste burn my tongue (G, B)
- why does toothpaste make me gag (G, B)
- is flavoured toothpaste bad for you (G)
- is flavoured toothpaste bad for kids (G)
- is flavoured toothpaste good (G)
- does flavoured toothpaste work (G)
- is there toothpaste without mint (G, B) / can you get toothpaste without mint (G)
- which toothpaste does not have mint (G)
- toothpaste flavours other than mint (G)
- flavoured toothpaste for autism (G), a sensory angle that also shows up in Reddit threads ranking for the non mint terms

Adults and kids
- can adults use kids toothpaste (G, B)
- should adults use kids toothpaste (G)
- can adults use kids toothpaste everyday (G)
- what age can kids use adult toothpaste (B) / when can kids use adult toothpaste (B)
- kids toothpaste vs adult toothpaste (B)

Fluoride free
- is fluoride free toothpaste good (G, B)
- is fluoride free toothpaste safe (G)
- is fluoride free toothpaste better (G, B)
- is fluoride free toothpaste good for kids (G)
- why use fluoride free toothpaste (G, B)
- why do people use fluoride free toothpaste (B)
- should i use fluoride free toothpaste (G)
- does fluoride free toothpaste work (G, B)
- does fluoride free toothpaste expire (G)
- fluoride free toothpaste vs fluoride toothpaste (G)
- fluoride free toothpaste safe to swallow (G)
- claims territory, do not target: does fluoride free toothpaste prevent cavities, does fluoride free toothpaste cause cavities, does fluoride free toothpaste whiten teeth (all G)

Hydroxyapatite
- what is hydroxyapatite toothpaste (G, B)
- what is nano hydroxyapatite (G) / what is nano hydroxyapatite made of (G, B)
- what is nano hydroxyapatite vs hydroxyapatite (G)
- hydroxyapatite toothpaste nano vs micro (B)
- is hydroxyapatite toothpaste safe (G, B)
- is hydroxyapatite toothpaste safe for kids (G, B)
- is hydroxyapatite toothpaste safe for pregnancy (G)
- is hydroxyapatite toothpaste a scam (G, B)
- does hydroxyapatite toothpaste work (G, B)
- does hydroxyapatite toothpaste have fluoride (G, B)
- hydroxyapatite toothpaste vs fluoride (G, B)
- hydroxyapatite toothpaste side effects (G, B)
- claims territory, do not target: does hydroxyapatite toothpaste whiten teeth, does hydroxyapatite toothpaste rebuild enamel, does hydroxyapatite toothpaste reverse cavities (all G)

1450ppm fluoride (UK only)
- what is 1450 ppm fluoride (G)
- is 1450 ppm fluoride good (G)
- is 1450 ppm fluoride too much (G) / is 1450 ppm fluoride high (G)
- is 1450 ppm fluoride safe (G)
- 1450 ppm fluoride toothpaste meaning (G)
- 1450 ppm fluoride toothpaste percentage (G)
- 1450ppm fluoride toothpaste kids (G)

Other
- sls free toothpaste meaning (B)
- why does toothpaste foam (B)
- why does toothpaste expire (G, B)

## US: raw People Also Ask questions (google.com, gl=us)

Query: fluoride free toothpaste
- Is toothpaste without fluoride better for you?
- Why do people avoid fluoride toothpaste?
- Which fluoride-free toothpaste is safe?
- Is it okay to put toothpaste on a decayed tooth?

Query: hydroxyapatite toothpaste
- Do dentists recommend hydroxyapatite toothpaste?
- What are the downsides of hydroxyapatite toothpaste?
- How long does it take for hydroxyapatite toothpaste to remineralize your teeth? (claims territory, do not target)
- Can I use hydroxyapatite toothpaste every day?
- "Things to know" box: What are the benefits of hydroxyapatite toothpaste? / How does hydroxyapatite toothpaste work? / What are the ingredients in hydroxyapatite toothpaste?

Query: toothpaste without mint
- Which toothpastes are mint free?
- What toothpaste should I use if I don't like mint?
- What toothpaste to use if allergic to mint?
- Which Colgate toothpaste does not contain mint?

Query: is nano hydroxyapatite toothpaste safe
- What are the downsides of hydroxyapatite toothpaste?
- Do dentists recommend nano-hydroxyapatite?
- Why does Japan use nano-hydroxyapatite?
- Does nano-hydroxyapatite get into your bloodstream?

Query: is flavored toothpaste bad for your teeth
- What destroys teeth the most?
- Which is the healthiest toothpaste to use?
- Is it true you shouldn't rinse after brushing your teeth?
- Can adults use flavored toothpaste?

Query: hydroxyapatite vs fluoride toothpaste
- What are the downsides of using hydroxyapatite toothpaste?
- Why do dentists not recommend hydroxyapatite?
- Is it okay to put toothpaste on a decayed tooth?
- Do Japanese dentists use hydroxyapatite?

Queries with no PAA box: flavored toothpaste, flavored toothpaste for adults, kids fluoride free toothpaste.

US "People also search for" (Google): flavored toothpaste for adults, flavored toothpaste for kids, fruit flavored toothpaste for adults, non mint flavored toothpaste for adults, fluoride free toothpaste kids, fluoride-free toothpaste for adults, fluoride-free toothpaste vs fluoride toothpaste, hydroxyapatite toothpaste benefits, hydroxyapatite toothpaste brands, hydroxyapatite toothpaste danger, hydroxyapatite toothpaste side effects, toothpaste without mint for adults, toothpaste without mint or menthol, unflavored toothpaste, sensitive toothpaste without mint, toothpaste without mint and SLS.

## US: most useful informational autosuggest questions

G = Google autosuggest, B = Bing autosuggest.

Flavor and mint
- why is toothpaste mint (G, B)
- why is toothpaste flavored (G)
- why is mint the default toothpaste flavor (G)
- why is all adult toothpaste mint (G)
- why is mint toothpaste so spicy (B)
- why does toothpaste burn my mouth (G, B)
- why does toothpaste make me gag (G, B)
- is flavored toothpaste bad (G) / is flavored toothpaste bad for your teeth (G)
- is flavored toothpaste good for your teeth (G)
- does flavored toothpaste have sugar (G)
- does flavored toothpaste work (G)
- is there toothpaste without mint (B)
- toothpaste flavors other than mint for adults (G)
- worst toothpaste flavor (G), a light listicle angle

Adults and kids
- can adults use kids toothpaste (G, B)
- should adults use kids toothpaste (G)
- when can kids use adult toothpaste (B) / what age can kids use adult toothpaste (B)
- can kids use hydroxyapatite toothpaste (G) / can kids use nano hydroxyapatite toothpaste (G)
- can babies use hydroxyapatite toothpaste (G)
- kids fluoride free toothpaste safe to swallow (G)

Fluoride free
- is fluoride free toothpaste good (G, B)
- is fluoride free toothpaste bad (G, B)
- is fluoride free toothpaste better (G, B)
- is fluoride free toothpaste good for kids (G)
- why use fluoride free toothpaste (G, B)
- why do people use fluoride free toothpaste (B)
- should i use fluoride free toothpaste (G)
- does fluoride free toothpaste work (G, B)
- fluoride vs fluoride free toothpaste (B)
- fluoride free toothpaste pregnancy (G)
- claims territory, do not target: does fluoride free toothpaste prevent cavities, does fluoride free toothpaste cause cavities, does fluoride free toothpaste whiten teeth (all G)

Hydroxyapatite
- what is hydroxyapatite toothpaste (G, B)
- what is nano hydroxyapatite (G) / what is nano hydroxyapatite made of (G, B)
- what is nano hydroxyapatite vs hydroxyapatite (G)
- is nano hydroxyapatite natural or synthetic (B)
- is hydroxyapatite toothpaste safe (G, B) / is nano hydroxyapatite toothpaste safe (B)
- is hydroxyapatite toothpaste safe for kids (G, B)
- is hydroxyapatite toothpaste safe during pregnancy (G)
- is hydroxyapatite toothpaste a scam (G, B) / is hydroxyapatite toothpaste legit (B)
- does hydroxyapatite toothpaste work (G, B) / does nano hydroxyapatite toothpaste work (B)
- how to use hydroxyapatite toothpaste (G, B)
- nano hydroxyapatite toothpaste side effects (G, B)
- nano hydroxyapatite toothpaste ada approved (G, B)
- nano hydroxyapatite toothpaste concentration (G) / effective percentage (G), relevant because the product is 3%
- nano hydroxyapatite toothpaste how long to work (G)
- claims territory, do not target: does hydroxyapatite toothpaste whiten teeth, does hydroxyapatite toothpaste rebuild enamel, does hydroxyapatite toothpaste reverse cavities, nano hydroxyapatite toothpaste enamel repair (all G)

## US keywords seen but held back from the map

These are relevant to a fluoride free product but mention fluoride without the exact phrase "fluoride free", so they were left out under the strict reading of the US rule. Decide case by case:

- flavored toothpaste without fluoride (G, B)
- toothpaste without mint and fluoride (G)
- hydroxyapatite toothpaste vs fluoride (G, B) and nano hydroxyapatite toothpaste vs fluoride (G)
- does hydroxyapatite toothpaste have fluoride (G, B)
- non fluoride toothpaste (seen in Ahrefs free for the UK at >1000)

## Ahrefs free: head term volume bands

| keyword | UK band | US band |
|---|---|---|
| hydroxyapatite toothpaste | >10,000 | >10,000 |
| nano hydroxyapatite toothpaste | >1000 | >10,000 |
| fluoride free toothpaste | >1000 | >10,000 |
| sls free toothpaste | >1000 | >10,000 |
| vegan toothpaste | >100 | >1000 |
| flavoured / flavored toothpaste | >100 | >100 |
| flavoured / flavored toothpaste for adults | >100 | >100 |
| non mint toothpaste | >100 | >100 |
| toothpaste without mint | <100 | >100 |
| strawberry toothpaste | >100 | >100 |
| watermelon toothpaste | >100 | >100 |
| blue raspberry toothpaste | <100 | <100 |
| kids flavoured toothpaste | <100 | not checked |
| kids fluoride free toothpaste | <100 | >100 |
| 1450ppm fluoride toothpaste | <100 | not applicable |
| can adults use kids toothpaste | >100 | >100 |
