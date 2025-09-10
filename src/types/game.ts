export interface RawImage {
    image: string; // image URL or path
  }
  
  export interface GameImageData extends RawImage {
    show: boolean;
    matched: boolean;
  }
  