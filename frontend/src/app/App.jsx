import './App.css'
import ProjectOverview from './ProjectOverview.jsx'
import { Editor } from '@monaco-editor/react'
import { MonacoBinding } from 'y-monaco'
import { useEffect, useRef, useState } from 'react'
import * as Y from 'yjs'
import { SocketIOProvider } from 'y-socket.io'

export default function App() {
  const [name, setName] = useState(() => (
    new URLSearchParams(window.location.search).get('name')?.trim().slice(0, 40) || ''
  ))
  const workspaceHeading = useRef(null)
  const focusWorkspace = useRef(false)
  const [draft, setDraft] = useState('')
  const [editor, setEditor] = useState(null)
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('Connecting')

  useEffect(() => {
    if (!name || !editor) return

    const doc = new Y.Doc()
    const provider = new SocketIOProvider(window.location.origin, 'room-name', doc, {
      autoConnect: false,
    })
    const binding = new MonacoBinding(
      doc.getText('monaco'), editor.getModel(), new Set([editor]), provider.awareness,
    )
    const updateUsers = () => {
      const participants = Array.from(provider.awareness.getStates(), ([id, state]) =>
        ({ id, name: state?.user?.userName }),
      ).filter(user => typeof user.name === 'string' && user.name.trim())
      setUsers(participants)
    }
    const onConnect = () => setStatus('Connected')
    const onDisconnect = () => setStatus('Reconnecting')
    provider.awareness.on('change', updateUsers)
    provider.awareness.setLocalStateField('user', { userName: name })
    provider.socket.on('connect', onConnect)
    provider.socket.on('disconnect', onDisconnect)
    provider.socket.on('connect_error', onDisconnect)
    provider.connect()

    return () => {
      provider.socket.off('connect', onConnect)
      provider.socket.off('disconnect', onDisconnect)
      provider.socket.off('connect_error', onDisconnect)
      provider.awareness.off('change', updateUsers)
      provider.awareness.setLocalState(null)
      binding.destroy()
      provider.destroy()
      doc.destroy()
    }
  }, [name, editor])

  useEffect(() => {
    if (name && focusWorkspace.current) {
      workspaceHeading.current?.focus()
      focusWorkspace.current = false
    }
  }, [name])

  function join(event) {
    event.preventDefault()
    const displayName = draft.trim()
    if (!displayName) return
    const url = new URL(window.location.href)
    url.searchParams.set('name', displayName)
    window.history.replaceState(null, '', url)
    focusWorkspace.current = true
    setName(displayName)
  }

  return (
    <div className="shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="top">
        <span className="brand"><span aria-hidden="true">{'</>'}</span> SharedCodeInterface</span>
        <nav className="site-nav" aria-label="Project">
          <a href="#overview">Overview</a>
          <a href="#architecture">Architecture</a>
          <a href="#source">Source code</a>
        </nav>
        {name && <span className="status" data-connected={status === 'Connected'} role="status">{status}</span>}
      </header>
      <main id="main-content" tabIndex={-1}>
        {!name ? (
          <div className="landing">
            <div>
              <h1>SharedCodeInterface</h1>
              <p>A real-time collaborative JavaScript editor for pair programming and classroom demonstrations.</p>
            </div>
            <form className="join" onSubmit={join}>
              <h2>Join the workspace</h2>
              <label htmlFor="display-name">Display name</label>
              <input id="display-name" autoComplete="nickname" aria-describedby="room-description" value={draft} onChange={event => setDraft(event.target.value)} maxLength={40} required />
              <button disabled={!draft.trim()}>Join workspace</button>
              <p id="room-description">This is a shared room. Everyone who joins can see and edit the code.</p>
            </form>
          </div>
        ) : (
          <div className="workspace">
            <section className="editor" aria-label="Shared code editor">
              <h1 ref={workspaceHeading} tabIndex={-1}>Shared JavaScript</h1>
              <p className="keyboard-help">In the editor, press F1 for commands. To move focus out, use the command Toggle Tab Key Moves Focus, then press Tab.</p>
              <div className="editor-body">
                <Editor
                  height="100%"
                  defaultLanguage="javascript"
                  theme="vs-dark"
                  onMount={setEditor}
                  options={{ ariaLabel: 'Shared JavaScript', automaticLayout: true, minimap: { enabled: false } }}
                />
              </div>
            </section>
            <aside className="people">
              <h2>In the room <span>{users.length}</span></h2>
              <ul>{users.map(user => <li key={user.id}>{user.name}</li>)}</ul>
            </aside>
          </div>
        )}
        <ProjectOverview />
      </main>
    </div>
  )
}
