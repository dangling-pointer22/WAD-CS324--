# Assignment 3 — MedExplain Rural

**MedExplain Rural** is a plain-language medical report learning demonstration built for patients, families, and community health workers. Continuing from Assignment 2's static multi-page layout, Assignment 3 reorganizes the codebase into the mandatory directory layout and introduces client-side JavaScript (strictly within core JS up to Section 10.1 Array Functions) for shared dynamic navigation and footer injection, mobile drawer toggling, dynamic card rendering, scroll/resize image lazy loading, real-time filtering and sorting, event delegation with `.find()` and `.reduce()`, and individual client-side form validation.

# Folder Structure

```text
Assignment3/
├── assets/
│   └── images/
│       ├── diabetes.png
│       ├── first-aid.png
│       ├── mother-child.png
│       ├── nutrition.png
│       └── report.png
├── bonuses/
├── formValidation/
│   ├── 009_Humaira.css
│   ├── 009_Humaira.html
│   ├── 009_Humaira.js
│   ├── 038_Haris.css
│   ├── 038_Haris.html
│   ├── 038_Haris.js
│   ├── 047_Ali.css
│   ├── 047_Ali.html
│   └── 047_Ali.js
├── pages/
│   ├── css/
│   │   ├── community.css
│   │   └── results.css
│   ├── html/
│   │   ├── community.html
│   │   ├── results.html
│   │   └── upload.html
│   └── js/
│       ├── community.js
│       └── results.js
├── index.html
├── index.css
├── index.js
└── README.md
```

# Demo URLs

| Roll No. | Name | Role (Leader / Member) | Vercel URL | GitHub URL |
| --- | --- | --- | --- | --- |
| 038 | Haris | Leader / Member |https://medexplainer-six.vercel.app |https://github.com/dangling-pointer22/WAD-CS324-- |
| 047 | Ali | Member | _Add Vercel URL after deployment_ | _Add GitHub URL after pushing_ |
| 009 | Humaira | Member | _Add Vercel URL after deployment_ | _Add GitHub URL after pushing_ |

# Contributions

* **038_Haris:**
  * **Part 1 (Dynamic Rendering, Shared Layout & Lazy Loading):** Reorganized the Assignment 2 project into `Assignment3/`, centralized the responsive sidebar navbar (with mobile menu toggle) and footer inside `index.js`, converted language previews, steps, topic showcase, and community tips into structured JS arrays rendered via DOM APIs, and implemented `data-src` scroll/resize image lazy loading.
  * **Part 2 (Array Functions & Event Handling):** Implemented `.filter()` (status buttons + live search), `.sort()` (alphabetical, numeric value, and urgency priority comparators), single-container Event Delegation, `.find()` lookup, and `.reduce()` live summary metrics on `pages/html/results.html` (`pages/js/results.js`) and topic filtering on `pages/html/community.html` (`pages/js/community.js`).
  * **Part 3 (Individual Form Validation):** Built `formValidation/038_Haris.html`, `038_Haris.css`, and `038_Haris.js` for the Patient Visit Preparation Form using `submit` (`e.preventDefault()`), `focus`, `blur`, `change`, numeric range validation, three Regular Expressions (`NAME_REGEX`, `EMAIL_REGEX`, `PHONE_REGEX` with `.test()`), visual DOM/CSS error states, and `alert()` warnings.
* **047_Ali:**
  * **Part 3 (Individual Form Validation):** Placeholder files created in `formValidation/047_Ali.html`, `047_Ali.css`, and `047_Ali.js` (to be completed by Ali).
* **009_Humaira:**
  * **Part 3 (Individual Form Validation):** Placeholder files created in `formValidation/009_Humaira.html`, `009_Humaira.css`, and `009_Humaira.js` (to be completed by Humaira).

# Bonus Tasks

## Bonus 1: GitHub Open-Source Collaboration

* Not attempted yet.

## Bonus 2: Persistent Navbar

* Not attempted yet.

## Bonus 3: Individual Bonus Implementations

* Not attempted yet.
