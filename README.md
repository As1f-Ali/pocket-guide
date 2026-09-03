# Pocket Guide

A React Native travel guide app built with Expo Router.

The app contains 12 travel destinations and demonstrates file-based navigation, tab navigation, dynamic routes, shared state using React Context, and persistence using AsyncStorage.

## Features

- Browse 12 travel destinations
- View detailed information about each destination
- Navigate between Browse and Favourites using bottom tabs
- Open individual destination details using dynamic routes
- Add/remove places from favourites
- Share favourites between screens using React Context
- Save favourites using AsyncStorage
- Clear all favourites
- Show an empty state when there are no favourites
- Handle invalid place IDs
- Run the app on Android through Expo Go

## Setup

### Clone the repository

```bash
git clone https://github.com/As1f-Ali/pocket-guide.git
cd pocket-guide
```

## Install Dependencies
```bash
npm install
```

## Start the App
```bash
npx expo start
```

Scan the QR code using Expo Go on your android phone.

## Project Structure
```text
app/
├── _layout.js
├── (tabs)/
│   ├── _layout.js
│   ├── index.js
│   └── favourites.js
└── place/
    └── [id].js

src/
├── context/
│   └── FavouritesContext.js
└── data/
    └── places.json
```

## Route Tree 
```text
app/(tabs)/index.js → / 
app/(tabs)/favourites.js → /favourites 
app/place/[id].js → /place/[id]
```

- `app/_layout.js` sets up the root Stack and Favourites provider.
- `app/(tabs)/_layout.js` sets up the Browse and Favourites tabs.
- `app/(tabs)/index.js` displays all travel destination using a FlatList.
- `app/(tabs)/favourites.js` displays saved favourite places and empty state.
- `app/place/[id].js` displays details of the selected place using a dynamic route.
- `src/context/FavouritesContext.js` manages favourite state and AsyncStorage persistence.
- `src/data/places.json` contains the travel destinations data.

## Implementation Details

| Requirement | File |
|---|---|
| Root Stack | `app/_layout.js` |
| Tabs layout | `app/(tabs)/_layout.js` |
| Parenthesised route group | `app/(tabs)/` |
| Dynamic route | `app/place/[id].js` |
| `useLocalSearchParams` | `app/place/[id].js` |
| `Link` | `app/(tabs)/index.js` |
| `Stack.Screen` options | `app/place/[id].js` |
| Context provider | `src/context/FavouritesContext.js` |
| Context consumers | `app/(tabs)/index.js`, `app/(tabs)/favourites.js`, `app/place/[id].js` |
| `getItem` | `src/context/FavouritesContext.js` |
| `FlatList` with `keyExtractor` | `app/(tabs)/index.js`, `app/(tabs)/favourites.js` |
| `setItem` | `src/context/FavouritesContext.js` |
| `removeItem` | `src/context/FavouritesContext.js` |
| Hydration guard | `src/context/FavouritesContext.js` |
| Empty state | `app/(tabs)/favourites.js` |

## Screenshots
### Browse

![Browse screen](screenshots/browse.png)

### Place Details

![Place Details screen](screenshots/place-details.png)

### Favourites

![Favourites screen](screenshots/favourites.png)