import { Component, OnInit } from '@angular/core';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note.model';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-note-edit',
  templateUrl: './note-edit.component.html',
  styleUrls: []
})
export class NoteEditComponent implements OnInit {
  note: Note = {
    title: '',
    content: ''
  };

  constructor(
    private noteService: NoteService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.getNote(this.route.snapshot.params['id']);
  }

  getNote(id: number): void {
    this.noteService.getNote(id).subscribe(
      data => {
        this.note = data;
      },
      error => {
        console.error('Error fetching note:', error);
      }
    );
  }

  updateNote(): void {
    this.noteService.updateNote(this.note.id!, this.note).subscribe(
      () => {
        this.router.navigate(['/notes']);
      },
      error => {
        console.error('Error updating note:', error);
      }
    );
  }
}