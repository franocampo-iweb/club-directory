# Club Directory

Club Directory is a simple Express.js web application that displays a directory of student organizations. Users can browse available clubs, view individual club details, and access club information through a JSON API.

## Features

- Dynamic homepage displaying student clubs
- Individual club detail pages
- JSON API endpoint
- Request logging middleware
- Custom 404 error handling
- Tailwind CSS styling
- Club data stored in a JSON mock database

## Technologies Used

- Node.js
- Express.js
- Tailwind CSS
- HTML
- JSON

## Project Structure

```text
club-directory/
├── data/
│   └── clubs.json
├── public/
│   └── output.css
├── src/
│   └── input.css
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## How to Run Locally

1. Clone the repository.

```bash
git clone YOUR_REPOSITORY_URL
```

2. Open the project directory.

```bash
cd club-directory
```

3. Install the dependencies.

```bash
npm install
```

4. Start the application.

```bash
npm start
```

5. Open your browser and visit:

```text
http://localhost:3000
```

## Routes

| Route | Description |
|---|---|
| `/` | Displays all student clubs |
| `/clubs/:id` | Displays the details of a specific club |
| `/api/clubs` | Returns all club data as JSON |

## Author

Fran Ocampo

BS Information Technology - Web Development