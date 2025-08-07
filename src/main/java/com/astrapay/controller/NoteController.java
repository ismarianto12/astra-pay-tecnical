package com.astrapay.controller;

import com.astrapay.dto.Notes;
import com.astrapay.entity.CustomResponse;
import com.astrapay.entity.NotesEntity;
import com.astrapay.service.NoteService;

import javax.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/notes")
public class NoteController {
    private final NoteService noteService;

    public NoteController(NoteService noteService) {
        this.noteService = noteService;
    }

    @GetMapping
    public ResponseEntity<CustomResponse<List<Notes>>> getAllNotes() {
        List<Notes> listdata = noteService.getAllNotes();
        CustomResponse<List<Notes>> response = new CustomResponse<>(listdata, 200, "Sukses ambil semua notes");
        return ResponseEntity.ok(response);
    }


    @PostMapping
    public ResponseEntity<CustomResponse<Notes>> createNote(@Valid @RequestBody Notes noteDto) {
        try {
            Notes response = noteService.createNote(noteDto);
            CustomResponse<Notes> save = new CustomResponse<>(response, 200, "Sukses simpan notes");
            return ResponseEntity.ok(save);
        } catch (Exception e) {
            CustomResponse<Notes> error = new CustomResponse<>(null, 500, "Gagal simpan notes: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<CustomResponse<Optional<Notes>>> update(
            @PathVariable long id,
            @Valid @RequestBody NotesEntity noteDto) {

        Optional<Notes> updatedNote = noteService.updateNote(id, noteDto);

        CustomResponse<Optional<Notes>> response = new CustomResponse<>(
                updatedNote,
                200,
                "Sukses update note"
        );

        return ResponseEntity.ok(response);
    }


    @GetMapping("/{id}")
    public ResponseEntity<Notes> getNote(@PathVariable Long id) {
        return noteService.getNote(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id) {
        boolean deleted = noteService.deleteNote(id);
        return deleted ? ResponseEntity.ok().build() : ResponseEntity.notFound().build();
    }
}
