# AI Coding Agent Instructions — Aesthedent Clinic Website Update

You are updating an existing clinic website codebase with real data for **Aesthedent Clinic** (`AESTHEDÉNT`). Use `clinic_data.json` (structured data) and `clinic_profile.md` (copy) in this folder as your single source of truth.

## 1. Strict Rules & Constraints
1. **NO PRICES / NO MONEY / NO CHARGES:**
   - Do **NOT** display any consultation fees, treatment prices, currency symbols (`₹`, `$`), or cost ranges anywhere on the website.
   - Search the entire codebase for any existing placeholder prices, fee tables, pricing cards, or "starting at" badges and **remove them completely**.
2. **NO FABRICATED DATA:**
   - Do not invent email addresses, social media links, testimonials, or doctor bios/photos that are `null` or missing in `clinic_data.json`.
   - **ONLY OWNER IMAGE:** Dr. Manisha Mohanty is the owner; **only her image (`images/dr-manisha-mohanty.png`)** should be displayed on the website. Other doctors (like Dr. Shaswatee Panda) must be shown with text only (name, qualifications, experience)—no image slot or placeholder portrait. Also do **not** include "Hi-Tech Dental" for Dr. Shaswatee Panda (it was crossed out in the clinic's handwritten notes).
   - Do **not** use the conflicting poster footer (`Regd. No. 1561(A)`, UPHC Burla/Maneswar, The Dentist's Chamber) unless the owner explicitly confirms it later.

## 2. What to Update in the Codebase
1. **Branding & Header / Footer:**
   - Update clinic name to **Aesthedent Clinic** (`AESTHEDÉNT`).
   - Update tagline to `"The expertise you desire N the experience you deserve..."`.
   - Highlight the 4 core pillars: **Dental | Skin | Hair | PMU**.
   - Update phone/CTA links (`tel:+919692485602`, WhatsApp if applicable) to `9692485602`.
2. **Hero, About, Vision & Aim Sections:**
   - Replace placeholder about/mission/vision text with the content in `vision_and_mission` from `clinic_data.json`.
3. **Doctors / Team Section:**
   - Add **Dr. Manisha Mohanty** (Founder, Dental Surgeon & Aesthetician) using `images/dr-manisha-mohanty.png` (clean transparent cutout portrait—style with an appropriate background/card container). Include her 10+ years experience, Regd. No. `1307(A)`, and all qualifications (BDS, MPH Gold Medalist, FMC, FAD from ILAMED Germany, PMU Certified).
   - Add **Dr. Shaswatee Panda** (Endodontist, Master's in Conservative Dentistry & Endodontics, 5+ years experience) as **text-only** (name and info only—**do NOT include any photo, avatar, or placeholder image**, as only the owner Dr. Manisha Mohanty's photo should appear on the website).
4. **Services / Specializations Section:**
   - Populate the **Dental** services list with all 18 specializations from `specializations.dental` in `clinic_data.json`.
   - Include **Skin**, **Hair**, and **PMU** as clinic service categories (without inventing fake sub-treatments or prices).
5. **Opening Hours & Location Section:**
   - Update timings to: **Mon–Sun: 9:30 AM – 1:30 PM & 4:30 PM – 8:30 PM (Thursday Closed)**.
   - Update address to the Bhubaneswar Old Town address in `clinic_data.json`.

## 3. Folder Contents
- `AGENT_INSTRUCTIONS.md` — This file.
- `clinic_data.json` — Machine-readable structured clinic data.
- `clinic_profile.md` — Formatted website copy.
- `images/dr-manisha-mohanty.png` — Production-ready cutout portrait of Dr. Manisha Mohanty.
- `images/reference/` — Original clinic reference images (poster, WhatsApp bio, prescription pad, specializations door) for visual verification only; do not embed these raw screenshots on the live site.
