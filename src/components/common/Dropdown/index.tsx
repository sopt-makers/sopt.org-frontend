import {
  Dispatch,
  HTMLAttributes,
  KeyboardEvent,
  ReactNode,
  RefObject,
  SetStateAction,
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';

interface DropdownContextValue {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  selectedValue: string;
  select: (value: string) => void;
  triggerRef: RefObject<HTMLButtonElement>;
  menuId: string;
}

const DropdownContext = createContext<DropdownContextValue | null>(null);

function useDropdownContext() {
  const context = useContext(DropdownContext);
  if (!context) throw new Error('Dropdown 컴포넌트는 Dropdown.Container 내부에서 사용해주세요.');
  return context;
}

const getOptions = (menu: HTMLElement | null) =>
  Array.from(menu?.querySelectorAll<HTMLElement>('[role="option"]') ?? []);

interface DropdownContainerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  selectedValue: string;
  onSelect: (value: string) => void;
  children: ReactNode;
}

function Container({ selectedValue, onSelect, children, ...props }: DropdownContainerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handleMouseDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setIsOpen(false);
    };

    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [isOpen]);

  const select = (value: string) => {
    onSelect(value);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <DropdownContext.Provider
      value={{ isOpen, setIsOpen, selectedValue, select, triggerRef, menuId }}
    >
      <div ref={containerRef} {...props}>
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

interface DropdownTriggerProps {
  children: ReactNode;
  className?: string;
}

function Trigger({ children, className }: DropdownTriggerProps) {
  const { isOpen, setIsOpen, triggerRef, menuId } = useDropdownContext();

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setIsOpen(true);
    }
  };

  return (
    <button
      ref={triggerRef}
      type="button"
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      aria-controls={isOpen ? menuId : undefined}
      data-open={isOpen}
      className={className}
      onClick={() => setIsOpen((prev) => !prev)}
      onKeyDown={handleKeyDown}
    >
      {children}
    </button>
  );
}

interface DropdownMenuProps {
  children: ReactNode;
  className?: string;
}

function Menu({ children, className }: DropdownMenuProps) {
  const { isOpen, setIsOpen, triggerRef, menuId } = useDropdownContext();
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const options = getOptions(menuRef.current);
    const selected = options.find((option) => option.getAttribute('aria-selected') === 'true');
    (selected ?? options[0])?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const options = getOptions(menuRef.current);
    const currentIndex = options.indexOf(document.activeElement as HTMLElement);

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        options[(currentIndex + 1) % options.length]?.focus();
        break;
      case 'ArrowUp':
        e.preventDefault();
        options[(currentIndex - 1 + options.length) % options.length]?.focus();
        break;
      case 'Home':
        e.preventDefault();
        options[0]?.focus();
        break;
      case 'End':
        e.preventDefault();
        options[options.length - 1]?.focus();
        break;
      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        break;
      case 'Tab':
        setIsOpen(false);
        break;
    }
  };

  return (
    <ul ref={menuRef} id={menuId} role="listbox" className={className} onKeyDown={handleKeyDown}>
      {children}
    </ul>
  );
}

interface DropdownItemProps {
  value: string;
  children: ReactNode;
  className?: string;
}

function Item({ value, children, className }: DropdownItemProps) {
  const { selectedValue, select } = useDropdownContext();

  const handleKeyDown = (e: KeyboardEvent<HTMLLIElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      select(value);
    }
  };

  return (
    <li
      role="option"
      aria-selected={selectedValue === value}
      tabIndex={-1}
      className={className}
      onClick={() => select(value)}
      onKeyDown={handleKeyDown}
    >
      {children}
    </li>
  );
}

const Dropdown = { Container, Trigger, Menu, Item };
export default Dropdown;
