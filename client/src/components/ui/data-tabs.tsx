import { useState, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface TabOption {
  value: string;
  label: string;
}

interface DataTabsProps {
  options: TabOption[];
  defaultValue: string;
  children: ReactNode;
  onChange?: (value: string) => void;
}

export function DataTabs({ options, defaultValue, children, onChange }: DataTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (onChange) {
      onChange(value);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap justify-center mb-6">
        {options.map((option) => (
          <button
            key={option.value}
            className={cn(
              "px-5 py-2 m-1 rounded-lg focus:outline-none transition-colors duration-200",
              activeTab === option.value
                ? "bg-primary text-white"
                : "bg-white text-neutral-dark hover:bg-primary hover:text-white"
            )}
            onClick={() => handleTabChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      
      <div className="bg-white rounded-lg shadow-lg p-6">
        {children}
      </div>
    </div>
  );
}

interface TabContentProps {
  value: string;
  activeTab: string;
  children: ReactNode;
}

export function TabContent({ value, activeTab, children }: TabContentProps) {
  return (
    <div className={cn(value === activeTab ? 'block' : 'hidden')}>
      {children}
    </div>
  );
}
