import { Gif } from '../interfaces/gif.interface';
import { GiphyItem } from '../interfaces/giphy.interfaces';

export class GiphyMapper {
  // MISMA FUNCION CON RETURN IMPLICITO
  // static mapGiphyItemToGif = (item: GiphyItem): Gif => ({
  //   id: item.id,
  //   title: item.title,
  //   url: item.images.original.url,
  // });

  static mapGiphyItemToGif = (item: GiphyItem): Gif => {
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url,
    };
  };

  static mapGiphyItemsToGifsArray = (items: GiphyItem[]): Gif[] => {
    return items.map(this.mapGiphyItemToGif);
  };
}
