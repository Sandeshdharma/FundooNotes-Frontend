import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';

import { Searchbar } from '../searchbar/searchbar';
import { SidenavService } from '../../services/sidenav.service';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatMenuModule,
    MatDividerModule,
    Searchbar
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {

  private sidenavService = inject(SidenavService);
  private router = inject(Router);
  private notesService = inject(NotesService);

  gridView = this.sidenavService.gridView;

  userEmail = localStorage.getItem('email') ?? '';

  userInitial = this.userEmail ? this.userEmail.charAt(0).toUpperCase() : '?';
  
  userName = this.userEmail ? 
    this.userEmail.split('@')[0].charAt(0).toUpperCase() + this.userEmail.split('@')[0].slice(1) : 
    'User';

  toggleSidenav(): void {

    this.sidenavService.toggle();

  }

  refreshNotes(): void {
    this.notesService.reloadCurrentView();
  }

  toggleView(): void {

    this.sidenavService.toggleView();

  }

  signOut(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  addAccount(): void {
    localStorage.clear();
    this.router.navigate(['/signup']);
  }

}