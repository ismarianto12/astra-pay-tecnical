package com.astrapay.service;

import com.astrapay.dto.Notes;
import com.astrapay.entity.NotesEntity;

import java.util.List;
import java.util.Optional;

public interface NoteService {
    List<Notes> getAllNotes();
    Notes createNote(Notes dto);
    Optional<Notes> getNote(Long id);
    boolean deleteNote(Long id);
    Optional<Notes> updateNote(Long id, NotesEntity dto);
}
