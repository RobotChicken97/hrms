<template>
	<div class="flex flex-col w-full gap-5">
		<div class="text-lg font-bold hrms-text">{{ __("Attendance Calendar") }}</div>

		<div class="surface-card flex flex-col gap-6 rounded-[1.5rem] px-3.5 py-6" :aria-busy="!calendarEvents">
			<!-- Month Change -->
			<div class="flex flex-row justify-between items-center px-4">
				<Button
					icon="chevron-left"
					:label="__('Previous month')"
					variant="ghost"
					class="hrms-text-muted"
					@click="firstOfMonth = firstOfMonth.subtract(1, 'M')"
				/>
				<span class="text-lg font-bold hrms-text">
					{{ firstOfMonth.format("MMMM") }} {{ firstOfMonth.format("YYYY") }}
				</span>
				<Button
					icon="chevron-right"
					:label="__('Next month')"
					variant="ghost"
					class="hrms-text-muted"
					@click="firstOfMonth = firstOfMonth.add(1, 'M')"
				/>
			</div>

			<!-- Calendar -->
			<div class="grid grid-cols-7 gap-y-3">
				<div
					v-for="day in DAYS"
					class="flex justify-center text-sm font-medium leading-6 hrms-text-muted"
				>
					{{ day }}
				</div>
				<div v-for="_ in firstOfMonth.get('d')" />
				<div v-for="index in firstOfMonth.endOf('M').get('D')">
					<div
						class="h-8 w-8 flex rounded-full mx-auto"
						:class="colorMap[getEventOnDate(index)]"
					>
						<span
							class="text-sm font-medium m-auto"
							:class="colorMap[getEventOnDate(index)] ? 'text-[color:var(--hrms-text-on-light)]' : 'hrms-text'"
							aria-hidden="true"
						>
							{{ index }}
						</span>
						<span class="sr-only">{{ getDateLabel(index) }}</span>
					</div>
				</div>
			</div>

			<hr class="hrms-border" />

			<!-- Summary -->
			<div class="grid grid-cols-3 gap-3 mx-2">
				<div v-for="status in summaryStatuses" class="flex flex-col gap-1">
					<div class="flex flex-row gap-1 items-center">
						<span class="rounded-full h-3 w-3 shrink-0" :class="colorMap[status]" />
						<span class="text-sm font-medium leading-5 hrms-text-muted"> {{ __(status) }} </span>
					</div>
					<span class="text-base font-semibold leading-6 mx-auto hrms-text">
						{{ calendarEvents ? summary[status] || 0 : "" }}
					</span>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { computed, inject, onUnmounted, ref, shallowRef, watch } from "vue"
import { createResource } from "frappe-ui"
import { liveResources } from "@/socket"

const dayjs = inject("$dayjs")
const __ = inject("$translate")
const firstOfMonth = ref(dayjs().date(1).startOf("D"))
const selectedMonth = shallowRef(null)
const refreshKey = "hrms:attendance_calendar_events"
const calendarEvents = computed(() => selectedMonth.value?.data)

const colorMap = {
	Present: "bg-green-300",
	"Work From Home": "bg-green-300",
	"Half Day": "bg-yellow-200",
	Absent: "bg-red-200",
	"On Leave": "bg-blue-300",
	Holiday: "bg-gray-300",
}

// __("Present"), __("Half Day"), __("Absent"), __("On Leave"), __("Work From Home"), __("Holiday")
const summaryStatuses = ["Present", "Half Day", "Absent", "On Leave", "Holiday"]

const summary = computed(() => {
	const summary = {}

	for (const status of Object.values(calendarEvents.value || {})) {
		let updatedStatus = status === "Work From Home" ? "Present" : status
		if (updatedStatus in summary) {
			summary[updatedStatus] += 1
		} else {
			summary[updatedStatus] = 1
		}
	}

	return summary
})

const getEventOnDate = (date) => {
	return calendarEvents.value?.[firstOfMonth.value.date(date).format("YYYY-MM-DD")]
}

function getDateLabel(day) {
	const date = firstOfMonth.value.date(day).format("D MMMM")
	const status = getEventOnDate(day)
	return status ? __("{0}, {1}", [date, __(status)]) : date
}

const getFirstLetter = (s) => Array.from(s.trim())[0] // Unicode

const DAYS = [
	getFirstLetter(__("Sunday")),
	getFirstLetter(__("Monday")),
	getFirstLetter(__("Tuesday")),
	getFirstLetter(__("Wednesday")),
	getFirstLetter(__("Thursday")),
	getFirstLetter(__("Friday")),
	getFirstLetter(__("Saturday")),
]

watch(
	firstOfMonth,
	(month) => {
		const fromDate = month.format("YYYY-MM-DD")
		// Only the selected month's resource can supply dates or counts to the calendar.
		const resource = createResource({
			url: "hrms.api.get_attendance_calendar_events",
			params: { from_date: fromDate, to_date: month.endOf("M").format("YYYY-MM-DD") },
		})
		selectedMonth.value = resource
		liveResources[refreshKey] = resource
		resource.fetch()
	},
	{ immediate: true }
)
onUnmounted(() => {
	if (liveResources[refreshKey] === selectedMonth.value) delete liveResources[refreshKey]
})
</script>
