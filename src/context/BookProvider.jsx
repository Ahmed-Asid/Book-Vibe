import { toast } from 'react-toastify';
import React, { createContext, useState } from 'react';

export const BookContext = createContext();

const BookProvider = ({ children }) => {

    const [readList, setReadList] = useState([]);

    const handleMarkAsRead = (currentBook) => {

        if (wishlist.find(book => book.bookId === currentBook.bookId)) {
            toast.error('The book already exist in wishlist!')
            return;
        }

        const existInReadList = readList.some(book => book.bookId === currentBook.bookId);
        if (existInReadList) {
            toast.error('The book already exist in your read list!')
        }
        else {
            setReadList(books => [...books, currentBook]);
            toast.success(`${currentBook.bookName} has been added to your read list.`)
        }
    }

    const [wishlist, setWishlist] = useState([]);

    const handleAddToWishlist = (currentBook) => {

        if (readList.find(book => book.bookId === currentBook.bookId)) {
            toast.error('The book already exist in read list!')
            return;
        }

        const existInWishlist = wishlist.some(book => book.bookId === currentBook.bookId);
        if (existInWishlist) {
            toast.error('The book already exist in your wishlist!')
        }
        else {
            setWishlist(books => [...books, currentBook]);
            toast.success(`${currentBook.bookName} has been added to your wishlist.`)
        }
    }
    const data = {
        readList,
        setReadList,
        handleMarkAsRead,
        wishlist,
        setWishlist,
        handleAddToWishlist
    }
    return (
        <BookContext.Provider value={data}>{children}</BookContext.Provider>
    );
};

export default BookProvider;