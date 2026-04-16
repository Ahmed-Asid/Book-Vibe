import { useContext } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from '../../context/BookProvider';

const BookDetails = () => {
    const { bookId } = useParams();

    const books = useLoaderData();

    const expectedBook = books.find(book => book.bookId == bookId);

    const { handleMarkAsRead } = useContext(BookContext);
    const { handleAddToWishlist } = useContext(BookContext);

    return (
        <div>
            <div className="card lg:card-side shadow-sm grid grid-cols-1 lg:grid-cols-2">
                <figure className='bg-base-200'>
                    <img
                        src={`${expectedBook.image}`} className='h-[80vh] w-fit rounded-lg' />
                </figure>
                <div className="card-body space-y-1">
                    <h2 className="text-3xl font-semibold">{expectedBook.bookName}</h2>
                    <p className='font-semibold'>By : {expectedBook.author}</p>
                    <hr className='border border-gray-300' />
                    <p className='text-lg font-medium'>{expectedBook.category}</p>
                    <hr className='border border-gray-300' />
                    <div><span className='font-semibold'>Review : </span>{expectedBook.review}</div>
                    <div className='flex gap-2 flex-wrap font-bold'>
                        Tag {
                            expectedBook.tags.map((tag, i) => <div key={i} className="badge badge-outline badge-success">#{tag}</div>)
                        }
                    </div>
                    <hr className='border border-gray-300' />
                    <div className='space-y-2'>
                        <div className='grid grid-cols-2'><span className='text-gray-400'>Number of pages :</span><span className='font-semibold'>{expectedBook.totalPages}</span></div>
                        <div className='grid grid-cols-2'><span className='text-gray-400'>Publisher :</span><span className='font-semibold'>{expectedBook.publisher}</span></div>
                        <div className='grid grid-cols-2'><span className='text-gray-400'>Year of publishing :</span><span className='font-semibold'>{expectedBook.yearOfPublishing}</span></div>
                        <div className='grid grid-cols-2'><span className='text-gray-400'>Rating :</span><span className='font-semibold'>{expectedBook.rating}</span></div>
                    </div>
                    <hr className='border border-gray-300' />
                    <div className="card-actions">
                        <button onClick={() => handleMarkAsRead(expectedBook)} className="btn btn-soft btn-accent hover:text-white">Mark as Read</button>
                        <button onClick={() => handleAddToWishlist(expectedBook)} className="btn btn-soft btn-info hover:text-white">Add to Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;