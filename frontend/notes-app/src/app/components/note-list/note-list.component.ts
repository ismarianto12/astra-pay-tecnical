import { Component, OnInit } from '@angular/core';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-note-list',
  templateUrl: './note-list.component.html',
  styleUrls: []
})
export class NoteListComponent implements OnInit {
  notes: any = [];

  constructor(private noteService: NoteService, private router: Router) { }

  ngOnInit(): void {
    this.loadNotes();
  }

  loadNotes(): void {
    this.noteService.getNotes().subscribe(
      (data: any) => {
        console.log('Notes fetched successfully:', data);
        this.notes = data.data;
      },
      error => {
        console.error('Error fetching notes:', error);
      }
    );
  }

  deleteNote(id: number): void {
    if (confirm('Are you sure you want to delete this note?')) {
      this.noteService.deleteNote(id).subscribe(
        () => {
          this.loadNotes(); // Refresh list after deletion
        },
        error => {
          console.error('Error deleting note:', error);
        }
      );
    }
  }
}