import { BookOpen, MapPin, Users } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';

const ListedBookUI = ({ book }) => {
    return (
        <div className="card lg:card-side shadow-sm">
            <figure className='bg-base-200 p-3 flex justify-center'>
                <img
                    src={`${book.image}`} className='h-50 rounded-lg' />
            </figure>

            <div className="card-body space-y-1">

                <h2 className="text-3xl font-semibold">{book.bookName}</h2>
                <p className='font-semibold'>By : {book.author}</p>
                <div className='flex gap-2 flex-wrap font-bold'>
                    Tag {
                        book.tags.map((tag, i) => <div key={i} className="badge badge-outline badge-success">#{tag}</div>)
                    }
                </div>

                <div className='flex flex-col sm:flex-row gap-4'>
                    <span className='text-gray-400 flex gap-1 items-center'><MapPin size={16} strokeWidth={1} /> Year : {book.yearOfPublishing}</span>
                    <span className='text-gray-400 flex gap-1 items-center'><Users size={16} strokeWidth={1} /> Publisher : {book.publisher}</span>
                    <span className='text-gray-400 flex gap-1 items-center'><BookOpen size={16} strokeWidth={1} /> Pages : {book.totalPages}</span>
                </div>

                <hr className='border border-gray-300' />

                <div className='flex flex-col sm:flex-row gap-2 w-full items-center'>
                    <div className='w-fit badge badge-soft badge-primary p-5 rounded-full'>Category : {book.category}</div>
                    <div className='w-fit badge badge-soft badge-warning p-5 rounded-full'>Rating : {book.rating}</div>
                    <Link to={`/bookDetails/${book.bookId}`} className='justify-end rounded-full btn btn-success text-white'>View details</Link>
                </div>

            </div>
        </div>
    );
};

export default ListedBookUI;