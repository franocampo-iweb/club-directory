const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Serve files inside the public folder
app.use(express.static('public'));

// Load club data from clubs.json
const clubs = JSON.parse(
  fs.readFileSync('./data/clubs.json', 'utf8')
);

// Middleware / Logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});


// ==========================
// HOMEPAGE
// ==========================
app.get('/', (req, res) => {

  const cards = clubs.map(club => `
    <a
      href="/clubs/${club.id}"
      class="block bg-white rounded-xl shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition duration-200"
    >
      <h2 class="text-xl font-bold text-indigo-700">
        ${club.name}
      </h2>

      <p class="mt-3 text-gray-600">
        ${club.description}
      </p>

      <p class="mt-4 text-sm font-semibold text-gray-500">
        Meeting Day: ${club.meetingDay}
      </p>

      <p class="mt-4 text-indigo-600 font-medium">
        View Club →
      </p>
    </a>
  `).join('');

  res.send(`
    <!DOCTYPE html>
    <html lang="en">

    <head>
      <meta charset="UTF-8">

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
      >

      <title>Club Directory</title>

      <link
        rel="stylesheet"
        href="/output.css"
      >
    </head>

    <body class="min-h-screen bg-gray-100">

      <header class="bg-indigo-700 text-white py-10">

        <div class="max-w-6xl mx-auto px-6">

          <h1 class="text-4xl font-bold">
            Club Directory
          </h1>

          <p class="mt-2 text-indigo-100">
            Discover student organizations and find a club
            that interests you.
          </p>

        </div>

      </header>


      <main class="max-w-6xl mx-auto px-6 py-10">

        <h2 class="text-2xl font-bold text-gray-800 mb-6">
          Student Clubs
        </h2>

        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          ${cards}

        </div>

      </main>


      <footer class="text-center text-gray-500 py-8">

        <p>
          Club Directory • Web Server and Client Services
        </p>

      </footer>

    </body>

    </html>
  `);
});


// ==========================
// CLUB DETAIL PAGE
// ==========================
app.get('/clubs/:id', (req, res) => {

  const club = clubs.find(
    club => club.id === Number(req.params.id)
  );

  // Invalid club ID
  if (!club) {

    return res.status(404).send(`
      <!DOCTYPE html>
      <html lang="en">

      <head>
        <meta charset="UTF-8">

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        >

        <title>Club Not Found</title>

        <link
          rel="stylesheet"
          href="/output.css"
        >
      </head>

      <body
        class="min-h-screen bg-gray-100 flex items-center justify-center"
      >

        <div
          class="bg-white shadow-lg rounded-xl p-10 text-center max-w-md"
        >

          <h1 class="text-3xl font-bold text-red-600">
            Club Not Found
          </h1>

          <p class="mt-4 text-gray-600">
            The club you are looking for does not exist.
          </p>

          <a
            href="/"
            class="inline-block mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
          >
            Back to Club Directory
          </a>

        </div>

      </body>

      </html>
    `);
  }


  // Valid club page
  res.send(`
    <!DOCTYPE html>
    <html lang="en">

    <head>
      <meta charset="UTF-8">

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
      >

      <title>${club.name}</title>

      <link
        rel="stylesheet"
        href="/output.css"
      >
    </head>


    <body class="min-h-screen bg-gray-100">

      <header class="bg-indigo-700 text-white py-8">

        <div class="max-w-4xl mx-auto px-6">

          <a
            href="/"
            class="text-indigo-200 hover:text-white"
          >
            ← Back to Club Directory
          </a>

        </div>

      </header>


      <main class="max-w-4xl mx-auto px-6 py-12">

        <div class="bg-white rounded-xl shadow-lg p-8">

          <p
            class="text-sm font-semibold text-indigo-600 uppercase tracking-wide"
          >
            Student Organization
          </p>

          <h1
            class="mt-2 text-4xl font-bold text-gray-900"
          >
            ${club.name}
          </h1>


          <p
            class="mt-6 text-lg text-gray-600 leading-relaxed"
          >
            ${club.description}
          </p>


          <div class="mt-8 bg-gray-50 rounded-lg p-5">

            <p class="text-sm text-gray-500">
              Meeting Schedule
            </p>

            <p class="mt-1 text-xl font-semibold text-gray-800">
              ${club.meetingDay}
            </p>

          </div>


          <a
            href="/"
            class="inline-block mt-8 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Back to Directory
          </a>

        </div>

      </main>

    </body>

    </html>
  `);
});


// ==========================
// JSON API
// ==========================
app.get('/api/clubs', (req, res) => {
  res.json(clubs);
});


// ==========================
// GENERAL 404 PAGE
// ==========================
app.use((req, res) => {

  res.status(404).send(`
    <!DOCTYPE html>
    <html lang="en">

    <head>
      <meta charset="UTF-8">

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
      >

      <title>404 - Not Found</title>

      <link
        rel="stylesheet"
        href="/output.css"
      >
    </head>


    <body
      class="min-h-screen bg-gray-100 flex items-center justify-center"
    >

      <div
        class="bg-white rounded-xl shadow-lg p-10 text-center max-w-md"
      >

        <p class="text-6xl font-bold text-indigo-600">
          404
        </p>

        <h1 class="mt-4 text-2xl font-bold text-gray-900">
          Page Not Found
        </h1>

        <p class="mt-3 text-gray-600">
          The page you are looking for does not exist.
        </p>

        <a
          href="/"
          class="inline-block mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
        >
          Return to Club Directory
        </a>

      </div>

    </body>

    </html>
  `);
});


// ==========================
// START SERVER
// ==========================
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});