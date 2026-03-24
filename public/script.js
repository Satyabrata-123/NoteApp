let notes = [];

// Load notes when page loads
document.addEventListener('DOMContentLoaded', loadNotes);

async function loadNotes() {
    try {
        const response = await fetch('/notes');
        notes = await response.json();
        displayNotes();
    } catch (error) {
        console.error('Error loading notes:', error);
    }
}

function displayNotes() {
    const notesList = document.getElementById('notesList');
    notesList.innerHTML = '';

    notes.forEach(note => {
        const noteDiv = document.createElement('div');
        noteDiv.className = 'note';
        noteDiv.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <div class="note-actions">
                <button class="edit-btn" onclick="editNote(${note.id})">Edit</button>
                <button class="delete-btn" onclick="deleteNote(${note.id})">Delete</button>
            </div>
        `;
        notesList.appendChild(noteDiv);
    });
}

async function addNote() {
    const title = document.getElementById('noteTitle').value;
    const content = document.getElementById('noteContent').value;

    if (!title || !content) {
        alert('Please fill in both title and content');
        return;
    }

    try {
        const response = await fetch('/notes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, content })
        });

        if (response.ok) {
            document.getElementById('noteTitle').value = '';
            document.getElementById('noteContent').value = '';
            loadNotes();
        }
    } catch (error) {
        console.error('Error adding note:', error);
    }
}

async function deleteNote(id) {
    if (!confirm('Are you sure you want to delete this note?')) {
        return;
    }

    try {
        const response = await fetch(`/notes/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadNotes();
        }
    } catch (error) {
        console.error('Error deleting note:', error);
    }
}

function editNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;

    const newTitle = prompt('Edit title:', note.title);
    const newContent = prompt('Edit content:', note.content);

    if (newTitle && newContent) {
        updateNote(id, newTitle, newContent);
    }
}

async function updateNote(id, title, content) {
    try {
        const response = await fetch(`/notes/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, content })
        });

        if (response.ok) {
            loadNotes();
        }
    } catch (error) {
        console.error('Error updating note:', error);
    }
}