import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Row, Schema, ICondition } from '../models/database.models';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  createTable(tableName: string, schema: Schema): Observable<any> {
    return this.http.post(`${this.apiUrl}/tables`, { tableName, schema });
  }

  insert(tableName: string, row: Row): Observable<Row[]> {
    return this.http.post<Row[]>(`${this.apiUrl}/tables/${tableName}/rows`, row);
  }

  query(tableName: string, condition?: ICondition): Observable<Row[]> {
    return this.http.post<Row[]>(`${this.apiUrl}/tables/${tableName}/query`, { condition });
  }

  update(tableName: string, condition: ICondition, newValues: { [key: string]: any }): Observable<Row[]> {
    return this.http.put<Row[]>(`${this.apiUrl}/tables/${tableName}/rows`, { condition, newValues });
  }

  delete(tableName: string, condition: ICondition): Observable<Row[]> {
    return this.http.request<Row[]>('delete', `${this.apiUrl}/tables/${tableName}/rows`, { 
      body: { condition } 
    });
  }

  getTables(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/tables`);
  }

  cloneTable(tableName: string, newTableName: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/tables/${tableName}/clone`, { newTableName });
  }
}
