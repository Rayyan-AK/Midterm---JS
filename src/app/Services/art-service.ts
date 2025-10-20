import { Injectable } from '@angular/core';
import {Art} from '../../art';

@Injectable({
  providedIn: 'root'
})
export class ArtService {
  private gallery:Art[] = [
    {
      id: 1,
      name: 'Starry Night',
      artist: 'Vincent van Gogh',
      yearCreated: 1889,
      description: 'A famous painting depicting a swirling night sky above a quiet town.',
      imageUrl: 'assets/Image2.jpg'
    },
    {
      id: 2,
      name: 'Mona Lisa',
      artist: 'Leonardo da Vinci',
      yearCreated: 1503,
      description: 'A portrait of a woman with a mysterious smile, painted by Leonardo da Vinci.',
      imageUrl: 'assets/Image3.png'
    },
    {
      id: 3,
      name: 'The Persistence of Memory',
      artist: 'Salvador Dalí',
      yearCreated: 1931,
      description: 'A surreal painting by Salvador Dalí, featuring melting clocks in a desert landscape.',
      imageUrl: 'assets/Image1.jpg'
    }
  ];

  constructor() { }

  getArtPieces(): Art[]{
    return this.gallery;
  }

  getArtPieceById(id: number): Art | undefined {
    return this.gallery.find(art => art.id === id);
  }
}
