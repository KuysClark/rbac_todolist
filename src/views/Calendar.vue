<template>
  <FullCalendar :options="calendarOptions" />
</template>

<script>
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'

export default {
  components: { FullCalendar },
  data() {
    return {
      calendarOptions: {
        plugins: [dayGridPlugin, interactionPlugin],
        initialView: 'dayGridMonth',
        events: [
          { title: 'Meeting', date: '2026-04-29' },
          { title: 'Birthday', date: '2026-04-30' },
          { title: 'Todo Deadline', date: '2026-05-01' }
        ],
        dateClick: this.handleDateClick, // Pag-click sa date
        eventClick: this.handleEventClick // Pag-click sa event
      }
    }
  },
  methods: {
    handleDateClick(arg) {
      alert('Date clicked: ' + arg.dateStr)
    },
    handleEventClick(arg) {
      alert('Event clicked: ' + arg.event.title)
    }
  }
}
</script>