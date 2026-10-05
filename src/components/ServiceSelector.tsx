import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { HairPortrait, Watercolor } from "./Watercolor";
import { serviceCategories } from "../data/services";

export function ServiceSelector() {
  const [selected, setSelected] = useState<string | null>(null);
  const active = serviceCategories.find((category) => category.id === selected);
  return <div className="service-selector">
    <div className={`category-grid ${selected ? `has-selection selected-${selected}` : ""}`}>
      {serviceCategories.map((category) => {
        const isActive = selected === category.id;
        return <button key={category.id} className={`category-card category-card--${category.id} ${isActive ? "is-selected" : ""} ${selected && !isActive ? "is-secondary" : ""}`} onClick={() => setSelected(isActive ? null : category.id)} aria-expanded={isActive} aria-controls={active ? "service-list" : undefined}>
          <HairPortrait type={category.id === "donna" ? "woman" : category.id === "uomo" ? "man" : "child"} /><span>{category.title}</span><ChevronDown className="category-chevron" size={16} />
        </button>;
      })}
    </div>
    {active && <div className="service-list is-visible" id="service-list" aria-live="polite">
      <Watercolor className="watercolor--service-panel" />
      <div className="service-list__heading"><span className="eyebrow">I nostri servizi</span><h3>{active.title}</h3></div>
      <ul>{active.services.map((service) => <li key={service}>{service}</li>)}</ul>
    </div>}
  </div>;
}
