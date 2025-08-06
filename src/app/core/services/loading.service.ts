import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  private loadingCount = signal(0);

  isLoading = computed(() => this.loadingCount() > 0);

  startLoading() {
    this.loadingCount.set(this.loadingCount() + 1);
  }

  stopLoading() {
    this.loadingCount.set(Math.max(0, this.loadingCount() - 1));
  }
}
