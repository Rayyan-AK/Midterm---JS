import { Injectable } from '@angular/core';
import {artData} from '../Shared/Data';
import {Art} from '../Shared/Models/art';
import {Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ArtService {
  private gallery:Art[] = artData;

  constructor() { }

  getArtPieces(): Observable<Art[]> {
    return of(this.gallery);
  }

  getArtPieceById(id: number): Observable<Art | undefined> {
    return of(this.gallery.find(art => art.id === id));
  }
}
