# Customer Rewards App

This is a React application that calculates reward points for customers based on their purchase transactions.

The app is built for a retailer rewards program. A user can search for a customer, select a year/month, and see how many reward points the customer earned.

## What This App Does

- Loads transaction data from a local JSON file.
- Shows a loading message while data is being fetched.
- Shows customers dynamically from the transaction data.
- Allows searching customers by customer ID.
- Allows filtering rewards by year and month.
- Shows reward points per month.
- Shows total reward points for the selected period.
- Shows all matching transactions and reward points earned per transaction.
- Shows a no-data message when no transactions are found.
- Logs important frontend actions in the browser console.

The mock data includes multiple customers with January, February, and March 2026 transactions. This makes it easy to verify that monthly reward points are added into the selected-period total.

## Reward Points Rule

Reward points are calculated per transaction.

- First `$50`: `0` points.
- `$51` to `$100`: `1` point for each full dollar.
- Above `$100`: `2` points for each full dollar.
- Cents are ignored because points are calculated using complete dollars.

Example:

```text
Transaction amount: $120.50
Amount used for points: $120

$51 to $100 = 50 points
$101 to $120 = 20 * 2 = 40 points

Total reward points = 90
```

## Before You Start

React runs in the browser, but this project still needs Node.js on your computer during development.

Node.js is needed because it gives you `npm`, which is used to:

- install project packages
- run the React app locally
- run unit tests
- create a production build

## How To Set Up The Project Locally

### 1. Install Node.js

Download and install the LTS version of Node.js:

```text
https://nodejs.org/
```

After installation, open a terminal and check:

```bash
node -v
npm -v
```

If both commands print version numbers, your setup is ready.

### 2. Clone The Repository

```bash
git clone <repository-url>
```

Go inside the project folder:

```bash
cd customer-rewards-app
```

This should be the folder that contains `package.json`.

### 3. Install Project Dependencies

```bash
npm install
```

This installs React and all other packages used by the app.

### 4. Run The App Locally

```bash
npm run dev
```

After this command runs, the terminal will show a local URL. Open that URL in your browser.

### 5. Run Unit Tests

```bash
npm run test:run
```

### 6. Create A Production Build

```bash
npm run build
```

## Project Folder Structure

```text
public/
  data/
    transactions.json

src/
  __tests__/
    rewards.test.js

  components/
    CustomerTable.jsx
    FilterBar.jsx
    GuidancePanel.jsx
    Pagination.jsx
    RewardsSummary.jsx
    TransactionsTable.jsx

  constants/
    appConstants.js

  hooks/
    useTransactions.js

  services/
    rewardsApi.js

  utils/
    logger.js
    rewards.js

  App.jsx
  main.jsx
```

## What Each Important File Does

- `public/data/transactions.json`: Local mock transaction data used by the app.
- `src/main.jsx`: Starts the React application.
- `src/App.jsx`: Main screen. Connects customer selection, filters, rewards, and transactions.
- `src/components/CustomerTable.jsx`: Customer search, customer selection, and customer pagination.
- `src/components/FilterBar.jsx`: Month and year dropdown filters.
- `src/components/GuidancePanel.jsx`: Short user guidance and reward rule summary.
- `src/components/RewardsSummary.jsx`: Shows monthly reward points and total reward points.
- `src/components/TransactionsTable.jsx`: Shows matching transactions and points per transaction.
- `src/components/Pagination.jsx`: Reusable pagination buttons.
- `src/constants/appConstants.js`: Common values such as months, years, page sizes, and reward rule text.
- `src/hooks/useTransactions.js`: Loads transactions and handles loading/error state.
- `src/services/rewardsApi.js`: Simulates an async API call to the local JSON file.
- `src/utils/rewards.js`: Contains the reward calculation and filtering logic.
- `src/utils/logger.js`: Handles frontend logging.
- `src/__tests__/rewards.test.js`: Unit tests for reward calculation and filtering.

## Screenshots

Default application view with 2026 first-quarter reward totals:

![Default application view with Q1 rewards](docs/screenshots/application-q1-rewards.png)

Application view with 2025 filter selected:

![Application view with 2025 filter](docs/screenshots/application-r001-2025.png)

## Test Case Result

The tests cover positive and negative reward calculation cases, including whole number and fractional transaction amounts.

Test output is saved here:

```text
docs/screenshots/test-success.txt
```

Latest verified result:

```text
Test Files  1 passed
Tests       6 passed
```
