# MyMealPrep — React Semester Project

MyMealPrep is a personalized nutrition and healthy meal platform built as a
college React project.

## Technology

- HTML
- CSS
- JavaScript
- React + JSX
- React Router
- LocalStorage
- Lucide icons

## Main features

- Welcome page with background food video
- Login and Sign Up
- Mandatory name, email, phone and password
- Personalization using weight + goal
- Suggested calorie target
- Home dashboard
- Meal categories
- Veg / Non-Veg filtering
- Search
- Meal details with route parameters
- Chef Mode with live meal visualization
- Live calorie, protein, carbs, fat and price calculations
- Meal planner
- Nutrition tracking
- Saved meals
- Cart with quantity controls
- Coupons
- Checkout and delivery address
- Orders
- Premium AI Meal Coach
- Light / Dark mode
- Protected routes
- 404 page
- LocalStorage for user/session/cart/plans/orders

## Syllabus mapping

### React basics
- Components: `src/components/`
- Props: `MealCard`, `Stats`, `Filters`
- State: forms, filters, cart, Chef Mode
- Lists: meals, categories, ingredients, orders
- Conditional rendering: login state, cart state, premium state

### React hooks
- `useState`: forms, filters and interactive UI
- `useEffect`: theme and localStorage synchronization
- `useRef`: welcome video
- `useMemo`: derived user/cart/nutrition data
- `useCallback`: cart actions
- Custom hook: `src/hooks/useLocalState.js`

### React Router
- Routes in `src/App.jsx`
- Dynamic route: `/meals/:id`
- Protected routes: `ProtectedRoute.jsx`
- 404 route: `*`

## Run

```bash
npm install
npm run dev
```

The project intentionally uses simple JavaScript/JSX and readable logic so that
the code can be explained comfortably in a university viva.
