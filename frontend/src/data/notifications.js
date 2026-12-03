import { createResource, createListResource } from "frappe-ui"
import { ref } from "vue"
import { liveResources } from "@/socket"
import { userResource } from "./user"

const pageLength = 10
export const visibleLimit = ref(pageLength)
let inboxRequest = Promise.resolve()

export const unreadNotificationsCount = createResource({
	url: "hrms.api.get_unread_notifications_count",
	cache: "hrms:unread_notifications_count",
	initialData: 0,
	auto: true,
})

export const notifications = createListResource({
	doctype: "PWA Notification",
	filters: { to_user: userResource.data.name },
	fields: [
		"name",
		"from_user",
		"message",
		"read",
		"creation",
		"reference_document_type",
		"reference_document_name",
	],
	auto: false,
	orderBy: "creation desc, name desc",
	transform(rows) {
		return Array.from(new Map(rows.map((row) => [String(row.name), row])).values())
	},
	onSuccess() {
		unreadNotificationsCount.reload()
	},
})

function fetchInbox(run) {
	inboxRequest = inboxRequest.then(run, run)
	return inboxRequest
}

export function refreshNotifications(reset = false) {
	return fetchInbox(() => {
		if (reset) visibleLimit.value = pageLength
		notifications.start = 0
		notifications.pageLength = visibleLimit.value + 1
		return notifications.list.fetch()
	})
}

export function loadMoreNotifications() {
	return fetchInbox(async () => {
		const nextLimit = visibleLimit.value + pageLength
		// Overlap can consume the lookahead row. Fetch until another unique row or the list ends.
		while (notifications.data.length <= nextLimit && notifications.hasNextPage) {
			notifications.start = notifications.originalData.length
			notifications.pageLength = pageLength
			await notifications.list.fetch()
		}
		visibleLimit.value = nextLimit
	})
}

liveResources["hrms:notifications"] = { reload: refreshNotifications }

export const arePushNotificationsEnabled = createResource({
	url: "hrms.api.are_push_notifications_enabled",
	cache: "hrms:push_notifications_enabled",
	auto: true,
})
