import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CafeteriaService {

  private http = inject(HttpClient);

  obtenerDatos(): Observable<any> {
    return this.http.get<any>(environment.urlDatos);
  }
}
