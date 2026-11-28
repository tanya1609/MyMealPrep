import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { useLocalState } from "../hooks/useLocalState";
import { meals } from "../data/meals";
import { calorieTarget } from "../utils/helpers";
const emptyPlan = { Breakfast: [], Lunch: [], Dinner: [], Snack: [] };
const AppContext = createContext(null);
export function AppProvider({ children }) {
    const [theme, setTheme] = useLocalState("mmp_theme", "light");
    const [accounts, setAccounts] = useLocalState("mmp_accounts", []);
    const [email, setEmail, sessionLoaded] = useLocalState("mmp_session", null);
    const [cart, setCart] = useLocalState("mmp_cart", []);
    const [address, setAddressState] = useLocalState("mmp_address", null);
    const [orders, setOrders] = useLocalState("mmp_orders", []);
    const [plan, setPlan] = useLocalState("mmp_plan", emptyPlan);
    const [saved, setSaved] = useLocalState("mmp_saved", []);
    const [globalMembership, setGlobalMembership] = useLocalState("mmp_membership", "Free");
    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme]);
    const user = useMemo(() => accounts.find((a) => a.email === email) ?? null, [accounts, email]);
    const membership = useMemo(() => user?.membership || globalMembership || "Free", [user, globalMembership]);
    const isGold = useMemo(() => membership.toLowerCase().includes("gold"), [membership]);
    const isSilver = useMemo(() => membership.toLowerCase().includes("silver"), [membership]);
    const cartLines = useMemo(() => cart
        .map((item) => {
        const meal = meals.find((m) => m.id === item.id);
        return meal ? { meal, qty: item.qty } : null;
    })
        .filter(Boolean), [cart]);
    const addToCart = useCallback((id, qty = 1) => {
        setCart((list) => {
            const existing = list.find((item) => item.id === id);
            if (existing) {
                return list.map((item) =>
                    item.id === id ? { ...item, qty: item.qty + qty } : item,
                );
            }
            return [...list, { id, qty }];
        });
    }, [setCart]);

    const removeFromCart = useCallback((id) => {
        setCart((list) => list.filter((item) => item.id !== id));
    }, [setCart]);

    const value = {
        ready: sessionLoaded,
        theme,
        toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
        accounts,
        user,
        signup(data) {
            if (accounts.some((a) => a.email.toLowerCase() === data.email.toLowerCase())) {
                return { ok: false, message: "An account with this email already exists." };
            }
            setAccounts((list) => [...list, { ...data }]);
            setEmail(data.email);
            return { ok: true };
        },
        login(data) {
            const found = accounts.find((a) => a.email.toLowerCase() === data.email.toLowerCase());
            if (!found)
                return { ok: false, message: "No account found with this email." };
            if (found.password !== data.password)
                return { ok: false, message: "Incorrect password." };
            if (found.name.toLowerCase() !== data.name.trim().toLowerCase())
                return { ok: false, message: "Name does not match this account." };
            if (found.phone !== data.phone.trim())
                return { ok: false, message: "Phone number does not match this account." };
            setEmail(found.email);
            return { ok: true };
        },
        logout: () => setEmail(null),
        membership,
        isGold,
        isSilver,
        upgradeMembership(planName) {
            setGlobalMembership(planName);
            if (user) {
                setAccounts((list) => list.map((a) => (a.email === user.email ? { ...a, membership: planName } : a)));
            }
        },
        updateUser(patch) {
            if (!user)
                return;
            setAccounts((list) => list.map((a) => (a.email === user.email ? { ...a, ...patch } : a)));
            if (patch.email)
                setEmail(patch.email);
        },
        savePersonalization(weight, goal) {
            const target = calorieTarget(weight, goal);
            if (user) {
                setAccounts((list) => list.map((a) => (a.email === user.email ? { ...a, weight, goal, target } : a)));
            }
            return target;
        },
        cart,
        cartLines,
        cartCount: cart.reduce((n, i) => n + i.qty, 0),
        addToCart,
        setQty(id, qty) {
            setCart((list) => qty <= 0
                ? list.filter((i) => i.id !== id)
                : list.map((i) => (i.id === id ? { ...i, qty } : i)));
        },
        removeFromCart,
        clearCart: () => setCart([]),
        address,
        setAddress: (a) => setAddressState(a),
        orders,
        placeOrder: (o) => setOrders((list) => [o, ...list]),
        plan,
        addToPlan: (slot, id) => setPlan((p) => ({ ...p, [slot]: p[slot].includes(id) ? p[slot] : [...p[slot], id] })),
        removeFromPlan: (slot, id) => setPlan((p) => ({ ...p, [slot]: p[slot].filter((m) => m !== id) })),
        saved,
        toggleSaved: (id) => setSaved((list) => (list.includes(id) ? list.filter((s) => s !== id) : [...list, id])),
    };
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx)
        throw new Error("useApp must be used inside AppProvider");
    return ctx;
}
