import { SelectV2 } from '@sopt-makers/ui';
import { useCallback, useRef, useState } from 'react';
import * as S from './style';
import useFilterKeyboard from './useFilterKeyboard';

const MAX_VISIBLE_OPTIONS = 9;

function getVisibleOptions(trigger: HTMLElement, menu: HTMLUListElement) {
  const { top, bottom } = trigger.getBoundingClientRect();
  const menuPadding = menu.offsetTop;
  const availableHeight = Math.max(top, window.innerHeight - bottom) - S.MENU_OFFSET - menuPadding;
  const items = Array.from(menu.querySelectorAll('li')).slice(0, MAX_VISIBLE_OPTIONS);
  const visible = items.filter((item) => item.offsetTop + item.offsetHeight <= availableHeight);
  return Math.max(1, visible.length);
}

interface ProjectFilterDropdownProps<T extends string> {
  baseLabel: string;
  baseValue: T;
  options: T[];
  getLabel: (value: T) => string;
  selectedValue: T;
  onSelect: (value: T) => void;
  alignEnd?: boolean;
}

export default function ProjectFilterDropdown<T extends string>({
  baseLabel,
  baseValue,
  options,
  getLabel,
  selectedValue,
  onSelect,
  alignEnd = false,
}: ProjectFilterDropdownProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isOpen, setMenu, handleKeyDown } = useFilterKeyboard(options.indexOf(selectedValue));
  const [visibleOptions, setVisibleOptions] = useState(MAX_VISIBLE_OPTIONS);
  const isFiltered = selectedValue !== baseValue;

  const attachMenu = useCallback(
    (menu: HTMLUListElement | null) => {
      setMenu(menu);
      if (menu && containerRef.current) {
        setVisibleOptions(getVisibleOptions(containerRef.current, menu));
      }
    },
    [setMenu],
  );

  return (
    <S.Container ref={containerRef} onKeyDown={handleKeyDown}>
      <SelectV2.Root type="text" visibleOptions={visibleOptions}>
        <SelectV2.Trigger>
          <S.TriggerContent $alignEnd={alignEnd} data-open={isOpen}>
            <S.Label data-filtered={isFiltered}>
              {isFiltered ? getLabel(selectedValue) : baseLabel}
            </S.Label>
            <S.Chevron aria-hidden />
          </S.TriggerContent>
        </SelectV2.Trigger>
        <S.Menu $alignEnd={alignEnd}>
          <li role="presentation">
            <S.Options
              ref={attachMenu}
              aria-label={baseLabel}
              onClick={() =>
                containerRef.current?.querySelector('button')?.focus({ preventScroll: true })
              }
            >
              {options.map((option) => (
                <S.Item
                  key={option}
                  option={{ value: option, label: getLabel(option) }}
                  onClick={() => option !== selectedValue && onSelect(option)}
                />
              ))}
            </S.Options>
          </li>
        </S.Menu>
      </SelectV2.Root>
    </S.Container>
  );
}
