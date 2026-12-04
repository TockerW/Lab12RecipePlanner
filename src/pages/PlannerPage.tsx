import { useState } from 'react';
import PlannerBoard from '@/features/planner/components/PlannerBoard';
import { usePlanner } from '@/features/planner/hooks/usePlanner';
import { useUiStore } from '@/shared/store/uiStore';
import { Button, ButtonLink } from '@/shared/ui/Button';
import ConfirmDialog from '@/shared/ui/ConfirmDialog';
import EmptyState from '@/shared/ui/EmptyState';
import PageHeader from '@/shared/ui/PageHeader';
import './PlannerPage.scss';

function PlannerPage() {
  const { entries, removeEntry, clearPlan } = usePlanner();
  const showToast = useUiStore((state) => state.showToast);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleClear = () => {
    clearPlan();
    setIsConfirmOpen(false);
    showToast('План харчування очищено.', 'info');
  };

  return (
    <section className="planner-page">
      <PageHeader
        title="План харчування"
        subtitle={`Запланованих страв: ${entries.length}`}
        actions={
          entries.length > 0 ? (
            <Button variant="danger" onClick={() => setIsConfirmOpen(true)}>
              Очистити план
            </Button>
          ) : undefined
        }
      />

      {entries.length === 0 ? (
        <EmptyState
          title="План порожній."
          hint="Додавайте страви кнопкою «+ У план» на картці рецепта."
          action={<ButtonLink variant="primary" to="/recipes">Обрати рецепти</ButtonLink>}
        />
      ) : (
        <PlannerBoard entries={entries} onRemove={removeEntry} />
      )}

      <ConfirmDialog
        open={isConfirmOpen}
        title="Очистити план?"
        message="Усі заплановані страви буде видалено."
        confirmLabel="Так, очистити"
        onConfirm={handleClear}
        onClose={() => setIsConfirmOpen(false)}
      />
    </section>
  );
}

export default PlannerPage;
