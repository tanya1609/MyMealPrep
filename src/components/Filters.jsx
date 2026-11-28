import { Search } from "lucide-react";
import { categories } from "../data/meals";
export function DietToggle({ value, onChange, }) {
    const options = ["All", "Veg", "Non-Veg"];
    return (<div className="segmented" role="group" aria-label="Dietary filter">
      {options.map((o) => (<button key={o} type="button" className={value === o ? "active" : ""} onClick={() => onChange(o)} aria-pressed={value === o}>
          {o}
        </button>))}
    </div>);
}
export function CategoryTabs({ value, onChange, }) {
    return (<div className="tabs" role="tablist" aria-label="Meal categories">
      {categories.map((c) => (<button key={c} type="button" role="tab" aria-selected={value === c} className={`tab ${value === c ? "active" : ""}`} onClick={() => onChange(c)}>
          {c}
        </button>))}
    </div>);
}
export function SearchBar({ value, onChange, placeholder = "Search meals, ingredients…", }) {
    return (<div className="search-bar">
      <Search size={16}/>
      <input className="input" type="search" value={value} placeholder={placeholder} aria-label="Search meals" onChange={(e) => onChange(e.target.value)}/>
    </div>);
}
