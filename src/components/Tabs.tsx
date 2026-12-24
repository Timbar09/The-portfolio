import type { ComponentType } from "react";

import Tooltip from "./Tooltip";

interface CategorizedTabData {
  category: string;
}

interface TabButtonsProps<T extends CategorizedTabData> {
  tabData: T[];
  activeTab: string;
  setActiveTab?: (tab: string) => void;
}

interface TabContentProps<T extends CategorizedTabData> {
  tabData: T[];
  activeTab: string;
  Component: ComponentType<{
    data: T[];
    activeTab: string;
  }>;
}

export const TabButtons = <T extends CategorizedTabData>({
  tabData,
  activeTab,
  setActiveTab,
}: TabButtonsProps<T>) => {
  return (
    <header className="tab__header">
      <ul className="tab__list flex">
        <li>
          <button
            className={`tab__button py-1 fs__md ${
              activeTab === "all" ? "tab__button--active" : ""
            }`}
            onClick={() => setActiveTab && setActiveTab("all")}
          >
            All
            {activeTab !== "all" && (
              <Tooltip styles={{ fontWeight: "300" }}>Show all</Tooltip>
            )}
          </button>
        </li>

        {[...new Set(tabData.map((item) => item.category))].map((category) => {
          const tabTitle = category.charAt(0).toUpperCase() + category.slice(1);

          const tooltipLastWord =
            tabTitle.toLocaleLowerCase() === "tools" ? "" : "technologies";

          return (
            <li key={category}>
              <button
                className={`tab__button py-1 fs__md ${
                  activeTab === category ? "tab__button--active" : ""
                }`}
                onClick={() => setActiveTab && setActiveTab(category)}
              >
                {tabTitle}

                {activeTab !== category && (
                  <Tooltip styles={{ fontWeight: "300" }}>
                    Show {tabTitle} {tooltipLastWord}
                  </Tooltip>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <div className={`tab__indicator ${activeTab}`}></div>
    </header>
  );
};

export const TabContent = <T extends CategorizedTabData>({
  tabData,
  activeTab,
  Component,
}: TabContentProps<T>) => {
  return (
    <div className="tab__content">
      <Component data={tabData} activeTab={activeTab} />
    </div>
  );
};
