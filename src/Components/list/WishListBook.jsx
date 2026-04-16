import React from 'react';
import ListedBookUI from './listedBookUI';

const WishListBook = ({ wishlist, sortType }) => {

    const filteredList = [...wishlist].sort((a, b) => {
        if (sortType === 'pages') {
            return b.totalPages - a.totalPages
        }
        else if (sortType === 'rating') {
            return b.rating - a.rating
        }
        return 0;
    })

    if (filteredList.length == 0) {
        return (
            <div className='bg-base-300 flex justify-center items-center rounded-lg py-10'>
                <h2 className='text-3xl font-semibold'>No books found!</h2>
            </div>
        )
    }

    return (
        <div className='space-y-5 my-5'>
            {
                filteredList.map(book => <ListedBookUI key={book.bookId} book={book} />)
            }
        </div>
    );
};

export default WishListBook;