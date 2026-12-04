import Badge from '@/shared/ui/Badge';
import { ROLE_LABELS } from '../model/permissions';
import type { Role } from '../model/types';

const TONES = { guest: 'neutral', user: 'neutral', moderator: 'warning', admin: 'accent' } as const;

function RoleBadge({ role }: { role: Role }) {
  return <Badge tone={TONES[role]}>{ROLE_LABELS[role]}</Badge>;
}

export default RoleBadge;
