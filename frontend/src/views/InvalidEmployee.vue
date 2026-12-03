<template>
	<ion-page>
		<ion-content class="ion-padding surface-page">
			<div class="surface-page flex h-screen w-screen flex-col justify-center">
				<Dialog
					:options="{
						title: __('Access Blocked'),
						message: __('No active employee found associated with the email ID {0}. Try logging in with your employee email ID or contact your HR manager for access.', [session?.user]),
						size: 'lg',
						actions: [
							{
								label: __('Go to Login'),
								variant: 'solid',
								onClick: () => session.logout.submit(),
							},
						],
					}"
					:model-value="true"
					@close="session.logout.submit()"
				/>
			</div>
		</ion-content>
	</ion-page>
</template>

<script setup>
import { IonPage, IonContent } from "@ionic/vue"
import { inject } from "vue"
import { Dialog } from "frappe-ui"

const session = inject("$session")
</script>
