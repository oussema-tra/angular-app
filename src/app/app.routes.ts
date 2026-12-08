import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { Notifications } from './components/notifications/notifications';
import { Profile } from './components/profile/profile';
import { Friends } from './components/friends/friends';
import { Errorpage } from './components/errorpage/errorpage';

export const routes: Routes = [
    {path:'', redirectTo:'conflist',pathMatch:'full'},
    {path:'conflist', component: ConferenceList},
    {path:'notif', component: Notifications},
    {path:'profile', component: Profile},
    {path:'friends', component: Friends},
    {path:'**', component:Errorpage },

];
