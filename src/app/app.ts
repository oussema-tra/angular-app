import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Navbar } from './components/navbar/navbar';
import { Profile } from './components/profile/profile';
import { Footer } from './components/footer/footer';
import { Friends } from './components/friends/friends';

@Component({
  imports: [RouterOutlet, Header, Navbar, Profile, Friends,Notification,Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('platformconf');
}
