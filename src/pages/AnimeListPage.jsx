import React, { useEffect, useState } from 'react';
import AnimeList from '../components/AnimeList';
import styles from "../style.module.css";
import FiltersBar from '../components/FiltersBar';

function AnimeListPage() {
    const [animeList, setAnimeList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [filters, setFilters] = useState({
        q: '',           // поиск по названию
        type: '',        // тип аниме
        rating: '',      // рейтинг
        genres: '',      // жанры
        min_score: 0,    // минимальный рейтинг
        status: ''       // статус
    })

    async function fetchAnimeWithFilters(filters = {}, page = 1) {
        console.log(page);
        const defaultParams = {
            page: page,
            limit: 20,
            order_by: "score",
            sort: 'desc'
        }

        const searchParams = new URLSearchParams();

        Object.entries(defaultParams).forEach(([key, value]) => {
            searchParams.append(key, value);
        });

        // Добавляем фильтры, только если они не пустые
        Object.entries(filters).forEach(([key, value]) => {
            if (value !== '' && value !== null && value !== undefined && value !== 0) {
                searchParams.append(key, value);
            }
        });

        const url = `https://api.jikan.moe/v4/anime?${searchParams.toString()}`;
        console.log(url);
        const response = await fetch(url);
        const data = await response.json();
        setTotalPages(data.pagination?.last_visible_page || 1);
        setCurrentPage(page);
        console.log(searchParams.toString());
        return data.data;
    }

    const handlePageChange = async (page) => {
        if (!filters.q && !filters.q && !filters.min_score && !filters.rating && !filters.status && !filters.type) {
            console.log(page);
            const result = await fetchAnimeWithFilters({}, page);
            setAnimeList(result);
        }
        else {
            setLoading(true);
            try {
                const result = await fetchAnimeWithFilters(filters, page);
                setAnimeList(result);
            }
            catch (error) {
                console.log(error);
            }
            finally {
                setLoading(false);
            }
        }
    }

    async function handleSearch(filters) {
        setLoading(true);
        try {
            const data = await fetchAnimeWithFilters(filters);
            setAnimeList(data);
        }
        catch (error) {
            console.log(error);
        }
        finally {
            setLoading(false);
        }

    }

    useEffect(() => {
        async function FetchAnime() {
            const data = await fetchAnimeWithFilters();
            setAnimeList(data);
        }
        FetchAnime();
    }, [])

    return (
        <div className={styles.animeListContainer}>
            <FiltersBar handleSearch={handleSearch} setFilters={setFilters} filters={filters} />
            <AnimeList animeList={animeList} currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
    );
}

export default AnimeListPage;



