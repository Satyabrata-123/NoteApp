const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// In-memory storage for notes
let notes = [];
let nextId = 1;

// Get all notes
app.get('/notes', (req, res) => {
    res.json(notes);
});

// Get note by ID
app.get('/notes/:id', (req, res) => {
    const note = notes.find(n => n.id === parseInt(req.params.id));
    if (!note) {
        return res.status(404).json({ error: 'Note not found' });
    }
    res.json(note);
});

// Create new note
app.post('/notes', (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
    }

    const note = {
        id: nextId++,
        title,
        content,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    notes.push(note);
    res.status(201).json(note);
});

// Update note
app.put('/notes/:id', (req, res) => {
    const noteIndex = notes.findIndex(n => n.id === parseInt(req.params.id));

    if (noteIndex === -1) {
        return res.status(404).json({ error: 'Note not found' });
    }

    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
    }

    notes[noteIndex] = {
        ...notes[noteIndex],
        title,
        content,
        updatedAt: new Date().toISOString()
    };

    res.json(notes[noteIndex]);
});

// Delete note
app.delete('/notes/:id', (req, res) => {
    const noteIndex = notes.findIndex(n => n.id === parseInt(req.params.id));

    if (noteIndex === -1) {
        return res.status(404).json({ error: 'Note not found' });
    }

    const deletedNote = notes.splice(noteIndex, 1)[0];
    res.json({ message: 'Note deleted', note: deletedNote });
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', notesCount: notes.length });
});



app.listen(PORT, () => {
    console.log(`Notes API running on port ${PORT}`);
});