import {Component, Input, OnInit} from '@angular/core';
import {NgIf} from '@angular/common';
import {Art} from '../Shared/Models/art';
import {ActivatedRoute} from '@angular/router';
import {artData} from '../Shared/Data';
import {ArtService} from '../Services/art-service';

@Component({
  selector: 'app-gallery-detail-component',
  imports: [
    NgIf
  ],
  templateUrl: './gallery-detail-component.html',
  styleUrl: './gallery-detail-component.css'
})
export class GalleryDetailComponent implements OnInit{

  @Input() data?: Art;
  art?: Art;
  artData: Art[] = [];

  constructor(
    private route: ActivatedRoute,
    private artService: ArtService
  ) {}

  ngOnInit():void {
    this.artService.getArtPieces().subscribe(art => {
      this.artData = art;

      this.route.paramMap.subscribe(params => {
        const id = Number(params.get('id'));
        this.art = this.artData.find(a => a.id === id);

      })
    })
  }

}
