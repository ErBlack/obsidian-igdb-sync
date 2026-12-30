# IGDB Sync

Obsidian plugin that fills game notes with data from [IGDB](https://www.igdb.com).

<img src="docs/images/note.png" alt="Half-Life 2 note filled from IGDB" width="509">

## Setup

Requires a Twitch account.

1. Create an application in the [Twitch developer console](https://dev.twitch.tv/console/apps): client type **Confidential**, redirect URL `https://localhost`.
2. Press **New Secret** and copy the client ID and secret into the plugin settings.
3. Choose the fields to sync.

<img src="docs/images/settings.png" alt="Plugin settings with fields and a note template" width="439">

### Note template

Adds IGDB data to the note body:

```md
![]({{cover.url}})

{{summary}}
```

Sync replaces everything between `%% igdb %%` and `%% /igdb %%`.

## Usage

- **Find game for active note**: search IGDB and save the chosen game to `igdb_id`.
- **Sync active note**: update the open note.
- **Sync all notes**: update every note with `igdb_id`.

Sync overwrites the properties set in settings. Values matching a note name or alias become links.

<img src="docs/images/search.png" alt="Game search" width="466">

## Network

- `id.twitch.tv`: sign-in
- `api.igdb.com`: game data
- `images.igdb.com`: covers
- `www.nintendo.com`: `nintendo` ID
