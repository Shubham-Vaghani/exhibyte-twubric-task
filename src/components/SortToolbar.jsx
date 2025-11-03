import React from "react";

const SortToolbar = ({ sortConfig, onSort }) => {
  const sortOptions = [
    { key: "total", label: "Total Twubric" },
    { key: "friends", label: "Friends" },
    { key: "influence", label: "Influence" },
    { key: "chirpiness", label: "Chirpiness" },
  ];

  const getSortButtonClass = (key) => {
    const baseClass =
      "px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";

    if (sortConfig.key === key) {
      return `${baseClass} bg-blue-600 text-white hover:bg-blue-700`;
    }
    return `${baseClass} bg-white text-gray-700 border border-gray-300 hover:bg-gray-50`;
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  return (
    <div className="flex flex-wrap gap-2">
      <span className="text-sm font-medium text-gray-700 self-center mr-2">
        Sort by:
      </span>
      {sortOptions.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onSort(key)}
          className={getSortButtonClass(key)}
        >
          {label}
          {getSortIcon(key) && <span className="ml-1">{getSortIcon(key)}</span>}
        </button>
      ))}
    </div>
  );
};

export default SortToolbar;
