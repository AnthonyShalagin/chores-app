import { useMemo, useCallback } from 'react';
import { Calendar as BigCalendar, dateFnsLocalizer } from 'react-big-calendar';
import type { SlotInfo } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay, startOfMonth, endOfMonth, addMonths, subMonths } from 'date-fns';
import { enUS } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import type { Chore, TeamMember, CalendarEvent } from '../types';
import { generateRecurringEvents } from '../utils/recurrence';
import styles from './Calendar.module.css';

const locales = { 'en-US': enUS };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

interface CalendarProps {
  chores: Chore[];
  teamMembers: TeamMember[];
  onSelectEvent: (choreId: string) => void;
  onSelectSlot: (date: Date) => void;
  currentDate: Date;
  onNavigate: (date: Date) => void;
}

export function Calendar({
  chores,
  teamMembers,
  onSelectEvent,
  onSelectSlot,
  currentDate,
  onNavigate,
}: CalendarProps) {
  const events = useMemo(() => {
    const rangeStart = subMonths(startOfMonth(currentDate), 1);
    const rangeEnd = addMonths(endOfMonth(currentDate), 1);
    return generateRecurringEvents(chores, teamMembers, rangeStart, rangeEnd);
  }, [chores, teamMembers, currentDate]);

  const handleSelectEvent = useCallback(
    (event: CalendarEvent) => {
      onSelectEvent(event.resource.choreId);
    },
    [onSelectEvent]
  );

  const handleSelectSlot = useCallback(
    (slotInfo: SlotInfo) => {
      onSelectSlot(slotInfo.start);
    },
    [onSelectSlot]
  );

  const eventStyleGetter = useCallback((event: CalendarEvent) => {
    return {
      style: {
        backgroundColor: event.resource.color,
        borderRadius: '4px',
        border: 'none',
        color: 'white',
        fontSize: '12px',
        padding: '2px 6px',
      },
    };
  }, []);

  return (
    <div className={styles.container}>
      <BigCalendar<CalendarEvent>
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: '100%' }}
        views={['month']}
        defaultView="month"
        date={currentDate}
        onNavigate={onNavigate}
        selectable
        onSelectEvent={handleSelectEvent}
        onSelectSlot={handleSelectSlot}
        eventPropGetter={eventStyleGetter}
        popup
      />
    </div>
  );
}
