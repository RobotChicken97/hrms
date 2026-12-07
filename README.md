<div align="center">
	<a href="https://frappe.io/hr">
		<img src=".github/frappe-hr-logo.png" height="80px" width="80px" alt="Frappe HR Logo">
	</a>
	<h2>Frappe HR</h2>
	<p align="center">
		<p>Open Source, modern, and easy-to-use HR and Payroll Software</p>
	</p>

[![CI](https://github.com/frappe/hrms/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/frappe/hrms/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/frappe/hrms/branch/develop/graph/badge.svg?token=0TwvyUg3I5)](https://codecov.io/gh/frappe/hrms)

<a href="https://trendshift.io/repositories/10972" target="_blank"><img src="https://trendshift.io/api/badge/repositories/10972" alt="frappe%2Fhrms | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</div>

<div align="center">
	<img src=".github/hrms-hero.png"/>
</div>

<div align="center">
	<a href="https://frappe.io/hr">Website</a>
	-
	<a href="https://docs.frappe.io/hr/introduction">Documentation</a>
</div>

## Frappe HR

Frappe HR has everything you need to drive excellence within the company. It's a complete HRMS solution with over 13 different modules right from Employee Management, Onboarding, Leaves, to Payroll, Taxation, and more!

## Motivation
When Frappe team started growing in terms of size, we needed an open-source HR and Payroll software. We didn't find any "true" open-source HR software out there and so decided to build one ourselves.
Initially, it was a set of modules within ERPNext but version 14 onwards, as the modules became more mature, Frappe HR was created as a separate product.

## Key Features

- **Employee Lifecycle**: From onboarding employees, managing promotions and transfers, all the way to documenting feedback with exit interviews, make life easier for employees throughout their life cycle.
- **Leave and Attendance**: Configure leave policies, pull regional holidays with a click, check-in and check-out with geolocation capturing, track leave balances and attendance with reports.
- **Expense Claims and Advances**: Manage employee advances, claim expenses, configure multi-level approval workflows, all this with seamless integration with ERPNext accounting.
- **Performance Management**: Track goals, align goals with key result areas (KRAs), enable employees to evaluate themselves, make managing appraisal cycles easy.
- **Payroll & Taxation**: Create salary structures, configure income tax slabs, run standard payroll, accomodate additional salaries and off cycle payments, view income breakup on salary slips and so much more.
- **Frappe HR Mobile App**: Apply for and approve leaves on the go, check-in and check-out, access employee profile right from the mobile app.

<details open>

<summary>View Screenshots</summary>
	<img src=".github/hrms-appraisal.png"/>
	<img src=".github/hrms-requisition.png"/>
	<img src=".github/hrms-attendance.png"/>
	<img src=".github/hrms-salary.png"/>
	<img src=".github/hrms-pwa.png"/>
</details>

### Under the Hood

- [**Frappe Framework**](https://github.com/frappe/frappe): A full-stack web application framework written in Python and Javascript. The framework provides a robust foundation for building web applications, including a database abstraction layer, user authentication, and a REST API.

- [**Frappe UI**](https://github.com/frappe/frappe-ui): A Vue-based UI library, to provide a modern user interface. The Frappe UI library provides a variety of components that can be used to build single-page applications on top of the Frappe Framework.

## Production Setup

### Managed Hosting

You can try [Frappe Cloud](https://frappecloud.com), a simple, user-friendly and sophisticated [open-source](https://github.com/frappe/press) platform to host Frappe applications with peace of mind.

It takes care of installation, setup, upgrades, monitoring, maintenance and support of your Frappe deployments. It is a fully featured developer platform with an ability to manage and control multiple Frappe deployments.

<div>
	<a href="https://frappecloud.com/hrms/signup" target="_blank">
		<picture>
			<source media="(prefers-color-scheme: dark)" srcset="https://frappe.io/files/try-on-fc-white.png">
			<img src="https://frappe.io/files/try-on-fc-black.png" alt="Try on Frappe Cloud" height="28" />
		</picture>
	</a>
</div>


## Development setup
### Docker
You need Docker, docker-compose and git setup on your machine. Refer [Docker documentation](https://docs.docker.com/). After that, run the following commands:
```
git clone https://github.com/frappe/hrms
cd hrms/docker
docker-compose up
```

Wait for some time until the setup script creates a site. After that you can access `http://localhost:8000` in your browser and the login screen for HR should show up.

Use the following credentials to log in:

- Username: `Administrator`
- Password: `admin`

### Local

1. Set up bench by following the [Installation Steps](https://frappeframework.com/docs/user/en/installation) and start the server and keep it running
	```sh
	$ bench start
	```
2. In a separate terminal window, run the following commands
	```sh
	$ bench new-site hrms.local
	$ bench get-app erpnext
	$ bench get-app hrms
	$ bench --site hrms.local install-app hrms
	$ bench --site hrms.local add-to-hosts
	```
3. You can access the site at `http://hrms.local:8080`

## Learning and Community

1. [Frappe School](https://frappe.school) - Learn Frappe Framework and ERPNext from the various courses by the maintainers or from the community.
2. [Documentation](https://docs.frappe.io/hr) - Extensive documentation for Frappe HR.
3. [User Forum](https://discuss.erpnext.com/) - Engage with the community of ERPNext users and service providers.
4. [Telegram Group](https://t.me/frappehr) - Get instant help from the community of users.


## Contributing

1. [Issue Guidelines](https://github.com/frappe/erpnext/wiki/Issue-Guidelines)
1. [Report Security Vulnerabilities](https://erpnext.com/security)
1. [Pull Request Requirements](https://github.com/frappe/erpnext/wiki/Contribution-Guidelines)


## Logo and Trademark Policy

Please read our [Logo and Trademark Policy](TRADEMARK_POLICY.md).

<br />
<br />
<div align="center" style="padding-top: 0.75rem;">
	<a href="https://frappe.io" target="_blank">
		<picture>
			<source media="(prefers-color-scheme: dark)" srcset="https://frappe.io/files/Frappe-white.png">
			<img src="https://frappe.io/files/Frappe-black.png" alt="Frappe Technologies" height="28"/>
		</picture>
	</a>
</div>

## AmelaStock fork notes

The `amelastock-v16` branch carries AmelaStock changes on HRMS v16.60.2 (`81ab63c79fcb`). The AmelaStock server stack manifest pins the fork commit.

- **Branding and theme.** App title "AmelaStock HR", logo, PWA manifest and icons, sign-in and install screens, and colours throughout the staff app (`/hrms`). Staff can choose System, Light or Dark in Settings. Desk uses the AmelaStock HR title and logo, and Roster uses the AmelaStock HR title. Logos and icons are the flat Amela mark (owner decision Q02, 27 Oct 2026): `hrms/public/images/amela-mark.svg`, the white-tile `amela-hr-tile.svg` for app lists, and flat PWA icons in `hrms/public/manifest/`. iOS opens on the plain launch screen; there are no splash images.
- **Screens.** The attendance calendar shows a Holiday total, labels the month controls, days and statuses for assistive technology, and refreshes the selected month without replacing it with a late response from another month. While a month loads, the calendar stays visible, shows a busy state and leaves its counts blank (stock hid it until data arrived). The header labels the Notifications and Profile buttons and waits for user data before rendering the avatar, as does Profile. Salary, Expenses and Advances use stock workflows and permissions. Stock lookups for Account, Currency and Mode of Payment can still return 403 for a plain Employee.
- **Notifications inbox.** Opening an unread notification marks only that row read for its recipient (`hrms/api/__init__.py` `mark_notification_as_read`). The inbox labels its Back button and read status, shows an empty state for an empty list, and preserves the visible row limit on live refresh. Paging removes duplicate rows and uses the next row to decide whether to offer Load more. Mark all as read is disabled while the list loads, and Load more is disabled while marking all as read. Rows with the same creation time sort by name in descending order. Items without a usable detail route open Home (`frontend/src/views/Notifications.vue`, `frontend/src/data/notifications.js`, `frontend/src/socket.js`).
- **Startup and logout.** Startup removes the two old employee caches for attendance and notifications. Logout clears saved HR data after pending requests settle and removes the user's push registration, browser subscription and displayed notifications. The Access Blocked dialog (stock title "Login Failed") stays open, and its Go to Login button logs out again if cleanup fails (`frontend/src/data/session.js`, `frontend/src/views/InvalidEmployee.vue`).
- **Push off means no relay calls.** The relay URL is sent to the app only when push is enabled with credentials (`hrms/www/hrms.py`); the service worker skips Firebase without configuration (`frontend/public/sw.js`).
- **Development server.** `VITE_HRMS_LIVE_BACKEND` uses live backend boot in Vite. `HRMS_PROXY_SITE_NAME` and `HRMS_PROXY_PORT` select the Frappe site and local web port. The dev proxy always forwards to `127.0.0.1` on that port, where stock forwarded to the incoming host name (`frontend/src/main.js`, `frontend/vite.config.js`).
- **Stock v16 bug fixes, to drop when upstream fixes them:**
  - Claim History rendered blank with `ReferenceError: __ is not defined` (`frontend/src/views/expense_claim/List.vue`).
  - HR Login left an Employee-only Website User on the sign-in form. It now opens Home when native login reports `No App` or `Logged In` and the session cookie identifies the user. OTP and password-reset continuations stay on Login (`frontend/src/data/session.js`).
