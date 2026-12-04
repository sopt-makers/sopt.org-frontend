import * as S from './style';

interface ProjectFilterDropdownProps<T extends string> {
  baseLabel: string;
  baseValue: T;
  options: T[];
  getLabel: (value: T) => string;
  selectedValue: T;
  onSelect: (value: T) => void;
  mainColor: string;
}

export default function ProjectFilterDropdown<T extends string>({
  baseLabel,
  baseValue,
  options,
  getLabel,
  selectedValue,
  onSelect,
  mainColor,
}: ProjectFilterDropdownProps<T>) {
  const isFiltered = selectedValue !== baseValue;

  return (
    <S.Container selectedValue={selectedValue} onSelect={(value) => onSelect(value as T)}>
      <S.Trigger data-filtered={isFiltered}>
        <S.Label $color={isFiltered ? mainColor : undefined}>
          {isFiltered ? getLabel(selectedValue) : baseLabel}
        </S.Label>
        <S.ChevronIcon aria-hidden />
      </S.Trigger>
      <S.Menu>
        {options.map((option) => (
          <S.Item key={option} value={option}>
            {getLabel(option)}
          </S.Item>
        ))}
      </S.Menu>
    </S.Container>
  );
}
