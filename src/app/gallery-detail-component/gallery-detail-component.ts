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
export class GalleryDetailComponent implements OnInit {

  private _art: any;
  @Input() set art(value:any) {
    this._art = value;
  }

  get art(): any {
    return this._art;
  }

  constructor(
    private route: ActivatedRoute,
    private artServices: ArtService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.art = this.artServices.getArtPieceById(id);
    })
  }


}
