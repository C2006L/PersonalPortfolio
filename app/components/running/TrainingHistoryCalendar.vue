<script setup lang="ts">
const props = defineProps<{
  year: number
  month: number
  activeDates: string[]
  selectedDate?: string
}>()
const emit = defineEmits<{ select: [date: string] }>()

const weekdays = ['一', '二', '三', '四', '五', '六', '日']
const weeks = computed(() => {
  const prefix = `${props.year}-${String(props.month).padStart(2, '0')}-`
  const recordedDates = new Set(props.activeDates)
  const leadingDays = (new Date(Date.UTC(props.year, props.month - 1, 1)).getUTCDay() + 6) % 7
  const daysInMonth = new Date(Date.UTC(props.year, props.month, 0)).getUTCDate()
  const weekCount = Math.ceil((leadingDays + daysInMonth) / 7)
  return Array.from({ length: weekCount }, (_, week) => weekdays.map((_, weekday) => {
    const day = week * 7 + weekday - leadingDays + 1
    if (day < 1 || day > daysInMonth) return null
    const date = prefix + String(day).padStart(2, '0')
    return { day, date, recorded: recordedDates.has(date) }
  }))
})
</script>

<template>
  <table class="history-calendar">
    <caption class="calendar-caption">{{ year }} 年 {{ month }} 月训练日历</caption>
    <thead>
      <tr><th v-for="day in weekdays" :key="day" scope="col">{{ day }}</th></tr>
    </thead>
    <tbody>
      <tr v-for="(week, index) in weeks" :key="index">
        <td v-for="(cell, column) in week" :key="column">
          <button v-if="cell?.recorded" type="button" class="recorded-day"
            :aria-label="`${year} 年 ${month} 月 ${cell.day} 日，有跑步记录`"
            :aria-pressed="cell.date === selectedDate" @click="emit('select', cell.date)">
            <time :datetime="cell.date">{{ cell.day }}</time>
          </button>
          <time v-else-if="cell" :datetime="cell.date">{{ cell.day }}</time>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.history-calendar { width: 100%; margin-block: .8rem .52rem; table-layout: fixed; border-collapse: collapse; text-align: center; }
.history-calendar th { color: var(--running-muted); font-size: .8rem; font-weight: 700; }
.history-calendar :is(th, td) { padding: .23rem .02rem; border-bottom: 1px solid var(--running-rule); }
.history-calendar td { height: 2.7rem; }
.history-calendar time { display: inline-flex; align-items: center; font: 600 .93rem/1 var(--running-display); }
.recorded-day { display: inline-grid; place-items: center; width: min(100%, 2.95rem); min-height: 2.35rem; padding: 0; border: 1px solid transparent; background: none; color: var(--running-red); cursor: pointer; }
.recorded-day time { display: grid; place-items: center; min-width: 1.5rem; min-height: 1.5rem; padding-inline: .15rem; background: var(--running-red); color: #fff; }
.recorded-day:hover, .recorded-day[aria-pressed="true"] { border-color: var(--running-red); }
.recorded-day:focus-visible { outline: 2px solid var(--running-red); outline-offset: -2px; }
.calendar-caption { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
</style>
