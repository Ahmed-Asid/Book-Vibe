import { Star } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';

const Book = ({ book }) => {
    return (
        <Link to={`/bookDetails/${book.bookId}`} className="card bg-base-100 shadow-sm">
            <figure className='p-6'>
                <img
                    src={`${book.image}`} className='h-62.5 rounded-xl' />
            </figure>
            <div className="card-body w-full">
                <div className='flex gap-1 flex-wrap'>
                    {
                        book.tags.map((tag, i) => <div key={i} className="badge badge-soft badge-success">{tag}</div>)
                    }
                </div>
                <h2 className="card-title">
                    {book.bookName}
                </h2>
                <p>By : {book.author}</p>
                <div className="card-actions justify-between border-t border-dashed border-gray-300 py-2">
                    <div>{book.category}</div>
                    <div className='flex gap-1 items-center ml-auto'>{book.rating}<Star size={16} strokeWidth={2} /></div>
                </div>
            </div>
        </Link>
    );
};

export default Book;