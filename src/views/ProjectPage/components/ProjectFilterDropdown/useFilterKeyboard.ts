import { KeyboardEvent, useEffect, useState } from 'react';

export default function useFilterKeyboard(selectedIndex: number) {
  const [menu, setMenu] = useState<HTMLUListElement | null>(null);

  useEffect(
    function focusSelectedOption() {
      if (!menu) return;
      const items = menu.querySelectorAll('button');
      (items[selectedIndex] ?? items[0]).focus();
    },
    [menu, selectedIndex],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const trigger = event.currentTarget.querySelector('button');
    if (!trigger) return;

    if (!menu) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        trigger.click();
      }
      return;
    }

    if (event.key === 'Escape' || event.key === 'Tab') {
      trigger.click();
      trigger.focus();
      return;
    }

    const items = Array.from(menu.querySelectorAll('button'));
    const index = items.findIndex((item) => item === event.target);
    const nextIndex: Record<string, number> = {
      ArrowDown: (index + 1) % items.length,
      ArrowUp: (index + items.length - 1) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    if (!(event.key in nextIndex)) return;
    event.preventDefault();
    items[nextIndex[event.key]].focus();
  };

  return { isOpen: menu !== null, setMenu, handleKeyDown };
}
