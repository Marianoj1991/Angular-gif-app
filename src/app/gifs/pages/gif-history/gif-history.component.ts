import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GifService } from '../../services/gifs.service';
import { GifsListComponent } from '../../components/gifs-list-component/gifs-list-component';

@Component({
  selector: 'app-gif-history.component',
  imports: [GifsListComponent],
  templateUrl: './gif-history.component.html',
})
export default class GifHistoryComponent {
  gifService = inject(GifService);

  //  PERO PODEMOS USAR ESTA OPCION
  query = toSignal(inject(ActivatedRoute).params.pipe(map((params) => params['query'])));

  gifsByKey = computed(() => this.gifService.getHistoryGifs(this.query()));

  // ESTA ES UN OPCION
  // query = inject(ActivatedRoute).params.subscribe((params) => {});
}
