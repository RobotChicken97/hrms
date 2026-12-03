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

		for name, notification_id, is_recipient in (
			(101, 101, True),
			("101", 101, True),
			("000101", 101, True),
			(102, 102, False),
			(True, None, False),
			("101-typo", None, False),
			(101.0, None, False),
			(" 101", None, False),
			("1.01e2", None, False),
			("１０１", None, False),
			("0", None, False),
			(-1, None, False),
			(2**63, None, False),
			(None, None, False),
		):
			with self.subTest(name=name):
				api.db.reset_mock()
				api.db.exists.return_value = name if is_recipient else None
				filters = {"name": notification_id, "to_user": api.session.user}

				if is_recipient:
					self.assertEqual(mark_notification_as_read(name), name)
					api.db.set_value.assert_called_once_with(
						"PWA Notification", filters, "read", 1, update_modified=False
					)
				else:
					with self.assertRaises(frappe.PermissionError):
						mark_notification_as_read(name)
					api.throw.assert_called_with("Not permitted", frappe.PermissionError)
					api.db.set_value.assert_not_called()

				if notification_id is None:
					api.db.exists.assert_not_called()
				else:
					api.db.exists.assert_called_once_with("PWA Notification", filters)
