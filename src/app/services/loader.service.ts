
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  private _isLoadingSubject = new BehaviorSubject<boolean>(false);

  public isLoading$ = this._isLoadingSubject.asObservable();

  // Показать Loader
  public showLoader(): void {
    this._isLoadingSubject.next(true);
  }

  // Скрыть Loader
  public hideLoader(): void {
    this._isLoadingSubject.next(false);
  }
}
