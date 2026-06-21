import React, { useState } from 'react'
import Navbar from './../Navbar/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from './../Footer/Footer';

export default function Layout() {
    const [mode, setMode] = useState(localStorage.getItem('mode') || "light")
    function changeMode() {
        if (mode == 'dark') {
            setMode('light')
            localStorage.setItem('mode','light')
        } else {
            setMode('dark')
            localStorage.setItem('mode','dark')
        }
    }
    return (
        <main className={`${mode === 'dark' ? 'dark' : ''} page-bg min-h-screen flex flex-col justify-between`}>
            <Navbar mode={mode} changeMode={changeMode} />
            <div className="flex-grow">
                <Outlet />
            </div>
            <Footer />
        </main>
    )
}
