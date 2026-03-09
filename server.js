<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>URL Shortener</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="container">
    <h1>URL Shortener</h1>

    <section class="shorten-section">
      <h2>Create Short Link</h2>
      <form id="shorten-form">
        <input
          type="text"
          id="url-input"
          placeholder="Enter long URL (https://...)"
        />
        <button type="submit">Shorten</button>
      </form>
      <p id="error" class="error"></p>
      <div id="result" class="result"></div>
    </section>

    <section class="dashboard-section">
      <h2>Link Dashboard</h2>
      <table>
        <thead>
          <tr>
            <th>Original URL</th>
            <th>Short URL</th>
            <th>Clicks</th>
          </tr>
        </thead>
        <tbody id="links-table-body">
          <!-- Rows inserted by JS -->
        </tbody>
      </table>
    </section>
  </div>

  <script src="app.js"></script>
</body>
</html>
