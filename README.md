
# InternShield – Internship Risk Detector

**InternShield** is an internship risk assessment platform designed to help students evaluate internship opportunities before accepting an offer.

It aims to identify potential warning signs in internship offers by analysing the offer letter and considering additional information about the opportunity.

## The Problem

Students often struggle to distinguish genuine internship opportunities from potentially fraudulent or exploitative offers.

Some opportunities contain warning signs such as:
- Unexpected payment or registration demands.
- Unrealistic internship promises.
- Unclear company information.
- Suspicious terms and conditions.
- Misleading or inconsistent offer details.

Students may not know what to verify before accepting an offer.

## The Solution

InternShield aims to make internship verification easier by providing a structured risk assessment.

The platform is designed around two primary inputs:

1. **Internship Offer Letter:** Students can upload their internship offer letter for analysis.
2. **Additional Information:** Students answer a questionnaire about the internship opportunity.

The assessment considers the available evidence and presents a risk evaluation to help students make more informed decisions.

## Key Assessment Areas

The project concept focuses on evaluating internship opportunities across areas such as:

- **Company Legitimacy:** Assessing information related to the organisation.
- **Financial Risk:** Identifying potentially suspicious payment-related requirements.
- **Urgency and Pressure:** Looking for unusual deadlines or pressure tactics.
- **Offer Letter Analysis:** Examining the information provided in the internship document.

The offer letter is intended to carry greater evidential weight than questionnaire responses.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend development |
| TypeScript | Type-safe JavaScript |
| Vite | Development server and build tool |
| Tailwind CSS | Styling |
| React Router | Client-side navigation |
| TanStack Query | Data-fetching and state management |
| Recharts | Data visualisation |
| PDF.js | PDF document processing |
| Vitest | Unit testing |
| Playwright | Browser testing |

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/rohann-max/intern-shield.git
```

Navigate into the project:

```bash
cd intern-shield
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run build:dev` | Create a development-mode build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run preview` | Preview the production build |

## Project Structure

```text
intern-shield/
├── public/
├── src/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── vitest.config.ts
├── playwright.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Project Goals

- Help students identify potentially risky internship opportunities.
- Encourage verification before accepting internship offers.
- Make internship risk assessment more structured and understandable.
- Highlight warning signs that students might otherwise overlook.

## Future Scope

- Expand internship document analysis.
- Improve company verification capabilities.
- Enhance risk assessment and reporting.
- Add more comprehensive validation checks.
- Improve the overall student experience.

## Author

**Rohan Rathod**

- GitHub: [rohann-max](https://github.com/rohann-max)
- LinkedIn: [Rohan Rathod](https://linkedin.com/in/rohan-rathod-509214339/)

---

*InternShield is intended as a decision-support tool. Its risk assessment should not be treated as a guarantee that an internship is genuine or fraudulent. Students should independently verify important details before making decisions.*
