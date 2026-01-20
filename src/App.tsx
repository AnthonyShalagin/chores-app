import { useState, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { TeamMember, Chore } from './types';
import { Sidebar } from './components/Sidebar';
import { Calendar } from './components/Calendar';
import { ChoreModal } from './components/ChoreModal';
import './App.css';

function App() {
  const [teamMembers, setTeamMembers] = useLocalStorage<TeamMember[]>('office-chores-team', []);
  const [chores, setChores] = useLocalStorage<Chore[]>('office-chores-chores', []);
  const [currentDate, setCurrentDate] = useState(new Date());

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingChore, setEditingChore] = useState<Chore | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | undefined>();

  const handleAddMember = useCallback((member: TeamMember) => {
    setTeamMembers(prev => [...prev, member]);
  }, [setTeamMembers]);

  const handleRemoveMember = useCallback((id: string) => {
    setTeamMembers(prev => prev.filter(m => m.id !== id));
    // Unassign chores from removed member
    setChores(prev => prev.map(chore =>
      chore.assigneeId === id ? { ...chore, assigneeId: null } : chore
    ));
  }, [setTeamMembers, setChores]);

  const handleAddChore = useCallback(() => {
    setEditingChore(null);
    setSelectedDate(undefined);
    setIsModalOpen(true);
  }, []);

  const handleSelectSlot = useCallback((date: Date) => {
    setEditingChore(null);
    setSelectedDate(date.toISOString().split('T')[0]);
    setIsModalOpen(true);
  }, []);

  const handleSelectEvent = useCallback((choreId: string) => {
    const chore = chores.find(c => c.id === choreId);
    if (chore) {
      setEditingChore(chore);
      setSelectedDate(undefined);
      setIsModalOpen(true);
    }
  }, [chores]);

  const handleSaveChore = useCallback((chore: Chore) => {
    setChores(prev => {
      const existing = prev.find(c => c.id === chore.id);
      if (existing) {
        return prev.map(c => c.id === chore.id ? chore : c);
      }
      return [...prev, chore];
    });
  }, [setChores]);

  const handleDeleteChore = useCallback((id: string) => {
    setChores(prev => prev.filter(c => c.id !== id));
  }, [setChores]);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingChore(null);
    setSelectedDate(undefined);
  }, []);

  return (
    <div className="app">
      <Sidebar
        teamMembers={teamMembers}
        onAddMember={handleAddMember}
        onRemoveMember={handleRemoveMember}
        onAddChore={handleAddChore}
      />
      <main className="main-content">
        <Calendar
          chores={chores}
          teamMembers={teamMembers}
          onSelectEvent={handleSelectEvent}
          onSelectSlot={handleSelectSlot}
          currentDate={currentDate}
          onNavigate={setCurrentDate}
        />
      </main>
      <ChoreModal
        isOpen={isModalOpen}
        chore={editingChore}
        teamMembers={teamMembers}
        onSave={handleSaveChore}
        onDelete={handleDeleteChore}
        onClose={handleCloseModal}
        defaultDate={selectedDate}
      />
    </div>
  );
}

export default App;
