import { addDays, addWeeks, addMonths, parseISO, isWithinInterval, startOfDay } from 'date-fns';
import type { Chore, CalendarEvent, TeamMember } from '../types';

export function generateRecurringEvents(
  chores: Chore[],
  teamMembers: TeamMember[],
  rangeStart: Date,
  rangeEnd: Date
): CalendarEvent[] {
  const events: CalendarEvent[] = [];

  for (const chore of chores) {
    const choreDate = parseISO(chore.date);
    const assignee = teamMembers.find(m => m.id === chore.assigneeId);
    const color = assignee?.color || '#888888';

    if (chore.recurrence === 'none') {
      // Single occurrence
      if (isWithinInterval(choreDate, { start: rangeStart, end: rangeEnd })) {
        events.push(createEvent(chore, choreDate, color));
      }
    } else {
      // Recurring - generate instances within range
      let currentDate = startOfDay(choreDate);
      const maxIterations = 365; // Prevent infinite loops
      let iterations = 0;

      while (currentDate <= rangeEnd && iterations < maxIterations) {
        if (currentDate >= rangeStart) {
          events.push(createEvent(chore, currentDate, color, iterations));
        }

        switch (chore.recurrence) {
          case 'daily':
            currentDate = addDays(currentDate, 1);
            break;
          case 'weekly':
            currentDate = addWeeks(currentDate, 1);
            break;
          case 'monthly':
            currentDate = addMonths(currentDate, 1);
            break;
        }
        iterations++;
      }
    }
  }

  return events;
}

function createEvent(chore: Chore, date: Date, color: string, instanceIndex?: number): CalendarEvent {
  const eventId = instanceIndex !== undefined
    ? `${chore.id}-${instanceIndex}`
    : chore.id;

  return {
    id: eventId,
    title: chore.title,
    start: date,
    end: date,
    resource: {
      choreId: chore.id,
      assigneeId: chore.assigneeId,
      color,
    },
  };
}
