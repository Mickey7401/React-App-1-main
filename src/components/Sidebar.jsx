import { useState, useCallback } from "react";

/**
 * Renders an array of strings passed in that can be filtered and added to as an
 * unordered list.
 */
export default function Sidebar({ initialMenuItems }) {
  // TODO 2: maintain menu items in state
  const [menuItems, setMenuItems] = useState(initialMenuItems);

  const [newMenuItem, setNewMenuItem] = useState("");
  const [filter, setFilter] = useState("");

  // TODO 4: filter (case-insensitive regex)
  const filteredMenuItems = menuItems.filter((item) => {
    if (!filter.trim()) return true;
    try {
      const regex = new RegExp(filter, "i");
      return regex.test(item);
    } catch {
      // If user types an invalid regex like "[" just show all
      return true;
    }
  });

  // TODO 3: add item callback
  const addMenuItem = useCallback(() => {
    const text = newMenuItem.trim();
    if (!text) return;

    setMenuItems((prev) => [...prev, text]); // adds to end
    setNewMenuItem("");
  }, [newMenuItem]);

  return (
    <div>
      {/* New item input */}
      <input
        type="text"
        id="newMenuItemValue"
        value={newMenuItem}
        onChange={(event) => setNewMenuItem(event.target.value)}
      />

      <br />

      <button onClick={addMenuItem}>Add Item</button>

      <br />

      {/* Filter input */}
      <input
        id="filter"
        type="text"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
        placeholder="Filter by..."
      />

      {/* TODO 1: render list */}
      <ul>
        {filteredMenuItems.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </div>
  );
}