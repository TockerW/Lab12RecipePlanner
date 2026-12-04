import { useEffect, useRef, useState } from 'react';
import FormField from '@/shared/ui/FormField';
import { Input, Select } from '@/shared/ui/Input';
import { SORT_OPTIONS } from '../model/sort';
import type { RecipeSortId } from '../model/sort';
import './RecipeFilters.scss';

const SEARCH_DEBOUNCE_MS = 350;

interface RecipeFiltersProps {
  q: string;
  tag: string;
  sort: RecipeSortId;
  tags: string[];
  onQueryChange: (value: string) => void;
  onTagChange: (value: string) => void;
  onSortChange: (value: RecipeSortId) => void;
}

function RecipeFilters({
  q,
  tag,
  sort,
  tags,
  onQueryChange,
  onTagChange,
  onSortChange,
}: RecipeFiltersProps) {
  // Локальний draft: URL оновлюється з debounce, а поле лишається чуйним.
  const [draft, setDraft] = useState(q);
  const [previousQ, setPreviousQ] = useState(q);
  const timerRef = useRef<number | undefined>(undefined);

  // Cleanup: скасовує відкладене оновлення URL, якщо користувач пішов зі сторінки.
  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  // Зовнішня зміна URL (кнопка «Назад») синхронізує поле пошуку.
  if (q !== previousQ) {
    setPreviousQ(q);
    setDraft(q);
  }

  const handleSearchChange = (value: string) => {
    setDraft(value);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => onQueryChange(value.trim()), SEARCH_DEBOUNCE_MS);
  };

  return (
    <div className="recipe-filters">
      <FormField label="Пошук" htmlFor="recipe-search">
        <Input
          id="recipe-search"
          type="search"
          placeholder="Наприклад, pizza"
          value={draft}
          onChange={(event) => handleSearchChange(event.target.value)}
        />
      </FormField>

      <FormField
        label="Тег"
        htmlFor="recipe-tag"
        hint={q ? 'Під час пошуку тег не застосовується (обмеження API).' : undefined}
      >
        <Select
          id="recipe-tag"
          value={tag}
          disabled={Boolean(q)}
          onChange={(event) => onTagChange(event.target.value)}
        >
          <option value="">Усі теги</option>
          {tags.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>
      </FormField>

      <FormField label="Сортування" htmlFor="recipe-sort">
        <Select
          id="recipe-sort"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as RecipeSortId)}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </Select>
      </FormField>
    </div>
  );
}

export default RecipeFilters;
