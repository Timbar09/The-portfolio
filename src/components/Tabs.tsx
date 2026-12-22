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
            className={`tab__button py-1 page__text-2 ${
              activeTab === "all" ? "tab__button--active" : ""
            }`}
            onClick={() => setActiveTab && setActiveTab("all")}
          >
            All
          </button>
        </li>

        {[...new Set(tabData.map((item) => item.category))].map((category) => {
          const tabTitle = category.charAt(0).toUpperCase() + category.slice(1);

          return (
            <li key={category}>
              <button
                className={`tab__button py-1 page__text-2 ${
                  activeTab === category ? "tab__button--active" : ""
                }`}
                onClick={() => setActiveTab && setActiveTab(category)}
              >
                {tabTitle}
                <Tooltip styles={{ fontWeight: "300" }}>
                  Show {tabTitle} technologies
                </Tooltip>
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
