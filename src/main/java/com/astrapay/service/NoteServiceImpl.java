package com.astrapay.service;

import com.astrapay.dto.Notes;
import com.astrapay.entity.NotesEntity;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class NoteServiceImpl implements NoteService {
    private final Map<Long, Notes> notes = new HashMap<>();
    private final AtomicLong idGenerator = new AtomicLong();

    @Override
    public List<Notes> getAllNotes() {
        return new ArrayList<>(notes.values());
    }
    @Override
    public Notes createNote(Notes dto) {
        Long id = idGenerator.incrementAndGet();
        Notes note = new Notes(id, dto.getTitle(), dto.getContent());
        notes.put(id, note);
        return note;
    }
    @Override
    public Optional<Notes> updateNote(Long id, NotesEntity dto) {
        Notes existingNote = notes.get(id);
        if (existingNote == null) {
            return Optional.empty();
        }
        existingNote.setTitle(dto.getTitle());
        existingNote.setContent(dto.getContent());
        return Optional.of(existingNote);
    }

    @Override
    public Optional<Notes> getNote(Long id) {
        return Optional.ofNullable(notes.get(id));
    }

    @Override
    public boolean deleteNote(Long id) {
        return notes.remove(id) != null;
    }
}
