import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { catchError, map, Observable, of } from 'rxjs';

import { ResponseApi } from '../../models/response-api.model';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly domain = 'https://valorant-api.com/v1';
  private readonly language = 'es-MX';
  private readonly http = inject(HttpClient);

  get<T>(endpoint: string, params?: Record<string, string>): Observable<ResponseApi<T>> {
    return this.http
      .get<ResponseApi<T>>(`${this.domain}/${endpoint}`, {
        params: { language: this.language, ...params },
        observe: 'response',
      })
      .pipe(
        map((response): ResponseApi<T> => ({
          status: response.status,
          data: response.body?.data,
        })),
        catchError((error) =>
          of({
            status: error.status,
            message: error.error?.message,
          }),
        ),
      );
  }
}
