export interface TeamMember {
  id: string;
  name: string;
  color: string;
}

export interface Chore {
  id: string;
  title: string;
  assigneeId: string | null;
  date: string; // ISO date string (YYYY-MM-DD)
  recurrence: 'none' | 'daily' | 'weekly' | 'monthly';
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: {
    choreId: string;
    assigneeId: string | null;
    color: string;
  };
}
