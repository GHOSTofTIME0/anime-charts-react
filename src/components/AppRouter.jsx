import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import AnimeListPage from '../pages/AnimeListPage';
import About from '../pages/About';
import Error from '../pages/Error';
import NavBar from './NavBar';
import styles from "../style.module.css";
const AppRouter = () => {
    return (
        <div className={styles.app}>
            <BrowserRouter>
                <NavBar />
                <div className={styles.container}>
                    <Routes>
                        <Route path='/animeList' element={<AnimeListPage />} />
                        <Route path='/about' element={<About />} />
                        <Route path="*" element={<Error />} />
                    </Routes>
                </div>
            </BrowserRouter>
        </div>
    )
}

export default AppRouter