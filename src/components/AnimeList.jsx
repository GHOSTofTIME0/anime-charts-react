import React from 'react'
import AnimeItem from './AnimeItem'
import styles from "../style.module.css"
import Pagination from './Pagination'
const AnimeList = ({ animeList = [], currentPage, totalPages, onPageChange }) => { // значение по умолчанию
    return (
        <div className={styles.animeList}>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={onPageChange} />
            {animeList.length === 0 ?
                <div className={styles.emptyState}>
                    <h1>Аниме не найдено</h1>
                </div>
                : animeList.map(anime => <AnimeItem key={anime.mal_id} anime={anime} />)}
        </div>
    )
}

export default AnimeList