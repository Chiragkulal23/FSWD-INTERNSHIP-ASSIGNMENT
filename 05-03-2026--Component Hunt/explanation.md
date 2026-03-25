# YouTube UI Component List

When you look at YouTube, you can break it down into smaller, reusable UI pieces (Components). Thinking in components makes building a large site much easier.

## 1. Header (Navbar)
- **Top Search Bar:** Where you search for videos.
- **Logo:** The YouTube logo on the top left.
- **User Profile/Settings:** Your avatar and notification bell on the top right.

## 2. Sidebar
- **Navigation Links:** Home, Shorts, Subscriptions, Library, etc.
- **Playlists:** Links to your custom video playlists.

## 3. Main Content
- **Video Grid/Feed:** The primary area showing recommended videos.
- **Video Card:** A single item in the grid containing:
  - Thumbnail image
  - Video title
  - Channel name
  - View count & Upload date

## 4. ASCII Layout Diagram

```text
+--------------------------------------------------------------+
| [=] Logo           [    Search Bar    ]          [+] [Bell]  |  <- HEADER
+---------+----------------------------------------------------+
| Home    |  +-------------+  +-------------+  +-------------+   |
| Shorts  |  |             |  |             |  |             |   |
| Subs    |  |  Thumbnail  |  |  Thumbnail  |  |  Thumbnail  |   |
|         |  |             |  |             |  |             |   |
| Library |  +-------------+  +-------------+  +-------------+   |
|         |  Vid Title 1      Vid Title 2      Vid Title 3       |
|         |  Channel Name     Channel Name     Channel Name      |
| ------- |  1M views         500K views       10K views         |
|         |                                                      |  <- MAIN CONTENT
| Playlist|  +-------------+  +-------------+  +-------------+   |
| Fav     |  |             |  |             |  |             |   |
| Liked   |  |  Thumbnail  |  |  Thumbnail  |  |  Thumbnail  |   |
|         |  |             |  |             |  |             |   |
|         |  +-------------+  +-------------+  +-------------+   |
|         |  Vid Title 4      Vid Title 5      Vid Title 6       |
|         |  Channel Name     Channel Name     Channel Name      |
|         |  2M views         1.5M views       30K views         |
+---------+----------------------------------------------------+
  ^ SIDEBAR
```
