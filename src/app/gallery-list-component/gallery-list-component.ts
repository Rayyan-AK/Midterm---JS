import {Component, OnInit} from '@angular/core';
import {Art} from '../../art';
import {NgForOf} from '@angular/common';
import {Router, RouterLink} from '@angular/router';
import {GalleryDetailComponent} from '../gallery-detail-component/gallery-detail-component';
import {ArtService} from '../Services/art-service';

@Component({
  selector: 'app-gallery-list-component',
  imports: [
    NgForOf,
    GalleryDetailComponent
  ],
  templateUrl: './gallery-list-component.html',
  styleUrl: './gallery-list-component.css'
})
export class GalleryListComponent implements OnInit{

  selectedArt? : Art;
  artList: Art[] = [];

  constructor(
    private artService:ArtService,
    private router:Router
  ) {}

  ngOnInit(): void {
    this.artList = this.artService.getArtPieces();
  }
  selectArt(id:number): void {
    this.selectedArt = this.artList.find(art => art.id === id);
    this.router.navigate(['/art', id]);
  }

}
