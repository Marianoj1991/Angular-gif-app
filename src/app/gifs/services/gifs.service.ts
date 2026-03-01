import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interface';
import { GiphyMapper } from '../mapper/gif.mapper';
import { map, Observable, tap } from 'rxjs';

const LOCALSTORAGE_HISTORY_KEY = 'historyGifs';

const loadHistoryGifsFromStorage = () =>
  JSON.parse(localStorage.getItem(LOCALSTORAGE_HISTORY_KEY) ?? '{}');

@Injectable({ providedIn: 'root' })
export class GifService {
  private http = inject(HttpClient);
  trendingGifs = signal<Gif[]>([]);
  searchGifsResults = signal<Gif[]>([]);
  trendingGifsLoading = signal(true);

  searchHistory = signal<Record<string, Gif[]>>(loadHistoryGifsFromStorage());
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

  constructor() {
    this.loadTrendingGifs();
  }

  saveGifsToLocalStorage = effect(() => {
    const historyString = JSON.stringify(this.searchHistory());
    localStorage.setItem(LOCALSTORAGE_HISTORY_KEY, historyString);
  });

  loadTrendingGifs() {
    this.http
      .get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
        params: {
          api_key: environment.giphyApiKey,
          limit: 20,
        },
      })
      .subscribe((resp) => {
        const gifs = GiphyMapper.mapGiphyItemsToGifsArray(resp.data);
        this.trendingGifs.set(gifs);
        this.trendingGifsLoading.set(false);
      });
  }

  searchGifs(query: string): Observable<Gif[]> {
    return this.http
      .get<GiphyResponse>(`${environment.giphyUrl}/gifs/search?`, {
        params: {
          api_key: environment.giphyApiKey,
          limit: 20,
          q: query,
        },
      })
      .pipe(
        map(({ data }) => data),
        map((items) => GiphyMapper.mapGiphyItemsToGifsArray(items)),
        tap((items) => {
          this.searchHistory.update((history) => ({
            ...history,
            [query.toLowerCase()]: items,
          }));
        }),
      );

    // EN ESTE CASO NOS SUBSCRIBIMOS EN EL COMPONENTE QUE LO CONSUME
    // .subscribe((resp) => {
    //   const gifs = GiphyMapper.mapGiphyItemsToGifsArray(resp.data);
    //   this.searchGifsResults.set(gifs);
    // });
  }

  getHistoryGifs(query: string): Gif[] {
    return this.searchHistory()[query];
  }
}
