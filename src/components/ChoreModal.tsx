import { useState, useEffect } from 'react';
import type { Chore, TeamMember } from '../types';
import styles from './ChoreModal.module.css';

interface ChoreModalProps {
  isOpen: boolean;
  chore: Chore | null;
  teamMembers: TeamMember[];
  onSave: (chore: Chore) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
  defaultDate?: string;
}

export function ChoreModal({
  isOpen,
  chore,
  teamMembers,
  onSave,
  onDelete,
  onClose,
  defaultDate,
}: ChoreModalProps) {
  const [title, setTitle] = useState('');
  const [assigneeId, setAssigneeId] = useState<string | null>(null);
  const [date, setDate] = useState('');
  const [recurrence, setRecurrence] = useState<Chore['recurrence']>('none');

  useEffect(() => {
    if (chore) {
      setTitle(chore.title);
      setAssigneeId(chore.assigneeId);
      setDate(chore.date);
      setRecurrence(chore.recurrence);
    } else {
      setTitle('');
      setAssigneeId(null);
      setDate(defaultDate || new Date().toISOString().split('T')[0]);
      setRecurrence('none');
    }
  }, [chore, defaultDate, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && date) {
      onSave({
        id: chore?.id || crypto.randomUUID(),
        title: title.trim(),
        assigneeId,
        date,
        recurrence,
      });
      onClose();
    }
  };

  const handleDelete = () => {
    if (chore && window.confirm('Are you sure you want to delete this chore?')) {
      onDelete(chore.id);
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>{chore ? 'Edit Chore' : 'New Chore'}</h2>
          <button className={styles.closeButton} onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter chore title"
              required
              autoFocus
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="assignee">Assignee</label>
            <select
              id="assignee"
              value={assigneeId || ''}
              onChange={(e) => setAssigneeId(e.target.value || null)}
            >
              <option value="">Unassigned</option>
              {teamMembers.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="recurrence">Recurrence</label>
            <select
              id="recurrence"
              value={recurrence}
              onChange={(e) => setRecurrence(e.target.value as Chore['recurrence'])}
            >
              <option value="none">Does not repeat</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          <div className={styles.actions}>
            {chore && (
              <button type="button" className={styles.deleteButton} onClick={handleDelete}>
                Delete
              </button>
            )}
            <div className={styles.rightActions}>
              <button type="button" className={styles.cancelButton} onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className={styles.saveButton}>
                {chore ? 'Save' : 'Create'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
