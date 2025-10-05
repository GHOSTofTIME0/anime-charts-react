import React, { useState } from 'react'
import styles from "../style.module.css"
const FiltersBar = ({ handleSearch, setFilters, filters }) => {


    const handleChangeInput = (key, value) => {
        setFilters(prev => ({
            ...prev, [key]: value
        }))
    }

    const handleReset = (e) => {
        e.preventDefault();
        setFilters({
            q: '',           // поиск по названию
            type: '',        // тип аниме
            rating: '',      // рейтинг
            genres: '',      // жанры
            min_score: 0,    // минимальный рейтинг
            status: ''
        })
        handleSearch({});
    }

    const onSearch = (e) => {
        e.preventDefault();
        handleSearch(filters);
    }
    return (
        <form>
            <div className={styles.sidebar}>
                <h3>Фильтры поиска</h3>

                {/* Поиск по названию */}
                <div className={styles.filterGroup}>
                    <label>Название аниме</label>
                    <input
                        value={filters.q}
                        onChange={(e) => handleChangeInput('q', e.target.value)}
                        type="text"
                        placeholder="Введите название..."
                        className={styles.input}
                    />
                </div>

                {/* Тип аниме */}
                <div className={styles.filterGroup}>
                    <label>Тип</label>
                    <select
                        value={filters.type}
                        onChange={(e) => handleChangeInput('type', e.target.value)}
                        className={styles.select}
                    >
                        <option value="">Все типы</option>
                        <option value="tv">TV Сериал</option>
                        <option value="movie">Фильм</option>
                        <option value="ova">OVA</option>
                        <option value="ona">ONA</option>
                        <option value="special">Спешл</option>
                    </select>
                </div>

                {/* Рейтинг */}
                <div className={styles.filterGroup}>
                    <label>Рейтинг</label>
                    <select
                        value={filters.rating}
                        onChange={(e) => handleChangeInput('rating', e.target.value)}
                        className={styles.select}
                    >
                        <option value="">Все рейтинги</option>
                        <option value="g">G - Для всех возрастов</option>
                        <option value="pg">PG - Детский</option>
                        <option value="pg13">PG-13 - Под присмотром родителей</option>
                        <option value="r17">R - 17+</option>
                        <option value="r">R+ - Нецензурное</option>
                    </select>
                </div>

                {/* Минимальный score */}
                <div className={styles.filterGroup}>
                    <label>Минимальный рейтинг (1-10)</label>
                    <input
                        value={filters.min_score}
                        onChange={(e) => handleChangeInput("min_score", parseFloat(e.target.value))}
                        type="range"
                        min="1"
                        max="10"
                        step="0.5"
                        className={styles.range}
                    />
                    <span></span>
                </div>

                {/* Жанры */}
                <div className={styles.filterGroup}>
                    <label>Жанры</label>
                    <select
                        value={filters.genre}
                        onChange={(e) => handleChangeInput('genre', e.target.value)}
                        className={styles.select}
                    >
                        <option value="">Все жанры</option>
                        <option value="1">Экшн</option>
                        <option value="2">Приключения</option>
                        <option value="4">Комедия</option>
                        <option value="8">Драма</option>
                        <option value="10">Фэнтези</option>
                        <option value="14">Хоррор</option>
                        <option value="7">Махо-седзё</option>
                        <option value="22">Романтика</option>
                        <option value="24">Научная фантастика</option>
                        <option value="36">Повседневность</option>
                    </select>
                </div>

                {/* Статус */}
                <div className={styles.filterGroup}>
                    <label>Статус</label>
                    <select
                        value={filters.status}
                        onChange={(e) => handleChangeInput('status', e.target.value)}
                        className={styles.select}
                    >
                        <option value="">Любой статус</option>
                        <option value="airing">Выходит</option>
                        <option value="complete">Завершено</option>
                        <option value="upcoming">Анонсировано</option>
                    </select>
                </div>

                {/* Кнопки */}
                <div className={styles.buttonGroup}>
                    <button className={styles.searchButton} onClick={onSearch}>
                        Поиск
                    </button>
                    <button className={styles.resetButton} onClick={handleReset}>
                        Сбросить
                    </button>
                </div>
            </div>
        </form>

    )
}

export default FiltersBar