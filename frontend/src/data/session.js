import { computed, reactive } from "vue"
import { call, frappeRequest, toast } from "frappe-ui"
import { clear } from "idb-keyval"
import { deleteLocal } from "frappe-ui/src/resources/local"
import { getCacheKey } from "frappe-ui/src/resources/resources"
import { userResource } from "./user"
import { employeeResource } from "./employee"
import router from "@/router"
import { __ } from "@/plugins/translationsPlugin"

const pendingResources = new Set()
let logoutPromise

export function fetchSessionResource(options) {
	const request = frappeRequest(options)
	pendingResources.add(request)
	const onSettled = () => pendingResources.delete(request)
	request.then(onSettled, onSettled)
	return request
}

export async function clearLegacyEmployeeCache() {
	try {
		await Promise.all([
			deleteLocal(getCacheKey("hrms:attendance_calendar_events")),
			deleteLocal(getCacheKey("hrms:notifications")),
		])
	} catch (error) {
		console.warn("Failed to clear legacy HRMS attendance and notification data", error)
	}
}

export function sessionUser() {
	let cookies = new URLSearchParams(document.cookie.split("; ").join("&"))
	let _sessionUser = cookies.get("user_id")
	if (_sessionUser === "Guest") {
		_sessionUser = null
	}
	return _sessionUser
}

function handleLogin(response) {
	if (response.message !== "Logged In" && response.message !== "No App") return

	const user = sessionUser()
	if (!user) return

	userResource.reload()
	employeeResource.reload()

	session.user = user
	router.replace({ path: "/" })
}

async function logout() {
	try {
		if (sessionUser()) {
			// The relay removes the token for the authenticated user.
			await window.frappePushNotification?.disableNotification()
			await call("logout")
		}

		// Frappe UI saves resource responses as they settle. Clear after those writes.
		await Promise.allSettled(pendingResources)
		if (typeof indexedDB !== "undefined") await clear()

		userResource.reset()
		employeeResource.reset()
		session.user = sessionUser()
		window.location.replace(router.resolve({ name: "Login" }).href)
	} catch (error) {
		toast({
			title: __("Could not complete logout"),
			text: error.message,
			icon: "alert-circle",
		})
	}
}

export const session = reactive({
	login: async (email, password) => {
		const response = await call("login", { usr: email, pwd: password })
		handleLogin(response)
		return response
	},
	otp: async (tmp_id, otp) => {
		const response = await call("login", { tmp_id, otp })
		handleLogin(response)
		return response
	},
	logout: {
		submit() {
			logoutPromise ??= logout().finally(() => (logoutPromise = undefined))
			return logoutPromise
		},
	},
	user: sessionUser(),
	isLoggedIn: computed(() => !!session.user),
})
