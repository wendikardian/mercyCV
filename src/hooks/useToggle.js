import { useState, useCallback } from 'react';

/**
 * Custom hook to manage boolean toggle states
 * Perfect for modals, dropdowns, mobile menus, etc.
 */
export const useToggle = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);

  const toggle = useCallback(() => setIsOpen(prev => !prev), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return { isOpen, toggle, open, close, setIsOpen };
};

export default useToggle;
