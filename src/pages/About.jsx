import React from 'react'
import styles from "../style.module.css";
const About = () => {
    return (
        <div className={styles.aboutContainer}>
            <div className={styles.aboutHeader}>
                <h1 className={styles.aboutTitle}>О проекте AnimeHub</h1>
                <p className={styles.aboutSubtitle}>
                    Ваш надежный гид в мире японской анимации
                </p>
            </div>

            <div className={styles.aboutContent}>
                <section className={styles.aboutSection}>
                    <h2>🎯 Наша миссия</h2>
                    <p>
                        AnimeHub создан для настоящих ценителей аниме. Мы стремимся предоставить
                        наиболее полную и актуальную информацию о японской анимации, чтобы помочь
                        вам открывать новые произведения и делиться своими впечатлениями.
                    </p>
                </section>

                <section className={styles.aboutSection}>
                    <h2>✨ Особенности</h2>
                    <div className={styles.features}>
                        <div className={styles.feature}>
                            <div className={styles.featureIcon}>🔍</div>
                            <h3>Умный поиск</h3>
                            <p>Мощная система фильтрации по жанрам, рейтингам и типам</p>
                        </div>
                        <div className={styles.feature}>
                            <div className={styles.featureIcon}>📊</div>
                            <h3>Детальная информация</h3>
                            <p>Полные описания, рейтинги и отзывы о каждом аниме</p>
                        </div>
                        <div className={styles.feature}>
                            <div className={styles.featureIcon}>🎮</div>
                            <h3>Удобный интерфейс</h3>
                            <p>Интуитивно понятный дизайн для комфортного использования</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default About