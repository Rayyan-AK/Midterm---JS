import {Component, Input, OnInit} from '@angular/core';
import {NgIf} from '@angular/common';
import {Art} from '../../art';
import {ActivatedRoute} from '@angular/router';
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

  constructor(
    private route: ActivatedRoute,
    private artService: ArtService
  ) {}

  ngOnInit():void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.art = this.artService.getArtPieceById(id);

  }

}
