# React + Vite + Mirage JS
A project to track baby vaccines. 
Created withe Vite - react template for UI and Mirage Js as mock server

## Run Project
command `npm run dev`

## Mock Server - 
### json-server
you can start the json-server with single index file (.js or .cjs) or multiple JSON files or single placeholder json file
command `npx json-server src/server/data/index.js --port 5000`
or `npm run mock`

### Mirage JS
currently project uses Mirage JS server.  no need to run explit comand to start the server.
Mirage JS is an API mocking library that runs directly in the client browser, allowing frontend developers to simulate complete backend behavior without a real server. However the data resets to static json/js on browser refresh.

