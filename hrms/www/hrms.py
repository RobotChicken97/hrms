import frappe
from frappe import sbool
from frappe.boot import load_translations
from frappe.utils.jinja_globals import is_rtl

no_cache = 1


def get_context(context):
	csrf_token = frappe.sessions.get_csrf_token()
	frappe.db.commit()  # nosempgrep
	context = frappe._dict()
	context.csrf_token = csrf_token
	context.boot = get_boot()
	context.site_name = frappe.local.site
	return context


@frappe.whitelist(methods=["POST"], allow_guest=True)
def get_context_for_dev():
	if not frappe.conf.developer_mode:
		frappe.throw(frappe._("This method is only meant for developer mode"))
	return get_boot()


def get_boot():
	bootinfo = frappe._dict(
		{
			"site_name": frappe.local.site,
			"socketio_port": frappe.conf.get("socketio_port") or 9000,
			"push_relay_server_url": get_push_relay_url(),
			"default_route": get_default_route(),
		}
	)

	bootinfo.lang = frappe.local.lang
	bootinfo.layout_direction = "rtl" if is_rtl() else "ltr"
	load_translations(bootinfo)

	return bootinfo


def get_push_relay_url():
	url = frappe.conf.get("push_relay_server_url")
	if not url:
		return ""

	try:
		settings = frappe.get_cached_doc("Push Notification Settings")
	except frappe.DoesNotExistError:
		return ""

	if sbool(settings.enable_push_notification_relay) and settings.api_key and settings.api_secret:
		return url
	return ""


def get_default_route():
	return "/hrms"
