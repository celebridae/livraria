import { ResolveFn } from '@angular/router';
import { Book } from '../../infrastructure/types/book';
import { BookService } from '../../services/book.service';
import { inject } from '@angular/core';

export const bookDetailsResolver: ResolveFn<Book> = (route, state) => {
    const employeeServices = inject(BookService);
    const id = +( route.paramMap.get('id') ?? 0 );;
    return employeeServices.getBook( id );
  
};


