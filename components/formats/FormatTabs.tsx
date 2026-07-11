"use client";

import { useState } from "react";
import type { FormatCategoryGroup } from "@/types/formats";

interface FormatTabsProps {
  groups: FormatCategoryGroup[];
}

export default function FormatTabs({ groups }: FormatTabsProps) {
  const [active, setActive] = useState<string>("all");

  const visibleGroups = active === "all" ? groups : groups.filter((g) => g.id === active);

  return (
    <div>
      <div className="format-tabs" role="tablist" aria-label="Format categories">
        <button
          type="button"
          role="tab"
          aria-selected={active === "all"}
          className="format-tab"
          onClick={() => setActive("all")}
        >
          All
        </button>
        {groups.map((group) => (
          <button
            key={group.id}
            type="button"
            role="tab"
            aria-selected={active === group.id}
            className="format-tab"
            onClick={() => setActive(group.id)}
          >
            {group.label}
          </button>
        ))}
      </div>

      {visibleGroups.map((group) => (
        <div className="format-category-block" key={group.id} id={group.id}>
          <h2>{group.label}</h2>
          <p>{group.description}</p>
          <div className="format-grid">
            {group.formats.map((format) => (
              <div className="format-chip" key={format.ext}>
                <span className="format-chip-ext">.{format.ext}</span>
                <span className="format-chip-label">{format.label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
