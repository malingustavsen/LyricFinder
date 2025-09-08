# Project 1: LyricFinder

## Table of Contents

- [Project 1: LyricFinder](#project-1-lyricfinder)
  - [Table of Contents](#table-of-contents)
  - [Introduction](#introduction)
  - [Technologies Used](#technologies-used)
  - [Functionality](#functionality)
  - [Installation](#installation)
  - [Testing](#testing)
  - [Documentation of Choices](#documentation-of-choices)
  - [Project Structure](#project-structure)

## Introduction

**Lyric Finder** is a project developed in React and TypeScript to search for and display song lyrics. The user can search for an artist, browse their songs, view lyrics, and mark songs as favorites.

You can find our website here: http://it2810-19.idi.ntnu.no/project1/

## Technologies Used

- **React**: The frontend framework used to build the application.
- **TypeScript**: For type safety and improved developer experience.
- **TanStack Query**: For handling REST API calls and caching.
- **CSS**: For layout and styling of the application. No third-party UI libraries were used.
- **HTML Web Storage API**: For storing user data (localStorage) and session search (sessionStorage)
- **Vitest**: Used for testing components and functions.
- **Lucide**: The Lucide library was used for icons in navigation buttons and other UI elements.

## Functionality

**Lyric Finder** offers the following features:

1. **Search for Artists**:

   - Users can search for artists by entering the artist's name in the search field.
   - The search results display a list of artists matching the query.

2. **Browse Songs**:

   - After selecting an artist, users can browse through a list of the artist's songs.
   - Users can navigate between songs using navigation buttons.

3. **View Lyrics**:

   - When a song is selected, the lyrics for the chosen song are displayed.
   - Lyrics are fetched from an external API and displayed within the app.

4. **Filtering**:

   - Users can filter songs based on various criteria such as popularity, alphabetical order, and release date.

5. **Favorite Marking**:

   - Users can mark songs as favorites by clicking on the star icon.
   - Users can also mark artists as favorites by clicking on the heart icon.
   - Favorites are stored in `localStorage` for future visits.

6. **Profile**:

   - Users can click on the profile icon to get an overview of their profile.
   - On the profile page, users can change their username by clicking on the pencil icon. The username is stored in `localStorage` for later use.
   - The profile page also shows the number of searches the user has performed.
   - Users can navigate to their list of favorite songs from the profile page.

7. **Responsive Design**:

   - The website is designed to work well on both desktop and mobile devices.

8. **Accessibility**:
   - The HTML code is structured and written in a way that makes the content accessible to all users.
   - HTML elements like `<nav>` and `<h1>` are used according to their intended purpose.
   - In situations where we had to use `<div>` elements, we assigned descriptive `className` values to ensure the code remains clear and understandable.
   - We have chosen a light background color and dark text to ensure that the content is easily readable, especially for users with visual impairments.
   - Various buttons on the site are clearly defined, making it easy to navigate between different pages.

## Installation

To use this website on your private computer, you should do the following:

1. Clone the repository using `git clone https://git.ntnu.no/IT2810-H24/T19-Project-1.git`
2. navigate to the folder **./prosjekt1**
3. Run: `npm install`
4. To test-run the site, run: `npm run dev`

**NB:** To make the API request work on your computer you will have to add a file called .env into the projekt1 folder. It needs to contain this text:

```
VITE_GENIUS_API_TOKEN=AT1OfgBCaGxbZs4t97nj0cW_OKgxoyxeXsjpbdZFbgCGYh6iZZL-4bnHVFcthgqP
```

_Having the token here is not secure and is subject to change._

## Testing

There exists tests in the test-folder in src.

To run the tests, use `npm run test`

## Documentation of Choices

**Session Storage**:

- We use session storage to store all searches made during a session. This reduces the need for frequent API calls and improves performance by caching data locally during the session. We don't expect users to use too much storage, so no specific limits on data size have been set.

**Local Storage**:

- We considered implementing a login feature but decided it was unnecessary for this project. By using local storage, we can store user data directly in the browser, simplifying the process and addressing data storage without the need for authentication. A limitation of this approach is that the same user cannot log in from multiple browsers.

**Future Possibilities**:

- We plan to implement login functionality in the future, allowing users to log in from various devices and browsers. For now, the solution supports one browser per device.
- The searchbar has some improvement possibilities. The plan is to implement a webpage for search-results, so that you can use more generic searches to improve the results.
- We have discussed implementing a dark mode to enhance the user experience. This feature would provide a more comfortable viewing option, especially in low-light environments. Additionally, it would make the interface more accessible for users with different visual needs.

## Project Structure

Here is the structure of our project:

```
T19-PROJECT-1/
├── node_modules/
├── prosjekt1/
│   ├── dist/
│   ├── node_modules/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
|       |   └── folders with .tsx and .css
│       ├── pages/
|       |   └── folders with .tsx and .css
│       ├── services/
│       └── test/
├── App.css
├── App.test.tsx
├── App.tsx
├── .env
├── Other files
```
