import { useState } from 'react';
import type { TeamMember } from '../types';
import styles from './TeamManager.module.css';

const PRESET_COLORS = [
  '#4A90D9', '#50C878', '#FF6B6B', '#FFB347',
  '#9B59B6', '#1ABC9C', '#E74C3C', '#3498DB',
];

interface TeamManagerProps {
  members: TeamMember[];
  onAddMember: (member: TeamMember) => void;
  onRemoveMember: (id: string) => void;
}

export function TeamManager({ members, onAddMember, onRemoveMember }: TeamManagerProps) {
  const [name, setName] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const getNextColor = () => {
    const usedColors = new Set(members.map(m => m.color));
    return PRESET_COLORS.find(c => !usedColors.has(c)) || PRESET_COLORS[members.length % PRESET_COLORS.length];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAddMember({
        id: crypto.randomUUID(),
        name: name.trim(),
        color: getNextColor(),
      });
      setName('');
      setIsAdding(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>Team Members</h3>
        {!isAdding && (
          <button className={styles.addButton} onClick={() => setIsAdding(true)}>
            + Add
          </button>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            autoFocus
            className={styles.input}
          />
          <div className={styles.formActions}>
            <button type="submit" className={styles.saveButton}>Save</button>
            <button type="button" onClick={() => setIsAdding(false)} className={styles.cancelButton}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <ul className={styles.memberList}>
        {members.map((member) => (
          <li key={member.id} className={styles.memberItem}>
            <span
              className={styles.colorDot}
              style={{ backgroundColor: member.color }}
            />
            <span className={styles.memberName}>{member.name}</span>
            <button
              className={styles.removeButton}
              onClick={() => onRemoveMember(member.id)}
              title="Remove member"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      {members.length === 0 && !isAdding && (
        <p className={styles.emptyMessage}>No team members yet</p>
      )}
    </div>
  );
}
