import React from 'react'
import styles from "../style.module.css";
const AnimeItem = ({ anime }) => {
    return (
        <div className={styles.animeItem}>
            <div className={styles.animeContent}>
                <a href={anime.url} target='_blank' className={styles.animeTitle}>
                    <h1>{anime.title}</h1>
                </a>
                <h2 className={styles.animeScore}>⭐ {anime.score}</h2>
                <p className={styles.animeSynopsis}>{anime.synopsis}</p>
            </div>
            <div className={styles.animeImg}>
                <img src={anime.images.jpg.large_image_url} alt={anime.title} />
            </div>
        </div>
    )
}

export default AnimeItem