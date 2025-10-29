import React, { useEffect, useState } from 'react'

function Avatar({ src, name }) {
  const [errored, setErrored] = useState(false)
  useEffect(() => setErrored(false), [src])
  if (!src || errored) {
    const initials = (name || 'U').split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase()
    return (
      <div className="w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xl font-semibold text-gray-700">{initials}</div>
    )
  }

  return (
    <img
      src={src}
      onError={() => setErrored(true)}
      alt={name + " avatar"}
      className="w-24 h-24 rounded-full object-cover"
    />
  )
}

export default function UserProfile({ name = 'User', avatar = '', bio = '', onUpdate }) {
  const update = onUpdate ?? (() => {})

  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name, avatar, bio })

  useEffect(() => {
    setForm({ name, avatar, bio })
  }, [name, avatar, bio])

  const handle = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const save = () => { update(form); setEditing(false) }
  const cancel = () => { setForm({ name, avatar, bio }); setEditing(false) }

  const displayName = editing ? form.name : name
  const displayBio = editing ? form.bio : bio
  const displayAvatar = editing ? form.avatar : avatar

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 border border-gray-100 dark:border-gray-700">
  <div className="flex items-center gap-4">
  <Avatar src={displayAvatar} name={displayName} />
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{displayName}</h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{displayBio}</p>
            </div>
            <div>
              <button
                onClick={() => setEditing(e => !e)}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
              >
                {editing ? 'Close' : 'Edit'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {editing && (
        <div className="mt-4 space-y-3">
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-300">Name</label>
            <input name="name" value={form.name} onChange={handle} className="mt-1 w-full rounded border px-3 py-2 text-sm bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700" />
          </div>
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-300">Avatar URL</label>
            <input name="avatar" value={form.avatar} onChange={handle} className="mt-1 w-full rounded border px-3 py-2 text-sm bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700" />
          </div>
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-300">Bio</label>
            <textarea name="bio" value={form.bio} onChange={handle} rows={3} className="mt-1 w-full rounded border px-3 py-2 text-sm bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700" />
          </div>

          <div className="flex gap-2 justify-end">
            <button onClick={cancel} className="px-3 py-1 rounded border text-sm">Cancel</button>
            <button onClick={save} className="px-3 py-1 rounded bg-green-600 text-white text-sm">Save</button>
          </div>
        </div>
      )}
    </div>
  )
}
