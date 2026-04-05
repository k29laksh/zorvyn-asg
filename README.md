# Finance Dashboard UI

A beautifully designed, premium personal finance dashboard built with Next.js, and fully responsive using Tailwind CSS. It fulfills all the core requirements of tracking financial activity, exploring transactions, visualizing data, and even includes simulated Role Based Access Control (RBAC).

## Features Implemented
- **Dashboard Overview with Summary Cards** (Total Balance, Income, Expenses, Savings Rate)
- **Time Based Visualization** (Balance Trend Area Chart)
- **Categorical Visualization** (Spending Breakdown Donut Chart)
- **Transaction List with Details** (With Search, Filter by Type and Category, Sort by multiple columns)
- **Role Based UI** (Viewer vs Admin: Admins can Add/Edit/Delete transactions; Viewers can only view)
- **Insights Section** (Highest Spending Category, Expense/Income Trends, Notable Transactions)
- **State Management** (Used Zustand with persistent storage)
- **Responsive Design** (Tailwind CSS fully handles Mobile, Tablet, and Desktop layouts cleanly)
- **Additional Enhancements**: Dark Mode / Light Mode styling, Export to CSV / JSON functionality.

## Technical Decisions and Trade-offs

1. **Framework Choice (Next.js & React)**
   Next.js was chosen primarily for its built-in routing, robust unopinionated React ecosystem, and ease of deployment. While a dashboard like this could be built with Vite (React), Next.js provides a better foundational architecture for scalability (e.g., adding SSR or API routes later).
2. **Styling Approach (Tailwind CSS)**
   Initially, I built this with plain CSS (Vanilla CSS modules). However, maintaining complex glassmorphism, responsive adjustments across multiple breakpoints, and dark mode state became extremely difficult and prone to visual bugs (like overflowing components). I traded off the "raw CSS" approach for Tailwind CSS, which significantly sped up development, made breakpoint management (`md:`, `lg:`) flawless, and improved the UI polish with consistent spacing tokens.
3. **State Management Strategy (Zustand)**
   Zustand was chosen over Redux or Context API. Context API is prone to unnecessary re-renders in larger applications, and Redux involves massive boilerplate. Zustand provides a simple hook-based API and built-in middleware for syncing data to localStorage (`persist`), instantly giving users a persistent experience without needing a real backend. Trade-off: It puts all standard logic in a single hook, which works perfectly for this scale, but would need slicing in an enterprise app.
4. **Data Visualization (Recharts)**
   Recharts is a solid tradeoff between customization and ease-of-use. Building charts from scratch in SVG or Canvas takes too much time, while heavier libraries (like Chart.js) require wrapping it in React. Recharts uses pure React components to compose charts and makes gradients extremely easy to implement (`<linearGradient>`), driving the premium aesthetic.

## Additional Notes

- **Simulated Backend**: All data lives locally inside the user's browser via Zustand's persist functionality. You get working, dynamic "mock data," but reloading will persist whatever changes you've made (adds, edits, deletes).
- **Glassmorphism Aesthetic**: Careful use of `backdrop-blur`, layered opacities, customized subtle borders, and background gradients are used to achieve the premium visually distinct feel.
- **Responsiveness Details**: The main sidebar acts intelligently depending on the breakpoint. On desktop, it nicely shrinks into an icon-only drawer. On thin mobile screens, it transforms into an off-canvas drawer controlled via community-standard "hamburger menu" on the `<Header>` avoiding overlapping issues.

## Getting Started

1. Ensure you have Node.js installed.
2. Run `npm install` to install dependencies (lucide-react, recharts, zustand, tailwindcss, date-fns).
3. Run `npm run dev` and navigate to `http://localhost:3000`.
