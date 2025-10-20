import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import {provideRouter, Routes} from '@angular/router';
import {GalleryListComponent} from './app/gallery-list-component/gallery-list-component';
import {PageNotFoundComponent} from './app/page-not-found-component/page-not-found-component';
import {GalleryDetailComponent} from './app/gallery-detail-component/gallery-detail-component';

const routes: Routes = [
  { path:'', redirectTo: '/art', pathMatch: 'full' },
  { path: 'art', component: GalleryListComponent },
  { path: 'art/:id', component: GalleryDetailComponent },
  { path: '**', component:PageNotFoundComponent }
]

bootstrapApplication(App, {
  providers: [provideRouter(routes)]
}).then(r => console.log('Bootstrap successful'));
