# Friend Tracker for Obsidian

A plugin for Obsidian that helps you keep track of friends, family, and your interactions with them. Never forget a birthday or important detail about someone you care about.

## Inspiration

This plugin was inspired by [Scott Stockdale's article on maintaining meaningful friendships](https://web.archive.org/web/20250409205126/https://entrepreneurscanparty.com/posts/how-to-be-a-more-awesome-friend). The core idea is that maintaining strong relationships requires a system for:

-   Tracking important dates and milestones
-   Recording meaningful interactions
-   Remembering personal details
-   Making regular meaningful touchpoints

Friend Tracker helps implement these relationship-building practices in a simple, organized way within Obsidian.

![image](https://github.com/user-attachments/assets/0f8ef3de-6c18-4813-a87a-1a7d5d1a680f)

## Features

-   **Contact Management**: Easily create and manage contact profiles with essential information
-   **Birthday Tracking**: Keep track of birthdays and see upcoming celebrations
-   **Interaction Logging**: Record and date your interactions with people
-   **Custom Fields**: Add custom fields to track any information that matters to you
-   **Notes Section**: Keep detailed notes about family members, relationships, or any other important details
-   **Smart Organization**: Sort contacts by name, age, or upcoming birthdays

## Usage

### Creating Contacts

1. Click the "Add Contact" button to create a new contact
2. Fill in their basic information (name, birthday, email, phone)
3. Add any custom fields you want to track
4. Use the notes section for additional details

### Tracking Interactions

1. Open a contact's profile
2. Click "Add Interaction" to log a new interaction
3. Enter the date and details of the interaction
4. View interaction history in chronological order

### Managing Birthdays

-   The main view shows upcoming birthdays
-   Sort by "Days Until Birthday" to see who's celebrating soon
-   Birthdays are automatically calculated and displayed in a friendly format

### Custom Fields

-   Add custom fields to track specific information
-   Fields are saved in the contact's YAML frontmatter
-   Easily edit or update field values

## Installation

### Install the latest release manually

Use these steps to install Friend Tracker Fork 1 in any Obsidian vault. You do not need to install Node.js, Git, or any developer tools.

1. Open the [latest release](https://github.com/4julie/friend-tracker-fork/releases/latest) page.
2. Under **Assets**, download `friend-tracker-fork-1.zip`.
   Do **not** download GitHub's automatically generated **Source code (zip)** file; it is the plugin source code, not the installable plugin.
3. Open the Obsidian vault where you want to install the plugin.
4. In Obsidian, open **Settings** and select **About**.
5. Next to **Vault location**, select **Open** to reveal the vault folder in File Explorer or Finder.
6. Open the `.obsidian` folder, then open (or create) the `plugins` folder.
7. Extract `friend-tracker-fork-1.zip` into `.obsidian/plugins/`.
8. Confirm that the extracted files are in this exact location:

   ```text
   <your-vault>/.obsidian/plugins/friend-tracker-fork-1/
     main.js
     manifest.json
     styles.css
   ```

9. Return to Obsidian and reload the app. You can close and reopen Obsidian, or use **Settings → About → Reload app without saving**.
10. Open **Settings → Community plugins**. If Restricted Mode is on, turn it off.
11. Find **Friend Tracker Fork 1** and turn it on.

To update later, repeat these steps with the ZIP from the latest release and replace the existing `friend-tracker-fork-1` folder. Your friend data stays in your vault's Markdown files and is not stored inside the plugin folder.

## Storage

All contact information is stored in markdown files with YAML frontmatter, making it:

-   Portable
-   Future-proof
-   Easy to backup
-   Compatible with other markdown tools

## Support

If you encounter any issues or have feature requests, please visit the [GitHub repository](https://github.com/buzzguy/friend-tracker/issues).

## Author

Created by [Dan Au](https://dausign.com)

## License

MIT License - see LICENSE for details
