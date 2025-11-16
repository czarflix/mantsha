import { useState, useEffect } from 'react';

// This function gets an item from localStorage and parses it as JSON
function getStorageValue(key, defaultValue) {
  const saved = localStorage.getItem(key);
  try {
    const initial = JSON.parse(saved);
    return initial || defaultValue;
  } catch (e) {
    // If parsing fails (e.g., not valid JSON), return default
    return defaultValue;
  }
}

export const useLocalStorage = (key, defaultValue) => {
  const [value, setValue] = useState(() => {
    return getStorageValue(key, defaultValue);
  });

  // This effect runs whenever 'value' changes
  useEffect(() => {
    // Save the new value to localStorage as a string
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};
