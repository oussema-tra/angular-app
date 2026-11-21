import { Component, signal } from '@angular/core';
import {FormsModule} from '@angular/forms';
@Component({
  imports: [FormsModule],
  selector: 'app-friends',
  styleUrl: './friends.css',
  templateUrl: './friends.html',
})
export class Friends {
  friends = signal ([
    {name:'sami'},
    {name:'Ahmed'},
    {name:'sarra'}
  ]);
}
