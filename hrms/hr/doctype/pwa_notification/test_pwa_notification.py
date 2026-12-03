# Copyright (c) 2023, Frappe Technologies Pvt. Ltd. and Contributors
# See license.txt

from unittest import TestCase
from unittest.mock import patch

import frappe

from hrms.api import mark_notification_as_read


class TestPWANotification(TestCase):
	@patch("hrms.api._", new=lambda message: message)
	@patch("hrms.api.frappe")
	def test_mark_read_requires_the_session_user_to_be_the_recipient(self, api):
		api.session.user = "employee@example.invalid"
		api.PermissionError = frappe.PermissionError
		api.throw.side_effect = frappe.PermissionError

		for name, is_recipient in ((101, True), ("101", True), (102, False)):
			with self.subTest(name=name):
				api.db.reset_mock()
				api.db.exists.return_value = name if is_recipient else None
				filters = {"name": name, "to_user": api.session.user}

				if is_recipient:
					self.assertEqual(mark_notification_as_read(name), name)
					api.db.set_value.assert_called_once_with(
						"PWA Notification", filters, "read", 1, update_modified=False
					)
				else:
					with self.assertRaises(frappe.PermissionError):
						mark_notification_as_read(name)
					api.db.set_value.assert_not_called()

				api.db.exists.assert_called_once_with("PWA Notification", filters)
