import {Component, Input, OnInit} from '@angular/core';
import {NgIf} from '@angular/common';
import {Art} from '../Shared/Models/art';
import {ActivatedRoute} from '@angular/router';
import {artData} from '../Shared/Data';

@Component({
  selector: 'app-gallery-detail-component',
  imports: [
    NgIf
  ],
  templateUrl: './gallery-detail-component.html',
  styleUrl: './gallery-detail-component.css'
})
export class GalleryDetailComponent implements OnInit{

  art?:Art

  constructor(private route: ActivatedRoute) {
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.art = artData.find(a => a.id === id);
  }

  @Input() data?: Art;
}
