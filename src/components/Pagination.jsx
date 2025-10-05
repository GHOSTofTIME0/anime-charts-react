import React from 'react'
import styles from "../style.module.css"
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;
    const getVisiblePages = () => {
        const delta = 2;
        const range = [];
        const rangeWithDots = [];
        for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
            range.push(i);
        }
        if (currentPage - delta > 2) rangeWithDots.push(1, "...")
        else rangeWithDots.push(1);
        rangeWithDots.push(...range);
        if (currentPage + delta < totalPages - 1) rangeWithDots.push("...", totalPages);
        else rangeWithDots.push(totalPages);

        return rangeWithDots;
    }
    const visiblePages = getVisiblePages();
    return (
        <div className={styles.pagination}>
            <button className={`${styles.pageButton} ${styles.navButton}`}
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}>
                Назад
            </button>
            {visiblePages.map((page, index) => (
                <button key={index} className={`${styles.pageButton} ${page === currentPage ? styles.active : ''} ${page === '...' ? styles.dots : ''}`} onClick={() => page !== "..." && onPageChange(page)} disabled={page === "..." || page === currentPage}>
                    {page}
                </button>
            ))}
            <button className={`${styles.pageButton} ${styles.navButton}`}
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage == totalPages}>
                Вперед
            </button>
        </div>
    )
}

export default Pagination