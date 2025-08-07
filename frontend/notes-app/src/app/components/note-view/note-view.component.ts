import { Component, OnInit } from '@angular/core';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-note-view',
  templateUrl: './note-view.component.html',
  styleUrls: []
})
export class NoteViewComponent implements OnInit {
  note: Note = {
    title: '',
    content: ''
  };

  constructor(
    private noteService: NoteService,
    private route: ActivatedRoute,
    private router: Router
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
}