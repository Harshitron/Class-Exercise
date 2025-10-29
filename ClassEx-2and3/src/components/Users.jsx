
import React, { useState } from 'react';
import UserProfile from './UserProfile.jsx';
import { useList } from '../context.jsx';


export default function Users () {
    const dicebearBase = 'https://api.dicebear.com/6.x/bottts/svg?seed=';
    const { state, dispatch } = useList();

    React.useEffect(() => {
        if (state.items.length === 0) {
            const defaultUsers = [
                { id: 1, name: 'Harshit', avatar: `${dicebearBase}${encodeURIComponent('Harshit')}`, bio: 'FullStack developer — likes React and clean UI.' },
                { id: 2, name: 'Luvisha', avatar: `${dicebearBase}${encodeURIComponent('Luvisha')}`, bio: 'Designer and coffee lover.' },
                { id: 3, name: 'Ridhima', avatar: `${dicebearBase}${encodeURIComponent('Ridhima')}`, bio: 'Fullstack dev exploring React.' },
                { id: 4, name: 'Darshan', avatar: `${dicebearBase}${encodeURIComponent('Darshan')}`, bio: 'Enthusiastic about UI/UX design.' },
                { id: 5, name: 'Rohan', avatar: `${dicebearBase}${encodeURIComponent('Rohan')}`, bio: 'Backend developer and database expert.' },
            ];
            defaultUsers.forEach(user => {
                dispatch({ type: 'ADD_ITEM', payload: user });
            });
        }
    }, [state.items.length, dispatch]);

    const updateUser = (index, updates) => {
        const updated = { ...state.items[index], ...updates };
        dispatch({ type: 'REMOVE_ITEM', payload: index });
        dispatch({ type: 'ADD_ITEM', payload: updated });
    };

    const removeUser = (index) => dispatch({ type: 'REMOVE_ITEM', payload: index });

    const [form, setForm] = React.useState({ name: '', bio: '' });
    const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    const handleAdd = (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        const newUser = {
            id: Date.now(),
            name: form.name,
            bio: form.bio,
            avatar: `${dicebearBase}${encodeURIComponent(form.name)}`
        };
        dispatch({ type: 'ADD_ITEM', payload: newUser });
        setForm({ name: '', bio: '' });
    };

    return (
        <div className="p-4">
            <form onSubmit={handleAdd} className="mb-6 flex flex-col sm:flex-row gap-2 items-start sm:items-end">
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name"
                    className="border rounded px-2 py-1 mr-2"
                    required
                />
                <input
                    type="text"
                    name="bio"
                    value={form.bio}
                    onChange={handleChange}
                    placeholder="Bio"
                    className="border rounded px-2 py-1 mr-2"
                />
                <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded">Add User</button>
            </form>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {state.items.map((u, idx) => (
                    <div key={u.id ?? idx}>
                        <UserProfile
                            name={u.name}
                            avatar={u.avatar}
                            bio={u.bio}
                            onUpdate={(updates) => updateUser(idx, updates)}
                        />
                        <div className="flex justify-end mt-2">
                            <button onClick={() => removeUser(idx)} className="text-sm text-red-600">Remove</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}