export default function ProjectOverview() {
  return (
    <div className="project-details">
      <section id="overview" aria-labelledby="overview-title">
        <h2 id="overview-title">Project overview</h2>
        <p>
          SharedCodeInterface is a web programming project that demonstrates how
          multiple browsers can edit the same JavaScript document in real time.
          Participants enter a display name, join a shared room, and see who else
          is working in the editor.
        </p>
        <dl className="project-facts">
          <div><dt>Student</dt><dd>KUMAR DIPU</dd></div>
          <div><dt>Student ID</dt><dd>202637611</dd></div>
        </dl>
      </section>
      <section id="architecture" aria-labelledby="architecture-title">
        <h2 id="architecture-title">System architecture</h2>
        <dl className="architecture">
          <div><dt>Client interface</dt><dd>React renders the workspace. Monaco provides JavaScript syntax highlighting and editing.</dd></div>
          <div><dt>Document synchronization</dt><dd>Yjs merges edits from multiple clients. Its awareness protocol tracks participants.</dd></div>
          <div><dt>Server and deployment</dt><dd>Express serves the application. Socket.IO relays collaboration updates. Docker packages the client and server together.</dd></div>
        </dl>
        <p className="project-note">The application uses one shared room and stores the document in server memory. Treat the room as public and copy any work you want to keep before the server restarts.</p>
      </section>
      <section id="source" aria-labelledby="source-title">
        <h2 id="source-title">Source code</h2>
        <p>Open the main project files as plain text.</p>
        <ul className="source-list">
          <li><a href="/source/app">React workspace (App.jsx)</a></li>
          <li><a href="/source/overview">Academic overview (ProjectOverview.jsx)</a></li>
          <li><a href="/source/styles">Responsive styles (App.css)</a></li>
          <li><a href="/source/server">Collaboration server (server.js)</a></li>
          <li><a href="/source/docker">Container setup (Dockerfile)</a></li>
        </ul>
        <p><a href="https://github.com/darkspirit99/shared_code_interface">SharedCodeInterface GitHub repository</a></p>
      </section>
    </div>
  )
}
