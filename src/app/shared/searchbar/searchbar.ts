import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule, FormControl } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-searchbar',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './searchbar.html',
  styleUrl: './searchbar.scss'
})
export class Searchbar implements OnInit {

  searchControl = new FormControl('');

  ngOnInit(): void {

    this.searchControl.valueChanges.subscribe(value => {

      console.log('Search Text : ', value);

    });

  }

}