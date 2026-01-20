import type { TeamMember } from '../types';
import { TeamManager } from './TeamManager';
import styles from './Sidebar.module.css';

interface SidebarProps {
  teamMembers: TeamMember[];
  onAddMember: (member: TeamMember) => void;
  onRemoveMember: (id: string) => void;
  onAddChore: () => void;
}

export function Sidebar({
  teamMembers,
  onAddMember,
  onRemoveMember,
  onAddChore,
}: SidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h1>Office Chores</h1>
      </div>

      <button className={styles.addChoreButton} onClick={onAddChore}>
        + Add Chore
      </button>

      <TeamManager
        members={teamMembers}
        onAddMember={onAddMember}
        onRemoveMember={onRemoveMember}
      />
    </aside>
  );
}
