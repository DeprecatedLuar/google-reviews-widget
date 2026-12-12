# Google Reviews Widget

React carousel of Google reviews, loaded from a JSON file.

## Install

Add it as a git dependency:

```bash
npm install github:DeprecatedLuar/google-reviews-widget
```

which writes this to `package.json`:

```json
"google-review-widget": "github:DeprecatedLuar/google-reviews-widget"
```

The lockfile pins the commit. Run the same install command again to pick up a newer commit.

Requirements: React and React DOM `>=18.3.1` (peer dependencies, provided by the site).

## Usage

```jsx
import ReviewsWidget from "google-review-widget";

<ReviewsWidget src="/reviews.json" locale="pt-BR" />
```

No bundler configuration and no separate CSS import are needed. The package entry is a prebuilt ES module with the carousel (react-slick) compiled in, and it imports its own stylesheet.

### Props

| Prop | Required | Description |
|---|---|---|
| `src` | yes | URL of the reviews JSON array (e.g. a file in the site's `public/`). |
| `locale` | no | BCP-47 tag for the widget's own strings. Built in: `en`, `pt-BR`. A missing or unknown locale falls back to `en` and logs a `console.warn`. |

Localized strings:

| Key | `en` | `pt-BR` |
|---|---|---|
| expand | Read more | Ler mais |
| collapse | Read less | Ler menos |

## Behavior

- Shows 3 cards above 1200px wide, 2 up to 1200px, 1 up to 768px.
- Autoplays every 4 seconds.
- Text longer than 150 characters is truncated with a "Read more" button. Expanding pauses autoplay; "Read less" or a pointer press anywhere outside the widget collapses it and resumes autoplay. All cards share one expanded state, so the layout stays stable.
- Pagination shows dots below 100 reviews and a `current / total` counter from 100 up.
- Renders nothing while loading. If the fetch fails, or no review survives the skipping rules below, it renders nothing and logs a `console.error`.

## JSON format

`src` must return an array of review objects. Each review is normalized from whichever of these fields it has, checked in the order listed:

| Value | Fields | If absent |
|---|---|---|
| Reviewer name | `name`, `authorName`, `reviewer_name` | `"Anonymous"` |
| Rating | `stars`, `rating` | Review dropped (see below) |
| Text | `text`, `content` (`<br>` tags render as line breaks) | Review skipped (see below) |
| Review link | `reviewUrl`, `authorUrl`, `review_url` | none |
| Photo | `profilePhotoUrl`, `reviewerPhotoUrl`, `authorPhoto`, `reviewer_photo_url` | Generated avatar seeded by the reviewer name |

### Format 1: Compass Apify actor

The raw dataset output of the [compass/Google-Maps-Reviews-Scraper](https://apify.com/compass/google-maps-reviews-scraper) actor works as-is. The widget reads these fields and ignores the rest:

```json
[
  {
    "name": "Jane Doe",
    "stars": 5,
    "text": "Great service!",
    "reviewUrl": "https://www.google.com/maps/reviews/...",
    "reviewerPhotoUrl": "https://lh3.googleusercontent.com/..."
  }
]
```

### Format 2: Google Maps API

```json
[
  {
    "authorName": "Jane Doe",
    "rating": 5,
    "text": "Great service!",
    "authorUrl": "https://maps.google.com/...",
    "authorPhoto": "https://..."
  }
]
```

### Format 3: Scraper

```json
[
  {
    "reviewer_name": "Jane Doe",
    "rating": 5,
    "content": "Great service!",
    "review_url": "https://maps.google.com/...",
    "reviewer_photo_url": "https://..."
  }
]
```

### Skipping rules

- **No text**: a review whose `text` and `content` are both missing, `null`, empty, or whitespace-only is a rating-only review. It is skipped silently.
- **Invalid rating**: a review with text whose rating (`stars`, else `rating`) is not an integer from 1 to 5 is dropped. The widget never invents a rating; it logs one `console.error` with the number of reviews dropped.
- **Low rating**: a review rated below 4 stars is skipped silently.

## Development

```bash
npm install
npm run dev     # test page at http://localhost:5173 with the fixtures in dev/public/
npm run build   # rebuilds lib/index.js and lib/style.css
```

`lib/` is committed: git dependencies are not built on install, so rebuild and commit `lib/` with every source change.
