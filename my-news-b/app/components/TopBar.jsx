"use client"

import React from 'react'
import { useState } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { FaBars, FaSatellite } from 'react-icons/fa';

const TopBar = () => {
    const [queryName, setQueryName] = useState('');

    // Handle Search Input
    function handleSearch(e) {
        setQueryName(e.target.value);
    }

    // Handle Clear Search
    function handleClear() {
        setQueryName('');
    }
    return (
        <>
            <div className='sticky w-full h-23 bg-blue-100 overflow-hidden border-b border-gray-600 mb-4'>
                <div className='p-5 flex gap-4 items-center'>
                    <span className='px-4 py-3 rounded-xl font-extrabold text-xl text-white items-center justify-center bg-blue-800'>N</span>
                    <p className='px-1 py-3 text-xl items-center justify-center font-bold'>NewsHub</p>
                    <FaBars className='ml-38 text-2xl text-blue-400 p-1 scale-160 rounded hover:bg-blue-200 hover:text-blue-500' />
                </div>
            </div>

            <div>

            </div>


        </>
    )
}

export default TopBar
