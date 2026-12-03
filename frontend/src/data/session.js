import { computed, reactive } from "vue"
import { createResource, call } from "frappe-ui"
import { deleteLocal } from "frappe-ui/src/resources/local"
import { getCacheKey } from "frappe-ui/src/resources/resources"
import { userResource } from "./user"
import { employeeResource } from "./employee"
import router from "@/router"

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
	if (response.message === "Logged In") {
		userResource.reload()
		employeeResource.reload()

		session.user = sessionUser()
		router.replace({ path: "/" })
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
	logout: createResource({
		url: "logout",
		async onSuccess() {
			userResource.reset()
			employeeResource.reset()

			await clearLegacyEmployeeCache()

			session.user = sessionUser()
			router.replace({ name: "Login" })
			window.location.reload()
		},
	}),
	user: sessionUser(),
	isLoggedIn: computed(() => !!session.user),
})
