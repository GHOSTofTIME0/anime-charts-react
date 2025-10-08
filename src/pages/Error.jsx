import React from 'react'
import styles from "../style.module.css";
import { Link } from 'react-router-dom';
const Error = () => {
    return (
        <div className={styles.errorContainer}>
            <div className={styles.errorCode}>404</div>
            <h1 className={styles.errorTitle}>Страница не найдена</h1>
            <p className={styles.errorMessage}>
                Извините, но страница, которую вы ищете, не существует или была перемещена.
            </p>
            <Link to="/" className={styles.homeButton}>
                Вернуться на главную
            </Link>
        </div>
    )
}


export default Error