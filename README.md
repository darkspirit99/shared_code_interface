# SharedCodeInterface

A shared JavaScript workspace built with React, Monaco, Yjs and Socket.IO. Open
the same URL in two browsers and join under different names to collaborate.
Participants share one room. The server keeps the document in memory.

## Academic overview

- **Student** KUMAR DIPU
- **Student ID** 202637611

SharedCodeInterface demonstrates collaborative editing in a browser. The React
client renders a Monaco editor. Yjs merges concurrent changes and tracks
participant presence. The Express server serves the client and uses Socket.IO
to exchange collaboration updates.

### Source map

| Path | Purpose |
| --- | --- |
| [App.jsx](frontend/src/app/App.jsx) | Join form, shared editor, and participant list |
| [ProjectOverview.jsx](frontend/src/app/ProjectOverview.jsx) | Student attribution, architecture, and source links |
| [App.css](frontend/src/app/App.css) | Responsive layout and keyboard focus styles |
| [server.js](backend/server.js) | WebSocket collaboration and source views |
| [Dockerfile](Dockerfile) | Application build and container runtime |

### Demonstration

Open the application in two browser windows, join using different display
names, and type in each editor. Confirm that both windows show the same text
and both names. The document is held in memory and is cleared when the server
restarts.

## Run with Node.js 22.12 or later

From the project root:

```sh
npm --prefix frontend ci
npm --prefix frontend run build
npm --prefix backend ci
npm --prefix backend start
```

Open http://127.0.0.1:3000. For development, keep the backend running and
start Vite with `npm --prefix frontend run dev`. Vite proxies the collaboration
connection to the backend on port 3000.

## Run with Docker

```sh
docker build -t sharedcodeinterface .
docker run --rm -p 127.0.0.1:3000:3000 sharedcodeinterface
```

For online hosting, deploy the container on a Node-compatible host that
supports WebSockets. GitHub Pages serves static files and cannot run the
collaboration server.
