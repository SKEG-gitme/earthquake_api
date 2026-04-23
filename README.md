# Earthquake Node.js API

# Live Cloud URL
https://earthquake-api-0ofs.onrender.com
** Please add an end point:** https://earthquake-api-0ofs.onrender.com/api/topics

## Postman Documentation
https://documenter.getpostman.com/view/54173776/2sBXqDuPpU

## Task
The challenge was to build a secure REST API for a dataset of over 1,000 earthquakes. The primary hurdles were implementing JWT authentication, handling real-time data fetching from USGS, and managing port conflicts in a cloud environment.

## Description
I developed a Node.js/Express API using JWT for secure user sessions. The API fetches over 1,000 live earthquake records from the USGS GeoJSON API. It includes custom middleware for authentication and implements pagination to handle large datasets efficiently.

## Installation
1. **Install Dependencies:**
   `npm install express axios jsonwebtoken`

2. **Start the Server:**
   `node server.js`

## Usage
- **Authentication:** Send a POST request to `/api/login` with admin credentials to receive a JWT token.
- **Public Data:** Access `GET /api/topics?page=1` to view paginated earthquake data (20 per page).
- **Admin CRUD:** Use the Bearer Token to POST, PUT, or DELETE earthquake records at `/api/topics`.

## Hosting
Hosted on the Qwasar/DoCode Cloud Environment.

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
