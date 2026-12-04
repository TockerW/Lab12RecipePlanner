import { Button } from './Button';
import './Pagination.scss';

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

function Pagination({ page, totalPages, onChange }: PaginationProps) {
  return (
    <nav className="pagination" aria-label="Пагінація">
      <Button onClick={() => onChange(page - 1)} disabled={page <= 1}>
        ← Назад
      </Button>
      <span className="pagination__position">
        Сторінка {page} з {Math.max(1, totalPages)}
      </span>
      <Button onClick={() => onChange(page + 1)} disabled={page >= totalPages}>
        Далі →
      </Button>
    </nav>
  );
}

export default Pagination;
