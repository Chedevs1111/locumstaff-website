# LocumStaff: site and growth plan

**Focus for now: GPs only.** The site, presentations, demo and CRM screens offer no other profession.

## Site structure

| Page | Job | Main action |
|---|---|---|
| `/` | Explain the service to both sides | Find a locum, or find shifts |
| `/practices/` | Show practices the process and the checks | Register your practice |
| `/locums/` | Show GPs what to have ready | Register, or get the app |
| `/groups/` | Multi-site enquiries | Request a quote |
| `/whatsapp/` | Explain the WhatsApp CRM | Take the tour |
| `/guides/` | Answer questions people search for | Read, then register |
| `/contact/` | General enquiries | Call or write |
| `/crm/` | Working CRM demo, hidden from search | Try the flow |
| `/present/` | Animated slides: how the WhatsApp CRM works | Present to a team |
| `/present/app/` | Animated slides: how the app works | Register |

Register, login, privacy, terms and cookies still link to the live site.

**Next pages:** one per city where there are real GP shifts to show, for example "GP locums in Pretoria". Pages without real shifts would be thin copies of each other and can hurt search results.

## Problems on the current live site

- `/register` has the page title "Registrations paused".
- User numbers disagree: "1k+", "hundreds" and "thousands" appear in different places.
- The blog is empty but is listed in the sitemap.
- The Testimonials link in the footer goes nowhere.
- `/robots.txt` is missing, several pages share one title, and links have no share image.

The new site has no user numbers or testimonials. Add them when you can prove them.

## Growth plan

### 1. Before launch
- Confirm registration is open. Nothing below works if it is not.
- Connect the enquiry forms (`NEXT_PUBLIC_FORM_ENDPOINT`).
- Choose the numbers to track: shifts posted, share filled, hours to fill, and repeat bookings.

### 2. Fill one area well
- Start with GPs in one area, such as Pretoria. Practices come back when shifts get filled, and that needs enough locums nearby.
- Call past practices. Offer to post their next shift for them.
- After each filled shift, ask both sides for a review and an introduction.

### 3. Repeat what worked
- Open the next area only when the first fills shifts reliably.
- Publish guides from questions coordinators get on WhatsApp.
- Approach provider groups with the fill rate and time-to-fill you have measured.

## WhatsApp CRM

### Which project to build on

| | wacrm | OpenWA |
|---|---|---|
| WhatsApp connection | Meta's official Cloud API | Unofficial clients |
| Risk | Meta's normal rules and fees | The number can be banned |
| Use here | **Base for the live CRM** | Tests on a spare number only |

OpenWA's own README advises using the official API where compliance matters, including healthcare. Both projects use the MIT licence.

### What the demo adds to wacrm
- Shifts that move from open to offered, held and filled.
- Offers that go only to locums with the right province, opt-in and current credentials.
- The first YES holds the shift; everyone else is told it is taken.
- Registration and indemnity expiry beside each chat.
- A block on 13-digit ID numbers, and a warning on patient wording.

The demo runs in the browser with made-up people. It does not connect to WhatsApp and forgets everything on refresh.

### Going live
The live CRM is built in `locumstaff-crm/`. Follow its guide, `locumstaff-crm/docs/locum-shifts.md`, to connect Supabase and Meta and run a pilot.

### Connecting it to Claude
`.mcp.json` lists both projects. Neither connects until its server is running and a key exists.

- wacrm: set `WACRM_BASE_URL` and `WACRM_API_KEY`.
- OpenWA: start it with `MCP_ENABLED=true`, then set `OPENWA_API_KEY`.

Both are read-only by default. Keep them that way until you trust the setup. Chats read through these tools are sent to Claude, so cover that in your privacy notice.

## Skills worth using

| Skill | Use | Status |
|---|---|---|
| `healthcare-phi-compliance` | Review how health and personal data is handled | Installed |
| `healthcare-reviewer` (agent) | Review healthcare code | Installed |
| `accessibility` | Check the site for disabled users | Installed |
| `seo-audit`, `schema` | Search checks and structured data | Installed |
| `whatsapp-automation` | Message flows and templates | Installed |
| `privacy-legal` | Privacy assessments and supplier agreements | Installed |
| Anthropic `healthcare` plugin | Clinical and insurance tasks | Available; built around US systems |
| Nimble `healthcare-providers-verify` | Provider checks | Installed; US registers only |

No skill found covers HPCSA or POPIA. The most useful addition would be a custom one that holds your own HPCSA checking steps, what to do when a credential lapses, and what may be sent on WhatsApp.

## Media

Photos: [Unsplash licence](https://unsplash.com/license). Video: Mixkit clips 4766 and 4795, [Mixkit free licence](https://mixkit.co/license/), 720p. Both clips play on the home page as a captioned film; the second is also on the practices page. The map is a Google Maps embed and needs no API key, but Google can set cookies, so mention it in the cookie notice. The phone image is from the current LocumStaff site.

Stock photos show models, not your locums. Replace them with your own people, with written consent.
