import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import styles from '../animeDetail.module.css'; // или ваш общий файл стилей

const AnimeIdPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [animeItem, setAnimeItem] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAnimeById() {
            try {
                setLoading(true);
                const response = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
                const data = await response.json();
                setAnimeItem(data.data);
            } catch (error) {
                console.error('Error fetching anime:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchAnimeById();
    }, [id]);

    if (loading) {
        return <div className={styles.loadingState}>Загрузка аниме...</div>;
    }

    if (!animeItem) {
        return (
            <div className={styles.errorState}>
                <h2>Аниме не найдено</h2>
                <button
                    className={styles.backButton}
                    onClick={() => navigate(-1)}
                >
                    ← Назад
                </button>
            </div>
        );
    }

    const getStatusClass = (status) => {
        switch (status?.toLowerCase()) {
            case 'airing': return styles.statusAiring;
            case 'complete': return styles.statusComplete;
            case 'upcoming': return styles.statusUpcoming;
            default: return '';
        }
    };

    return (
        <div className={styles.animeDetail}>
            <button
                className={styles.backButton}
                onClick={() => navigate(-1)}
            >
                ← Назад к списку
            </button>

            <div className={styles.animeHeader}>
                {animeItem.images && (
                    <div className={styles.animePoster}>
                        <img
                            src={animeItem.images.jpg.large_image_url}
                            alt={animeItem.title}
                        />
                    </div>
                )}

                <div className={styles.animeInfo}>
                    <h1 className={styles.animeTitle}>
                        {animeItem.title || `Аниме #${id}`}
                    </h1>

                    {animeItem.synopsis && (
                        <p className={styles.animeSynopsis}>
                            {animeItem.synopsis}
                        </p>
                    )}

                    <div className={styles.animeDetails}>
                        <div className={styles.detailCard}>
                            <div className={styles.detailLabel}>Тип</div>
                            <div className={styles.detailValue}>
                                <span className={styles.typeBadge}>
                                    {animeItem.type || 'Не указан'}
                                </span>
                            </div>
                        </div>

                        <div className={styles.detailCard}>
                            <div className={styles.detailLabel}>Статус</div>
                            <div className={`${styles.detailValue} ${getStatusClass(animeItem.status)}`}>
                                {animeItem.status || 'Неизвестно'}
                            </div>
                        </div>

                        <div className={styles.detailCard}>
                            <div className={styles.detailLabel}>Рейтинг</div>
                            <div className={styles.detailValue}>
                                {animeItem.score ? (
                                    <span className={styles.animeScore}>
                                        ⭐ {animeItem.score}
                                    </span>
                                ) : 'Нет оценки'}
                            </div>
                        </div>

                        <div className={styles.detailCard}>
                            <div className={styles.detailLabel}>Эпизоды</div>
                            <div className={styles.detailValue}>
                                {animeItem.episodes || 'Неизвестно'}
                            </div>
                        </div>

                        {animeItem.genres && animeItem.genres.length > 0 && (
                            <div className={styles.detailCard}>
                                <div className={styles.detailLabel}>Жанры</div>
                                <div className={styles.animeGenres}>
                                    {animeItem.genres.map(genre => (
                                        <span key={genre.mal_id} className={styles.genreTag}>
                                            {genre.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {animeItem.trailer?.url && (
                <div className={styles.animeTrailer}>
                    <h2>Трейлер</h2>
                    <div className={styles.trailerContainer}>
                        <iframe
                            src={animeItem.trailer.url}
                            title="Трейлер аниме"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
        </div>
    )
}

export default AnimeIdPage;