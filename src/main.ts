import {
	MarkdownView,
	Notice,
	parseYaml,
	Plugin,
	TFile,
} from "obsidian";
import { FriendTrackerSettings, DEFAULT_SETTINGS } from "./types";
import {
	FriendTrackerView,
	VIEW_TYPE_FRIEND_TRACKER,
} from "./views/FriendTrackerView";
import {
	ContactPageView,
	VIEW_TYPE_CONTACT_PAGE,
} from "@/views/ContactPageView";
import { FriendTrackerSettingTab } from "./views/FriendTrackerView/settings";
import { ContactOperations } from "@/services/ContactOperations";

export default class FriendTracker extends Plugin {
	settings: FriendTrackerSettings;
	public contactOperations: ContactOperations;
	private isRedirectingContactOpen = false;
	private contactFilesOpeningInMarkdown = new Set<string>();

	async onload() {
		await this.loadSettings();
		this.contactOperations = new ContactOperations(this);

		// On mobile, we should wait for layout-ready
		this.app.workspace.onLayoutReady(() => {
			this.initialize();
		});
	}

	private async initialize() {
		try {
			// Register views
			this.registerView(
				VIEW_TYPE_FRIEND_TRACKER,
				(leaf) => new FriendTrackerView(leaf, this)
			);

			this.registerView(
				VIEW_TYPE_CONTACT_PAGE,
				(leaf) => new ContactPageView(leaf, this)
			);

			this.registerEvent(
				this.app.workspace.on("file-open", (file) => {
					if (file instanceof TFile) {
						void this.openContactFileInCustomView(file);
					}
				})
			);

			// Add ribbon icon
			this.addRibbonIcon("user", "Open friend tracker", async () => {
				const workspace = this.app.workspace;
				const leaves = workspace.getLeavesOfType(
					VIEW_TYPE_FRIEND_TRACKER
				);

				// Check for existing view, handling deferred views
				for (const leaf of leaves) {
					const view = await leaf.view;
					if (view instanceof FriendTrackerView) {
						workspace.revealLeaf(leaf);
						return;
					}
				}

				const leaf = workspace.getRightLeaf(false);
				if (leaf) {
					await leaf.setViewState({
						type: VIEW_TYPE_FRIEND_TRACKER,
						active: true,
					});
					workspace.revealLeaf(leaf);
				} else {
					new Notice("Could not create Friend Tracker view");
				}
			});

			// Add settings tab
			this.addSettingTab(new FriendTrackerSettingTab(this.app, this));

			// Check for birthdays after everything is initialized
			await this.checkBirthdays();
		} catch (error) {
			console.error("Friend Tracker failed to load:", error);
			new Notice("Friend Tracker failed to load: " + error.message);
		}
	}

	private async openContactFileInCustomView(file: TFile): Promise<void> {
		if (this.contactFilesOpeningInMarkdown.has(file.path)) {
			return;
		}

		if (
			!this.settings.openContactsInCustomView ||
			this.isRedirectingContactOpen ||
			file.extension !== "md" ||
			file.parent?.path !== this.settings.contactsFolder
		) {
			return;
		}

		const leaf = this.app.workspace.activeLeaf;
		if (!leaf || !(leaf.view instanceof MarkdownView)) {
			return;
		}

		const content = await this.app.vault.read(file);
		const yamlMatch = content.match(/^---\n([\s\S]*?)\n---/);
		const frontmatter = yamlMatch ? parseYaml(yamlMatch[1]) : null;
		if (!frontmatter?.name || this.app.workspace.activeLeaf !== leaf) {
			return;
		}

		this.isRedirectingContactOpen = true;
		try {
			await leaf.setViewState({
				type: VIEW_TYPE_CONTACT_PAGE,
				state: { filePath: file.path },
				active: true,
			});
		} finally {
			this.isRedirectingContactOpen = false;
		}
	}

	async openContactFileInMarkdownView(file: TFile): Promise<void> {
		this.contactFilesOpeningInMarkdown.add(file.path);
		window.setTimeout(() => {
			this.contactFilesOpeningInMarkdown.delete(file.path);
		}, 2_000);

		const leaf = this.app.workspace.getLeaf("tab");
		await leaf.openFile(file, { active: true });
		this.app.workspace.setActiveLeaf(leaf, { focus: true });
		this.app.workspace.revealLeaf(leaf);
	}

	private async checkBirthdays() {
		const contacts = await this.contactOperations.getContacts();
		const birthdayContacts = contacts.filter(
			(c) => c.daysUntilBirthday === 0
		);

		if (birthdayContacts.length > 0) {
			if (birthdayContacts.length === 1) {
				new Notice(
					`🎂 It's ${birthdayContacts[0].name}'s birthday today!`,
					8000 // Show for 8 seconds
				);
			} else {
				const names = birthdayContacts.map((c) => c.name);
				const lastPerson = names.pop();
				const nameList = names.join(", ") + " and " + lastPerson;
				new Notice(`🎂 It's ${nameList}'s birthday today!`, 8000);
			}
		}

		// Optional: Also notify about tomorrow's birthdays
		const tomorrowBirthdays = contacts.filter(
			(c) => c.daysUntilBirthday === 1
		);
		if (tomorrowBirthdays.length > 0) {
			if (tomorrowBirthdays.length === 1) {
				new Notice(
					`🎈 ${tomorrowBirthdays[0].name}'s birthday is tomorrow!`,
					6000 // Show for 6 seconds (slightly shorter for tomorrow's)
				);
			} else {
				const names = tomorrowBirthdays.map((c) => c.name);
				const lastPerson = names.pop();
				const nameList = names.join(", ") + " and " + lastPerson;
				new Notice(`🎈 ${nameList}'s birthdays are tomorrow!`, 6000);
			}
		}
	}

	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			await this.loadData()
		);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	async onunload() {
		// Remove the datalist from document.body if it exists
		const datalist = document.getElementById("relationship-types");
		if (datalist) {
			datalist.remove();
		}
	}
}
