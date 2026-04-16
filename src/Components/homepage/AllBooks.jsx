import React, { use } from 'react';
import Book from './book/Book';

const booksPromise = fetch('/booksData.json').then((res) => res.json());

const AllBooks = () => {
    const books = use(booksPromise);

    return (
        <div className='my-10'>
            <h1 className='text-4xl font-semibold text-center'>Books</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-5'>
                {
                    books.map(book => <Book key={book.bookId} book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default AllBooks;