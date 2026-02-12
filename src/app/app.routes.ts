import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login.component';
import { RegisterComponent } from './features/auth/register.component';
import { AdminLayoutComponent } from './features/admin/admin-layout.component';
import { AdminAppsComponent } from './features/admin/apps/admin-apps.component';
import { AdminWebsitesComponent } from './features/admin/websites/admin-websites.component';
import { AdminGamesComponent } from './features/admin/games/admin-games.component';
import { AdminCollaboratorsComponent } from './features/admin/collaborators/admin-collaborators.component';
import { AdminDashboardComponent } from './features/admin/dashboard/admin-dashboard.component';
import { UserLayoutComponent } from './features/user/user-layout.component';
import { UserInfoComponent } from './features/user/info/user-info.component';
import { UserAppsComponent } from './features/user/apps/user-apps.component';
import { UserWebsitesComponent } from './features/user/websites/user-websites.component';
import { UserGamesComponent } from './features/user/games/user-games.component';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'user/info', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { 
    path: 'admin', 
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'apps', component: AdminAppsComponent },
      { path: 'websites', component: AdminWebsitesComponent },
      { path: 'games', component: AdminGamesComponent },
      { path: 'collaborators', component: AdminCollaboratorsComponent }
    ]
  },
  {
    path: 'user',
    component: UserLayoutComponent,
    children: [
      { path: '', redirectTo: 'info', pathMatch: 'full' },
      { path: 'info', component: UserInfoComponent },
      { path: 'apps', component: UserAppsComponent },
      { path: 'websites', component: UserWebsitesComponent },
      { path: 'games', component: UserGamesComponent }
    ]
  },
  { path: '**', redirectTo: 'user/info' }
];
