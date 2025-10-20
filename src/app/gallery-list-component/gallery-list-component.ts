import {Component, OnInit} from '@angular/core';
import {Art} from '../Shared/Models/art';
import {artData} from '../Shared/Data';
import {NgForOf} from '@angular/common';
import {RouterLink} from '@angular/router';
import {GalleryDetailComponent} from '../gallery-detail-component/gallery-detail-component';

@Component({
  selector: 'app-gallery-list-component',
  imports: [
    NgForOf,
    RouterLink,
    GalleryDetailComponent
  ],
  templateUrl: './gallery-list-component.html',
  styleUrl: './gallery-list-component.css'
})
export class GalleryListComponent {

  artList: Art[] = artData;

  selectedArt? : Art;
  selectArt(art:Art): void {
    this.selectedArt = art;
  }

}
