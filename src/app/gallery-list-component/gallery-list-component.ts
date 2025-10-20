import {Component, OnInit} from '@angular/core';
import {Art} from '../../art';
import {NgForOf} from '@angular/common';
import {RouterLink} from '@angular/router';
import {GalleryDetailComponent} from '../gallery-detail-component/gallery-detail-component';
import {ArtService} from '../Services/art-service';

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
export class GalleryListComponent implements OnInit{

  artList: Art[] = [];
  selectedArt? : Art;

  constructor(private artService:ArtService) {}

  ngOnInit(): void {
      this.artList = this.artService.getArtPieces();
  }

  selectArt(art:Art): void {
    this.selectedArt = art;
  }

}
