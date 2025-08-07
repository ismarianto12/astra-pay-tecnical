import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NoteListComponent } from './components/note-list/note-list.component';
import { NoteCreateComponent } from './components/note-create/note-create.component';
import { NoteEditComponent } from './components/note-edit/note-edit.component';
import { NoteViewComponent } from './components/note-view/note-view.component';

const routes: Routes = [
  { path: 'notes', component: NoteListComponent },
  { path: 'notes/create', component: NoteCreateComponent },
  { path: 'notes/edit/:id', component: NoteEditComponent },
  { path: 'notes/view/:id', component: NoteViewComponent },
  { path: '', redirectTo: 'notes', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }