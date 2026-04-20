import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-serie-list',
  standalone: false,
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css',
})
export class SerieList implements OnInit {
  series: Serie[] = [];
  averageSeasons: number = 0;
  selectedSerie?: Serie;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private serieService: SerieService,
    private changeDetector: ChangeDetectorRef
  ) {}

  getSeries(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.serieService
      .getSeries()
      .subscribe({
        next: (series) => {
          this.series = series;
          this.selectedSerie = this.series[0];
          this.calculateAverageSeasons();
          this.isLoading = false;
          this.changeDetector.markForCheck();
        },
        error: () => {
          this.series = [];
          this.selectedSerie = undefined;
          this.averageSeasons = 0;
          this.errorMessage = 'No se pudo cargar la información de las series.';
          this.isLoading = false;
          this.changeDetector.markForCheck();
        },
      });
  }

  calculateAverageSeasons(): void {
    if (this.series.length === 0) {
      this.averageSeasons = 0;
      return;
    }

    let totalSeasons = 0;
    for (const serie of this.series) {
      totalSeasons += serie.seasons;
    }

    this.averageSeasons = totalSeasons / this.series.length;
  }

  onSelect(serie: Serie): void {
    this.selectedSerie = serie;
  }

  ngOnInit() {
    this.getSeries();
  }
}
