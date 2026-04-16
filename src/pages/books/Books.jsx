import React, { useContext, useState } from 'react';
import { BookContext } from '../../context/BookProvider';
import { ArrowDown } from 'lucide-react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ReadListBook from '../../Components/list/ReadListBook';
import WishListBook from '../../Components/list/WishListBook';

const Books = () => {
    const { readList, wishlist } = useContext(BookContext);
    const [sortType, setSortType] = useState('');

    return (
        <div>
            <div className='text-3xl font-bold py-5 bg-base-300 rounded-xl text-center my-5'>Books</div>
            <div className='flex justify-center mb-10'>
                <div className="dropdown dropdown-bottom dropdown-center">
                    <div tabIndex={0} role="button" className="btn btn-success text-white m-1 text-base">Sort by <ArrowDown size={16} /></div>
                    <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li onClick={() => setSortType('pages')}><a>Pages</a></li>
                        <li onClick={() => setSortType('rating')}><a>Rating</a></li>
                    </ul>
                </div>
            </div>


            <Tabs>
                <TabList>
                    <Tab>Read List</Tab>
                    <Tab>Wish List</Tab>
                </TabList>

                <TabPanel>
                    <ReadListBook sortType={sortType} readList={readList} />
                </TabPanel>
                <TabPanel>
                    <WishListBook sortType={sortType} wishlist={wishlist} />
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default Books;