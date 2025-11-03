import React, { useState, useEffect, useMemo, useCallback } from "react";
import FollowerCard from "./components/FollowerCard";
import SortToolbar from "./components/SortToolbar";
import DateFilter from "./components/DateFilter";
import KeyboardShortcuts from "./components/KeyboardShortcuts";

function App() {
  const [followers, setFollowers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [dateRange, setDateRange] = useState({ from: "", to: "" });
  const [selectedFollower, setSelectedFollower] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  useEffect(() => {
    fetch("/twubric.json")
      .then((res) => res.json())
      .then((data) => setFollowers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSort = useCallback(
    (key) => {
      let direction = "asc";
      if (sortConfig.key === key && sortConfig.direction === "asc") {
        direction = "desc";
      }
      setSortConfig({ key, direction });
    },
    [sortConfig]
  );

  const handleRemove = useCallback((uid) => {
    setFollowers((prev) => prev.filter((f) => f.uid !== uid));
  }, []);

  const handleDateRangeChange = (from, to) => {
    setDateRange({ from, to });
  };

  const handleClearFilters = useCallback(() => {
    setDateRange({ from: "", to: "" });
    setSortConfig({ key: null, direction: "asc" });
  }, []);

  const handleSelectFollower = (follower) => {
    setSelectedFollower(follower);
    const index = filteredAndSortedFollowers.findIndex(
      (f) => f.uid === follower.uid
    );
    setSelectedIndex(index);
  };

  const filteredAndSortedFollowers = useMemo(() => {
    let filtered = [...followers];

    if (dateRange.from || dateRange.to) {
      filtered = filtered.filter((follower) => {
        const joinedDate = new Date(follower.join_date * 1000);
        const fromDate = dateRange.from ? new Date(dateRange.from) : null;
        const toDate = dateRange.to ? new Date(dateRange.to) : null;

        if (fromDate && joinedDate < fromDate) return false;
        if (toDate && joinedDate > toDate) return false;
        return true;
      });
    }

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const getValue = (item, key) => {
          return key === "total"
            ? item.twubric.total
            : key === "friends"
            ? item.twubric.friends
            : key === "influence"
            ? item.twubric.influence
            : item.twubric.chirpiness;
        };

        const aValue = getValue(a, sortConfig.key);
        const bValue = getValue(b, sortConfig.key);

        if (aValue === bValue) return 0;
        const result = aValue < bValue ? -1 : 1;
        return sortConfig.direction === "asc" ? result : -result;
      });
    }

    return filtered;
  }, [followers, sortConfig, dateRange]);

  useEffect(() => {
    const navigateFollower = (direction) => {
      if (filteredAndSortedFollowers.length === 0) return;

      let newIndex = selectedIndex === -1 ? 0 : selectedIndex;

      if (direction === "next") {
        newIndex = (selectedIndex + 1) % filteredAndSortedFollowers.length;
      } else if (direction === "prev") {
        newIndex =
          selectedIndex === 0
            ? filteredAndSortedFollowers.length - 1
            : selectedIndex - 1;
      } else if (direction === "up" || direction === "down") {
        const cols =
          window.innerWidth >= 1280
            ? 4
            : window.innerWidth >= 1024
            ? 3
            : window.innerWidth >= 768
            ? 2
            : 1;
        const offset = direction === "up" ? -cols : cols;
        newIndex = selectedIndex + offset;
        if (newIndex < 0 || newIndex >= filteredAndSortedFollowers.length)
          return;
      }

      setSelectedIndex(newIndex);
      setSelectedFollower(filteredAndSortedFollowers[newIndex]);
    };

    const handleKeyDown = (event) => {
      if (
        event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA"
      )
        return;

      const keyActions = {
        1: () => handleSort("total"),
        2: () => handleSort("friends"),
        3: () => handleSort("influence"),
        4: () => handleSort("chirpiness"),
        c: handleClearFilters,
        C: handleClearFilters,
        Escape: () => {
          setSelectedFollower(null);
          setSelectedIndex(-1);
        },
        ArrowRight: () => navigateFollower("next"),
        ArrowLeft: () => navigateFollower("prev"),
        ArrowUp: () => navigateFollower("up"),
        ArrowDown: () => navigateFollower("down"),
        Enter: () => selectedFollower && handleRemove(selectedFollower.uid),
        " ": () => selectedFollower && handleRemove(selectedFollower.uid),
      };

      if (keyActions[event.key]) {
        event.preventDefault();
        keyActions[event.key]();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    selectedFollower,
    selectedIndex,
    filteredAndSortedFollowers,
    handleSort,
    handleClearFilters,
    handleRemove,
  ]);

  if (loading)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg text-red-600">Error: {error}</div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Twubric</h1>
          <p className="text-gray-600">Manage your Twitter followers</p>
        </header>

        <div className="mb-8 space-y-4 lg:space-y-0 lg:flex lg:items-center lg:justify-between">
          <SortToolbar sortConfig={sortConfig} onSort={handleSort} />
          <div className="flex items-center gap-4">
            <DateFilter
              dateRange={dateRange}
              onDateRangeChange={handleDateRangeChange}
              onClear={handleClearFilters}
            />
            <KeyboardShortcuts />
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing {filteredAndSortedFollowers.length} of {followers.length}{" "}
            followers
          </p>
        </div>

        {filteredAndSortedFollowers.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No followers found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedFollowers.map((follower, index) => (
              <FollowerCard
                key={follower.uid}
                follower={follower}
                onRemove={handleRemove}
                isSelected={selectedIndex === index}
                onSelect={() => handleSelectFollower(follower)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
