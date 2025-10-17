import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Book } from '../infrastructure/types/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private readonly http = inject(HttpClient)

  private readonly api = 'https://my-json-server.typicode.com/JoaoGoncalves/biblio-api';


  getBooks(){
    return this.http.get<Book[]>(`${this.api}/books`);
  }

  getBook( id: number ){
    return this.http.get<Book>(`${this.api}/books/${id}`);
  }
}
