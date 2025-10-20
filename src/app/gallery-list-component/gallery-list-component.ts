import {Component, OnInit} from '@angular/core';
import {Art} from '../Shared/Models/art';
import {artData} from '../Shared/Data';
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

  constructor(private artService:ArtService) {
  }

  ngOnInit(): void {
      this.artService.getArtPieces().subscribe({
        next: (art: Art[]) => this.artList = art,
        error:err => console.error("Error fetching Art Pieces", err),
        complete:() => console.log("Art data fetch complete!")
      })
  }

  selectedArt? : Art;
  selectArt(art:Art): void {
    this.selectedArt = art;
  }

}
