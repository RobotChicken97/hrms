<template>
	<ion-page>
		<ion-content class="ion-padding surface-page">
			<div class="surface-page flex flex-col h-screen w-screen">
				<div class="w-full sm:w-96">
					<header
						class="surface-header sticky top-0 z-10 flex flex-row items-center justify-between border-b px-3 py-4 shadow-sm"
					>
						<div class="flex flex-row items-center">
							<Button
								variant="ghost"
								class="!ps-0"
								@click="router.back()"
							>
								<FeatherIcon name="chevron-left" class="h-5 w-5" aria-hidden="true" />
								<span class="sr-only">{{ __("Back") }}</span>
							</Button>
							<h2 class="text-xl font-semibold hrms-text">{{ __("Notifications") }} </h2>
						</div>
					</header>

					<div class="flex flex-col gap-4 mt-5 p-4">
						<div class="flex flex-row justify-between items-center">
							<div
								class="text-lg font-semibold hrms-text"
								v-if="unreadNotificationsCount.data"
							>
								{{ __("{0} Unread", [unreadNotificationsCount.data]) }}
							</div>
							<div class="flex ms-auto gap-1">
								<Button
									v-if="allowPushNotifications"
									variant="outline"
									@click="router.push({ name: 'Settings' })"
								>
									<template #prefix>
										<FeatherIcon name="settings" class="w-4" />
									</template>
									{{ __("Settings") }}
								</Button>
								<Button
									v-if="unreadNotificationsCount.data"
									variant="outline"
									@click="markAllAsRead.submit"
									:loading="markAllAsRead.loading"
									:disabled="notifications.list.loading"
								>
									<template #prefix>
										<FeatherIcon name="check-circle" class="w-4" />
									</template>
									{{ __("Mark all as read") }}
								</Button>
							</div>
						</div>

						<div
							class="surface-card flex flex-col rounded-2xl"
							v-if="notifications.data?.length"
						>
							<router-link
								:class="[
									'flex flex-row items-start p-4 justify-between border-b before:mt-3',
									`before:content-[''] before:me-2 before:shrink-0 before:w-1.5 before:h-1.5 before:rounded-full`,
									item.read ? 'hrms-border' : 'before:bg-[var(--ion-color-primary)] hrms-border',
								]"
								v-for="item in notifications.data.slice(0, visibleLimit)"
								:key="item.name"
								:to="getItemRoute(item)"
								@click="item.read || markAsRead.submit({ name: item.name })"
							>
								<EmployeeAvatar :userID="item.from_user" size="lg" />
								<div class="flex flex-col gap-0.5 grow ms-3">
									<span class="sr-only">{{ item.read ? __("Read") : __("Unread") }}</span>
									<div
										class="text-sm leading-5 font-normal hrms-text"
										v-html="item.message"
									></div>
									<div class="text-xs font-normal hrms-text-muted">
										{{ dayjs(item.creation).fromNow() }}
									</div>
								</div>
							</router-link>
						</div>
						<div v-if="notifications.data?.length > visibleLimit" class="flex">
							<Button
								variant="outline"
								class="ms-auto"
								@click="loadMore"
								:loading="notifications.list.loading"
								:disabled="markAllAsRead.loading"
							>
								{{ __('Load more') }}
							</Button>
						</div>
						<EmptyState v-if="notifications.data?.length === 0" :message="__('You have no notifications')" />
					</div>
				</div>
			</div>
		</ion-content>
	</ion-page>
</template>

<script setup>
import { IonContent, IonPage } from "@ionic/vue"
import { useRouter } from "vue-router"
import { createResource, FeatherIcon } from "frappe-ui"

import { computed, inject, onMounted, ref } from "vue"
import EmployeeAvatar from "@/components/EmployeeAvatar.vue"
import EmptyState from "@/components/EmptyState.vue"

import {
	unreadNotificationsCount,
	notifications,
	arePushNotificationsEnabled,
} from "@/data/notifications"

const dayjs = inject("$dayjs")
const router = useRouter()
const __ = inject("$translate")
const pageLength = 10
const visibleLimit = ref(pageLength)

const allowPushNotifications = computed(
	() =>
		window.frappe?.boot.push_relay_server_url &&
		arePushNotificationsEnabled.data
)

const markAllAsRead = createResource({
	url: "hrms.api.mark_all_notifications_as_read",
	onSuccess() {
		notifications.reload()
	},
})

const markAsRead = createResource({
	url: "hrms.api.mark_notification_as_read",
	onSuccess(name) {
		const row = notifications.getRow(name)
		if (row) row.read = 1
		unreadNotificationsCount.reload()
	},
})

function getItemRoute(item) {
	const { reference_document_type: doctype, reference_document_name: id } = item
	const name = doctype && `${doctype.replace(/\s+/g, "")}DetailView`
	return id && name && router.hasRoute(name) ? { name, params: { id } } : { name: "Home" }
}

onMounted(() => {
	notifications.start = 0
	notifications.pageLength = pageLength + 1
	notifications.fetch()
})

async function loadMore() {
	const nextLimit = visibleLimit.value + pageLength
	// Overlap can consume the lookahead row. Fetch until there is another unique row or the list ends.
	while (notifications.data.length <= nextLimit && notifications.hasNextPage) {
		notifications.start = notifications.originalData.length
		notifications.pageLength = pageLength
		await notifications.list.fetch()
	}
	visibleLimit.value = nextLimit
}
</script>
