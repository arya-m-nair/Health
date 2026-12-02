# Gain: build spec for a personal iOS weight-gain app

This file tells GitHub Copilot (or any developer) exactly what to build. Read all of it before writing code.

**Files that come with this spec. Put all of them in the repo before you start:**

| File | Put it at | What it is |
|---|---|---|
| `COPILOT_BUILD_SPEC.md` | `docs/COPILOT_BUILD_SPEC.md` | This spec |
| `SeedData.json` | `Gain/Resources/SeedData.json` | Every meal, snack, drink, workout, default setting and trip. Load at runtime; never retype it into Swift |
| `EngineFixtures.json` | `GainTests/Fixtures/EngineFixtures.json` | Expected outputs of the planning engine for a test profile. Unit tests must reproduce them |
| `gain-app-prototype.jsx` | `docs/reference/gain-app-prototype.jsx` | The approved interactive prototype (React). It is the source of truth for behaviour, copy and layout. When this spec and the prototype disagree, follow the prototype |

---

## 1. What the app is

A single-user iPhone app for one person (Arya) who wants to gain weight and muscle. It:

1. Works out daily calorie, protein and water targets from body stats (or a doctor's targets).
2. Plans every meal of the day around a fixed real-life routine: wake 10:30, first meal 12:00 (when the cook's food is ready), work 17:00–02:30, bed 02:30, gym in the afternoon.
3. Is built around a home cook who comes **once in the morning** and makes **one main dish** that is eaten at both lunch and dinner, plus breakfast and **one easy daily extra**. The app writes a ready-to-paste message telling the cook what to make tomorrow, with **raw ingredient weights**.
4. Shows every meal as a **plate drawing** with portion sizes in grams.
5. Has a home screen timeline with a **Done** button for every item. Tapping Done records the time and **re-times the meals that follow** if you're early or late.
6. Supports **trips** (hometown Kerala: Kerala food, working from home, no gym; Dubai: Middle Eastern food, no work, free daytime) and **single days off / workout skips** via a calendar.
7. Tracks water, extra food eaten, workouts (exercise checklist), weight, BMI and the menstrual cycle.
8. Connects to **Apple Health** (the hub, which also carries the Dr Trust smart scale data and lets Flo read logged periods), **Fitbit Air** (through the Google Health API) and sets **real alarms**.

**Diet rules (hard constraints):** Indian food; the only meats are **chicken and egg**. Chicken is always **boneless chicken breast** when made at home. No beef, pork, mutton, fish or seafood anywhere, including future additions.

It is a personal app, not for the App Store at first. Show "This app gives general guidance, not medical advice." in onboarding where doctor targets are entered.

---

## 2. Tech stack and constraints

- **Language/UI:** Swift 6, SwiftUI, iOS 17.0 minimum deployment target. Use **native iOS components only** (`NavigationStack`, `List` with `.insetGrouped`, `Form`, `Toggle`, `Picker(.segmented)`, `DatePicker`, `.sheet` with `presentationDetents`, `TabView`, `Gauge`, `Chart` from Swift Charts, SF Symbols). No third-party UI libraries.
- **Persistence:** SwiftData. All data stays on the device.
- **Health:** HealthKit.
- **Alarms:** AlarmKit on iOS 26+ (alarms that ring through silent mode) with a fallback to `UserNotifications` time-sensitive local notifications on iOS 17–25. Wrap both behind one `AlarmScheduling` protocol.
- **Fitbit Air:** Google Health API (REST) with Google OAuth 2.0 via `ASWebAuthenticationSession`. See section 9.3; Fitbit's old Web API was shut down on 2 November 2026 and must not be used.
- **No third-party dependencies** unless unavoidable. If OAuth needs a helper, prefer writing a small PKCE helper over adding a package.
- **Architecture:** a pure-Swift `PlanEngine` (no SwiftUI, no SwiftData imports, fully unit-testable, deterministic for a given date and state) + thin SwiftUI views + small service objects for HealthKit, Google Health, alarms and notifications.
- **Time:** the user's day runs past midnight (bed 02:30). Represent times inside a "plan day" as **minutes from that day's local midnight, allowed to exceed 1440** (e.g. 02:30 next morning = 1590). Only convert to `Date` at the edges (alarms, HealthKit). A plan day "belongs" to the date the user woke up on. Between midnight and 2 hours before wake time, "today" is still the previous plan day.
- **Locale:** India. Units metric (kg, cm, g, ml). 12-hour time display ("4:30 PM").

---

## 3. Repo layout

```
Health/
├── Gain.xcodeproj
├── Gain/
│   ├── GainApp.swift
│   ├── Resources/SeedData.json
│   ├── Model/            // SwiftData @Model types + Codable seed structs
│   ├── Engine/           // PlanEngine, Schedule, Targets, RawIngredients, CookMessage, Adjust, Cycle
│   ├── Services/         // HealthKitService, GoogleHealthService, AlarmService, NotificationService
│   ├── Views/
│   │   ├── Onboarding/
│   │   ├── Today/
│   │   ├── Meals/
│   │   ├── Routine/
│   │   ├── Progress/
│   │   └── Components/   // PlateView, RingsView, BMIScaleView, MealRow, DoneButton, Calendar
│   └── Design/           // Color tokens, Typography helpers
├── GainTests/
│   ├── Fixtures/EngineFixtures.json
│   └── PlanEngineTests.swift
└── docs/
    ├── COPILOT_BUILD_SPEC.md
    └── reference/gain-app-prototype.jsx
```

**Capabilities and Info.plist:**
- HealthKit capability (Clinical records NOT needed). Background delivery on.
- `NSHealthShareUsageDescription`: "Gain reads your weight, BMI and body fat from your Dr Trust scale, plus sleep, steps, heart rate and cycle days, to plan your meals and routine."
- `NSHealthUpdateUsageDescription`: "Gain saves the meals, water, workouts, weight and period starts you log, so other apps like Flo can use them."
- Push Notifications not needed (local only). Time Sensitive Notifications entitlement on.
- AlarmKit usage description (iOS 26): `NSAlarmKitUsageDescription` = "Gain sets alarms for waking up, meals and the gym."
- URL scheme for the Google OAuth redirect (e.g. `com.arya.gain:/oauth2redirect`).

---

## 4. Data model (SwiftData)

Mirror the prototype's state object. Names below are suggestions; keep the meaning.

```swift
@Model final class Profile {            // exactly one
  var name: String = "Arya"
  var sex: Sex                           // .female / .male (needed for BMR)
  var age: Int
  var heightCm: Double
  var weightKg: Double
  var goalKg: Double?
  var wake: TimeOfDay = 10:30            // TimeOfDay = minutes since midnight, Codable
  var firstMeal: TimeOfDay = 12:00       // "Cook's food is ready"
  var sleep: TimeOfDay = 02:30
  var workStart: TimeOfDay = 17:00
  var workEnd: TimeOfDay = 02:30
  var workDays: Set<Weekday> = Mon–Fri
  var gym: TimeOfDay = 14:30
  var restDay: Weekday = .sunday
  var exercise: Bool = true              // false = all workouts paused
  var massGainer: Bool = true            // Maxxn mass gainer after gym
  var milk: String = "Amul Gold"
  var cookBreakfast: Bool = true
  var extras: [String] = ["eggs","sandwich","roll","bites","chaat"]  // daily-extra rotation, in this order
  var hometown: String = "Palakkad, Kerala"
  var allergies: Set<Allergy> = []       // .lactose, .peanuts
  var doctorNotes: String = ""
  var doctorKcal: Int?                   // overrides computed calorie target
  var doctorProtein: Int?                // overrides computed protein target
  var fitbitConnected: Bool = false
  var useFitbitSleep: Bool = true
  var drTrustConnected: Bool = false
  var appleHealth: AppleHealthSettings   // on + per-type read/write toggles, all default true
  var cycle: CycleSettings               // on=false, length=28, periodLength=5
  var onboarded: Bool = false
}
@Model final class Trip { id, place: .hometown/.dubai/.other, name, start: Date(day), end: Date(day),
  work: .office/.wfh/.off, workout: Bool, cuisine: .usual/.kerala/.middleEast,
  wake: TimeOfDay?, sleep: TimeOfDay?, freeDaytime: Bool }
@Model final class DayLog { date (plan day, unique), done: [String: Int] (item id -> minute done),
  swaps: [String: LoggedFood] (meal key -> what was eaten instead), extra: [LoggedFood],
  waterMl: Int, workoutChecks: [Int: Bool] (exercise index -> done) }
struct LoggedFood: Codable { id, name, kcal, protein, minute }
@Model final class WeightEntry { date, kg, bmi?, bodyFatPct?, muscleKg?, source: .manual/.health }
@Model final class DayFlag { date, workoutOff: Bool, dayOff: Bool }
@Model final class PeriodStart { date }
@Model final class AlarmPref { id (event id e.g. "wake","lunch","gym"), enabled: Bool }
```

On first launch, create `Profile` from `SeedData.json → defaultProfile` and insert `defaultTrips` (Kerala 5–12 Dec 2026, Dubai 20–26 Dec 2026).

---

## 5. Seed data (SeedData.json)

Decode it into `Codable` structs at launch. Shape:

- `home.breakfastByWeekday[7]`, `home.mainByWeekday[7]`: index 0 = Sunday.
- `kerala.breakfastByWeekday/lunchByWeekday/dinnerByWeekday[7]`.
- `middleEast.breakfast[4]/lunch[3]/dinner[3]`: indexed by **day of month** (`breakfast[d % 4]`, `lunch[d % 3]`, `dinner[(d + 1) % 3]`).
- `early.items[3]` (index weekday % 3), `betweenMeals.items[2]` (weekday % 2), `preGym`, `postGymGainer`, `postGymPlain`, `eveningSnack.{usual,kerala,middleeast}`, `bedtime`, `topUp`.
- `dailyExtras[5]`: each has `id`, `askCook` (exact text for the cook), `minutesToMake`.
- `suggestions.{usual,kerala,middleeast}.{snacks,drinks}`, `commonFoods`: for the food logger.
- `workouts.{Push,Pull,Legs}[]`: `{exercise, sets}`.

Each meal: `name`, `components[] {food, grams (COOKED), kind C/P/V/D, inBowl}`, `kcal`, `protein`, optional `madeBy` ("you"/"extra"), `askCook`.

**Text substitutions applied to every name, food and askCook string:**
- `{milk}` → `"<profile.milk> milk"`, or `"Lactose-free milk"` if the lactose allergy is on.
- Peanut allergy: "Peanut butter" → "Almond butter", "peanut chikki" → "Sesame chikki", "peanuts" → "cashews".
- **Breast rule:** for any **protein** (`kind == P`) component whose meal is made by the cook, the family at home or as a cook extra, if the food contains "chicken" and not "breast", append `", breast"`. Example: "Chettinad chicken" → "Chettinad chicken, breast".

---

## 6. The planning engine (port exactly; verify with EngineFixtures.json)

Port these functions from `docs/reference/gain-app-prototype.jsx`: `ctx`, `targets`, `schedule`, `pools`, `buildPlan`, `routine`, `adjust`, `cycleInfo`, `dailyExtra`, `rawOf`, `rawFor`, `cookMessage`, `awayMessage`, `adapt`, `breast`, `bmiCat`. The rules are summarised below so the intent is clear.

### 6.1 Day context
For a date: find a trip covering it, a day-off flag and a workout-off flag.
- `work` = trip.work if on a trip; else `off` if day-off; else `office` if a work day; else `off`.
- `plannedGym` = profile.exercise AND weekday ≠ restDay AND NOT (on a trip whose `workout` is false).
- `gym` = plannedGym AND NOT workoutOff for that date.
- `split` (when gym): `["Push","Pull","Legs"][((weekday − restDay − 1) mod 7) mod 3]`. With rest day Sunday: Mon Push, Tue Pull, Wed Legs, Thu Push, Fri Pull, Sat Legs.
- `cuisine` = trip.cuisine or `usual`. `cookHere` = not on a trip. `free` = trip.freeDaytime.
- Wake/sleep priority: trip's own times → **sleep source** 7-night average → profile times. Sleep source = Fitbit (if connected and `useFitbitSleep`), else Apple Health (if connected and sleep read allowed), else none.

### 6.2 Targets
- BMR (Mifflin–St Jeor) = 10·kg + 6.25·cm − 5·age + (male: +5, female: −161).
- Calories = doctorKcal if set, else `round50(BMR × (gym ? 1.6 : 1.4) + 400)`, plus any **activity bonus**.
- Activity bonus (only with Fitbit or Apple Health): `max(0, round15(activeKcalToday − baseline))`, baseline 550 on gym days, 250 otherwise. Show "Target raised by N kcal because <source> shows a more active day than usual."
- Protein = doctorProtein if set, else `round(kg × 1.8)` g.
- Water = `round250(kg × 35 + (gym ? 500 : 0))` ml.

### 6.3 Schedule (minutes; may exceed 1440)
```
wake, sleep (+1440 if ≤ wake), gym (+1440 if < wake)
morningGym = gym day AND gym < wake + 180
first = firstMeal (+1440 if < wake)
breakfast = morningGym ? gym+120 : cookHere ? max(first, wake+45) : wake+45
early (light no-cook snack) = wake+30, only if cookHere AND !morningGym AND breakfast − wake ≥ 75
bed (warm milk) = sleep − 45
if free daytime: dinner = round15(min(max(20:30, wake+600), sleep−90)); freeStart = breakfast+60; freeEnd = dinner−30; stop.
lunch = max(13:30, breakfast+240)
gymBeforeLunch = gym day AND breakfast < gym < lunch
if gym day: post (shake) = gym+75
if gymBeforeLunch: lunch = max(lunch, post+45)
dinner = gym day && !gymBeforeLunch ? round15(min(max(gym+120, lunch+300), sleep−90))
                                    : round15(min(max(lunch+300, 20:30), sleep−90))
if !gymBeforeLunch: mid = round15((breakfast+lunch)/2)
if gym day AND gym − breakfast ≥ 180: pre = gym − 60
snack (daily extra slot) = pre ?? round15((lunch+dinner)/2)
```
With the default profile on a training day this gives: 10:30 wake, 11:00 after brushing, 11:00 cook starts, 12:00 breakfast, 14:30 gym, 15:45 shake, 16:30 lunch, 17:00 work, 19:00 daily extra, 21:30 dinner, 02:00 wind down, 02:30 lights out (see fixtures).

### 6.4 Meals for the day
Meal sources (`pools`):
- **At home** (`cookHere`): breakfast = home.breakfast[weekday]; lunch AND dinner = the **same** home.main[weekday] (`same = true`, dinner shown as "<name>, again"); made by `cook` (breakfast by `you` if `cookBreakfast` is off).
- **Kerala trip:** kerala breakfast/lunch/dinner[weekday]; made by `home` if the trip is the hometown, else `out`.
- **Middle East trip:** middleEast arrays by day of month; made by `out`.
- **Other trip with usual food:** home breakfast/main[weekday], dinner = main[(weekday+3) % 7]; `out`.

Build the list:
1. `early` (if scheduled) = early.items[weekday % 3], made by you, slot "After brushing".
2. breakfast, lunch (time null = "Anytime" when free daytime), dinner.
3. Gym day: `post` = postGymGainer if massGainer AND cookHere, else postGymPlain; slot "After gym".
4. At home: **daily extra** = `dailyExtra()`, made by `extra` (the cook), at `snack` time, slot "Before gym" if `pre` exists else "Snack". `dailyExtra` rotates through the enabled extras in seed order: `enabled[(daysSinceEpoch(date) mod n)]`.
   Not at home and no gym: evening snack for the cuisine ("Snack on the go"/anytime when free).
5. Optional fillers, added in this order **only while total < target − 150**: bedtime milk; between-meals snack (if `mid` exists); pre-gym toast (gym day, no daily extra, `pre` exists).
6. If still below target − 150: `topUp` "With dinner" at dinner+1.
7. If total > target + 150: scale breakfast, lunch and dinner by `f = max(0.65, (target − nonMainKcal) / mainKcal)`; round kcal and grams to 10, protein to 1. (On training days a small overshoot of up to ~300 kcal remains by design.)
8. Off-home, anything marked `extra` becomes the trip's maker.
9. Apply text substitutions + breast rule. Sort by time (anytime items use a sort time inside the free window).

### 6.5 Routine timeline (Today screen + alarms)
Events: wake ("Start with 500 ml of water"), every meal, water reminders (every 2 h from wake+120 until sleep−60), wind down (sleep−30), lights out (sleep), "Cook starts" (breakfast−60, home only), "Free time" block (free days, no alarms), "Start work" / "Start work from home" (work days, not free), "Gym: <split> day" with "N exercises, about 75 minutes".

### 6.6 Done and re-timing (`adjust`)
Each timeline item has a **Done** button that records the current minute (treat after-midnight minutes as +1440). Tapping again undoes. After any **wake/meal/gym** item is done, offset = clamp(doneMinute − plannedMinute, −120, +180). Every later **meal** that is not yet done moves by the offset, rounded to 5 minutes and never later than sleep − 30; show "· 20 min later/earlier". **The gym and work never move.** Re-schedule that day's pending alarms to the new times.

### 6.7 Raw ingredients (`rawOf` / `rawFor`)
For home-cooked food, convert cooked component grams to **raw main ingredients**: chicken (curry-type dishes cooked meat ≈ 60% of dish weight, fried/dry ≈ 90%, keema 85%, biryani 90%; raw = cooked ÷ 0.75), eggs by count, rice (cooked ÷ 3; basmati/biryani ÷ 2.8; matta ÷ 2.5; sambar rice ÷ 5 + toor dal ÷ 15; kanji ÷ 6), dal (÷ 5), sambar (toor dal ÷ 7.5 + vegetables ÷ 3), rasam, rajma (÷ 2.6, soaked overnight), chana, green gram, atta (30 g per roti/chapati, 50 g + 5 g ghee per paratha), maida, batters (dosa 80 g, idli 50 g, appam 60 g each), rava, poha, puttu flour, tapioca, bread slices, vegetables (×1.1), curd. Merge duplicates; sort chicken, eggs, grains, pulses, rest; round to 10 g (5 g below 50 g). Spices, oil and onions are never listed. Port the exact regex rules from the prototype.

### 6.8 Cook message (copy to clipboard / share sheet)
Generated for **tomorrow** when at home. Exact format (see fixture `cookMessage_2026_12_14`):
```
Menu for Monday
Please use boneless chicken breast for all chicken dishes.

Breakfast: <name>
Ingredients:
• <ingredient>: <qty>

Lunch and dinner: <main> (2 portions)
Ingredients:
• <ingredient>: <qty for 2 portions>
Each box should hold about: <food> <g> g, ...
Pack one for lunch and keep the other in the fridge for dinner.

Also please:
• <daily extra askCook text>

Thank you!
```
If a trip starts tomorrow, offer the **away message** instead (fixture `awayMessage_kerala`). Use `ShareLink` so it can go straight to WhatsApp.

### 6.9 Cycle
Period starts are logged by date. Day of cycle = (days since latest start ≤ date) mod length + 1; a period day if ≤ periodLength; "predicted" once past one full cycle; next start = latest logged start + k·length. On period days, Today shows "Add iron-rich food today" (eggs, chicken, dal, dates, jaggery, warm ginger tea or jeera water) and a "Make today a rest day" button.

---

## 7. Screens

Use a `TabView` with four tabs: **Today** (house), **Meals** (fork.knife), **Routine** (alarm), **Progress** (chart.line.uptrend.xyaxis). Large navigation titles, inset grouped lists, sentence-case copy. Mirror the prototype's layout and wording.

### 7.1 Onboarding (5 steps + welcome)
0. **Welcome:** a plate drawing, "Eat enough. Every day.", "A plan built around your work hours, your gym split and the one meal your cook makes each morning." Button "Get started".
1. **About you:** segmented Male/Female; age, height (cm), current weight (kg), goal weight (optional). Live **BMI** with category using **Indian adult cut-offs**: < 18.5 Underweight, 18.5–22.9 Healthy range, 23–24.9 Overweight, ≥ 25 Obese, and a coloured scale 15–30. Validate age 16–90, height 120–230, weight 30–200.
2. **Your day:** Connections (Apple Health, Fitbit Air, with "Use Fitbit sleep times" showing the 7-night average); Sleep (Wake up, **Cook's food is ready**, Bedtime); Work (Starts, Ends, work-day circles S M T W T F S).
3. **Training:** "I'm working out" toggle (pauses all workouts); usual gym time; rest day circles; the resulting weekly split list; Mass gainer toggle (Maxxn); milk brand.
4. **Food and health:** diet "Chicken and eggs" (fixed), cuisine "North and South Indian", hometown; cook "Comes once, in the morning" + "Also makes breakfast" toggle; allergies (Lactose, Peanuts); doctor's daily calories, protein and notes, with the not-medical-advice footer.
5. **Your plan:** calories, protein and water for a training day, the expected weekly gain (≈ 0.25–0.5 kg), weeks to goal (`ceil((goal − weight) / 0.4)`). Button "Start my plan". Every step is reachable later via Edit.

### 7.2 Today
- Title "Today", date, chips: "<Split> day" or "No workout", trip name, "Day off".
- **Rings card** (three concentric rings like Activity): calories (amber), protein (purple), water (blue), with values "eaten / target". Below it, "Up next at <time>" with a Done button.
- **Period card** on period days (6.9).
- **Your day**: the full timeline. Each row shows a small plate (meals) or icon, time (+ "· N min later"), title, subtitle, and a **Done** pill that turns into a green "✓ 4:32 PM". Tapping a meal opens the **Meal sheet**.
- **Workout checklist** on gym days: exercises from `workouts[split]` with sets ("4 × 8"); ticking all marks the gym Done.
- **Also eaten**: logged extra food with Remove; "Log food" opens the **Food logger**.
- **Water**: ml so far, ml to go, progress bar, buttons −250, "+ Glass, 250 ml", "+ Bottle, 500 ml".
- **Activity card** (Fitbit Air or Apple Health): sleep duration and score, steps, active kcal, resting heart rate.
- **Cycle** row, **Connect Apple Health** row (when off), **Tomorrow** row (tomorrow's main dish → Meals tab).

**Meal sheet:** large plate, name, time, grams, kcal and protein; "Mark as eaten" and "I ate something else" (opens the food logger in swap mode, replacing that meal's kcal/protein); **Portion** list (cooked grams, bowl tag); **To cook** list (one portion, raw, for cook/home/extra meals); **Made by** ("Your cook, in the morning", "Ask your cook, it's on tomorrow's message", "You", "Home-cooked", "Eat out or order in"); note.

**Food logger:** search field; Snacks and Drinks for the current cuisine; Other food (`commonFoods`); custom entry (name, kcal, optional protein).

### 7.3 Meals
Segmented Today / Tomorrow / Week (opens on Tomorrow).
- Day header with chip. **Main dish card**: plate + "Lunch and dinner" + name + coloured component list with grams.
- **To cook, 2 portions, raw** (home only), footer "Enough for lunch and dinner, about N g cooked. Spices, oil and onions aren't listed."
- **Daily extra**: the five extras, each with a mini plate, kcal, protein, minutes to make, a "Today/Tomorrow" tag on the one in rotation, and a toggle to include it in the rotation (at least one must stay on).
- **All meals** list. Totals footer vs targets.
- **Snacks and drinks** suggestions for the cuisine with a "Log" button (adds to today).
- Primary button: "Send menu to cook" (share sheet with the cook message) or "Tell your cook you're away".
- **Week**: 7 expandable rows (plate, name, split or trip, kcal).

### 7.4 Routine
- **Training**: "I'm working out" toggle.
- **Calendar**: month grid with dots (green workout, grey skipped, orange day off, red period, light red predicted period) and tinted backgrounds for trips (green hometown, pink other). Tapping a day opens the **Day sheet**: Working out toggle (disabled with the reason if workouts are paused, it's the rest day or a no-workout trip), Day off work toggle (not on trips), Period started toggle (when cycle tracking is on), link to the trip.
- **Trips** list with Add. **Trip sheet**: segmented Hometown / Dubai / Other (presets: Hometown → Kerala food, work from home, no workout, normal times; Dubai → Middle Eastern, not working, free daytime, wake 08:30, bed 00:30); place, from, to; food segmented Usual/Kerala/Middle Eastern; work segmented Office/From home/Not working; Working out toggle; "Leave daytime free" toggle; wake and bedtime ("Use local time at your destination"); Delete.
- **Schedule** (Today/Tomorrow): sleep (with source), work, gym.
- **Alarms**: every timed event with a toggle, persisted per event id.

### 7.5 Progress
- **Weight** with "Log weight" sheet, change since start, Swift Charts line with a dashed goal line, weeks to go.
- **Last 7 days**: workouts done of planned, meals marked done.
- **Sleep this week** bar chart (when a sleep source exists), average, "Muscle gain needs 7 hours or more most nights."
- **BMI** with category and scale; body fat % and muscle mass from the latest Health/Dr Trust reading.
- **Connected**: Fitbit Air, Apple Health, Dr Trust scale, Cycle, each with status.
- **Profile**: height, age, hometown, "Cook and health notes" → onboarding step 4. **Reset app** (confirmation).

---

## 8. Components

- **PlateView** (`Canvas` or `Shape`s): an outer plate circle (cell colour, hairline stroke) and an inner well. Food sits on the plate as **pie wedges, one per non-bowl component, angle ∝ grams**, coloured by kind. The filled radius grows with total plate grams: `r = innerR × 0.94 × sqrt(min(total / 650, 1))`, so a light meal looks half full. `inBowl` components are drawn as **separate small bowls to the right**, radius `max(0.09·size, 0.17·size·sqrt(min(g/300, 1)))`. Sizes used: 34–44 pt in rows, 120 pt in the main card, 190 pt in the meal sheet. VoiceOver label lists every food and its grams.
- **Kind colours:** Carbs = tint (amber), Protein = purple, Veg/dal/fruit = green, Dairy = teal.
- **RingsView:** three concentric progress rings, 12 pt stroke, 3 pt gap, 20% opacity tracks.
- **DoneButton:** capsule "Done" in tint-soft; done state = green checkmark + time.
- **BMIScaleView:** four coloured segments 15–18.5–23–25–30 with a marker.

---

## 9. Integrations

### 9.1 Apple Health (HealthKit): the hub
A permissions screen in the app (before the system sheet) lets the user choose, then calls `requestAuthorization` for the chosen types.

| Read | HealthKit type |
|---|---|
| Weight | `.bodyMass` |
| BMI and body fat | `.bodyMassIndex`, `.bodyFatPercentage`, `.leanBodyMass` |
| Steps and active energy | `.stepCount`, `.activeEnergyBurned` |
| Sleep | `HKCategoryType(.sleepAnalysis)` |
| Heart rate | `.restingHeartRate` |
| Cycle tracking | `HKCategoryType(.menstrualFlow)` |

| Save | HealthKit type |
|---|---|
| Calories eaten | `.dietaryEnergyConsumed` (one sample per meal marked done / food logged; delete on undo) |
| Protein | `.dietaryProtein` |
| Water | `.dietaryWater` |
| Workouts | `HKWorkout` (traditional strength training) from gym Done start/end |
| Weight | `.bodyMass` when logged in-app |
| Period starts | `.menstrualFlow` with `HKMetadataKeyMenstrualCycleStart = true` |

- **Sleep source:** 7-night average of in-bed/asleep start and end → used as wake and bedtime for planning.
- **Weight:** newest `.bodyMass` updates `Profile.weightKg` (and so targets) and adds a `WeightEntry(source: .health)`. Use `HKObserverQuery` + background delivery.
- **Dr Trust scale:** has no public API. Its app (Dr Trust 360) syncs to Apple Health, so "Connect Dr Trust" = guide the user to turn on Health sharing in Dr Trust 360 and enable Weight/BMI/Body fat reads here. Connecting Dr Trust turns on Apple Health weight and BMI reads automatically. If Dr Trust doesn't write weight on the user's device, provide manual entry plus an optional "Snap the scale screen" that uses `VisionKit`/`Vision` text recognition to read the number.
- **Flo:** Flo reads from Apple Health but does not write menstrual data to it, so the app cannot import from Flo. Period starts logged here are written to Health, where Flo can read them. Explain this in the Cycle sheet.

### 9.2 Alarms and notifications
- From the routine timeline, schedule each enabled event for today and tomorrow; reschedule whenever the plan, profile, trips, day flags or Done times change, and at app launch/foreground.
- **Wake** and **Gym** are true alarms (AlarmKit on iOS 26+, otherwise time-sensitive notifications with a sound). Meals, water, wind down and lights out are time-sensitive notifications with actions **"Done"** (records the time, same as tapping Done in-app) and **"Snooze 15 min"**.
- No alarms in a trip's free-daytime window.
- Evening reminder at work start + 30 min (when at home): "Send tomorrow's menu to your cook" (opens Meals → Tomorrow).

### 9.3 Fitbit Air (Google Health API)
- Google turned off the Fitbit Web API and Fitbit OAuth on **2 November 2026**; requests return HTTP 410. Use the **Google Health API** (the renamed, rebuilt Fitbit Web API) with Google OAuth 2.0 (PKCE, `ASWebAuthenticationSession`). Check current endpoints, data types and scope names at https://developers.google.com/health before coding.
- Its scopes are **Restricted**. For this personal app, create a Google Cloud project, keep the OAuth consent screen in **Testing** and add the user's own Google account as a test user, unless verification turns out to be required.
- Read: sleep sessions (start, end, score), steps, active calories, resting heart rate. Map to the same `ActivityDay` struct used for Apple Health data, behind an `ActivityProvider` protocol, with Fitbit preferred over Apple Health when both are connected.
- Store tokens in the Keychain. Handle refresh. If anything fails, fall back to Apple Health silently and show the status in Progress → Connected.
- Ship this last (milestone 9). The app must be fully usable without it.

---

## 10. Design

- Native iOS look. System font (SF Pro) only, Dynamic Type supported everywhere.
- Colour tokens (asset catalog, light and dark):
  - `tint` (amber/turmeric): light `#B86E00`, dark `#F2A93B`; `tintSoft` = tint at 13–18% opacity.
  - System colours for the rest: `.purple` protein, `.blue` water, `.green` workout/success, `.teal` dairy, `.red` errors/period, `.indigo` sleep, `.pink` trips. Backgrounds `systemGroupedBackground` / `secondarySystemGroupedBackground`.
  - Fitbit `#00B0B9`, Dr Trust `#1C6DD0`, Apple Health heart `#FF2D55`.
- Respect Reduce Motion; 44 pt minimum hit targets; every icon-only button has an accessibility label.
- **Copy:** sentence case, plain verbs, no exclamation marks except "Thank you!" in the cook message. A button and its result use the same word ("Send menu to cook"). Errors say what happened and how to fix it.

---

## 11. Build order (one Copilot task per milestone; build and run after each)

1. **Project skeleton:** Xcode project "Gain" (bundle id `com.arya.gain`), iOS 17, SwiftData container, tabs with placeholder screens, colour tokens, SeedData.json decoding with a unit test that decodes it.
2. **Engine:** `TimeOfDay`, day context, targets, schedule, pools, buildPlan, text substitutions, breast rule, dailyExtra, routine, adjust, cycleInfo, rawFor, cook and away messages. **Unit tests** that load `EngineFixtures.json` and assert every day's targets, meal keys, times, names, made-by, kcal, components, timeline, raw ingredients, cook message (exact string), adjust and cycle results.
3. **PlateView, RingsView, BMIScaleView, DoneButton** with SwiftUI previews.
4. **Onboarding** (7.1) writing `Profile`.
5. **Today** (7.2) with DayLog, Done, re-timing, workout checklist, food logger, water.
6. **Meals** (7.3) with cook message share sheet and daily-extra rotation toggles.
7. **Routine** (7.4): calendar, day sheet, trips, schedule, alarm toggles.
8. **Progress** (7.5) with Swift Charts. Then **Apple Health** (9.1) and **alarms/notifications** (9.2).
9. **Fitbit Air** via Google Health API (9.3).
10. Polish: dark mode, Dynamic Type at XXL, VoiceOver pass, empty states, app icon (a simple plate).

---

## 12. Acceptance checklist

- [ ] All `EngineFixtures.json` tests pass.
- [ ] With the default profile, today's timeline on a Push day matches 6.3 exactly.
- [ ] Lunch and dinner at home are always the same dish; the cook message asks for 2 portions with raw weights and always says boneless chicken breast.
- [ ] No beef, pork, mutton, fish or seafood appears anywhere.
- [ ] Marking lunch Done 2 hours early moves the daily extra and dinner 2 hours earlier; the gym does not move; pending notifications are rescheduled.
- [ ] 5–12 Dec 2026 shows Kerala food, "Start work from home", no gym, no cook message (away message offered on 4 Dec).
- [ ] 20–26 Dec 2026 shows Middle Eastern food, no work, a free-time block with lunch and snack "Anytime", no alarms in the block.
- [ ] Turning off "I'm working out" removes the gym, shake and pre-gym items and lowers the calorie target.
- [ ] Marking a day off from the calendar removes "Start work" but keeps the cook.
- [ ] Apple Health: weight from Health updates targets; marking meals Done writes dietary energy, protein and water; undo deletes them; logging a period writes menstrual flow.
- [ ] Alarms ring at the planned wake and gym times and respect the per-event toggles.
- [ ] Everything works with no network and with every integration switched off.
