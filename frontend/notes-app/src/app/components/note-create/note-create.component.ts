import { Component, OnInit } from '@angular/core';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-note-create',
  templateUrl: './note-create.component.html',
  styleUrls: []
})
export class NoteCreateComponent implements OnInit {
  note: Note = {
    title: '',
    content: ''
  };

  constructor(private noteService: NoteService, private router: Router) { }

  ngOnInit(): void {
  }

  createNote(): void {
    this.noteService.createNote(this.note).subscribe(
      () => {
        this.router.navigate(['/notes']);
      },
      error => {
        console.error('Error creating note:', error);
      }
    );
  }
}