import React from 'react'
import { Link } from 'react-router-dom'
import styles from "../style.module.css";
const NavBar = () => {
    return (
        <div className={styles.navbar}>
            <div className={styles.navContent}>
                <Link className={styles.navLinks} to="/animeList">Anime list</Link>
                <Link className={styles.navLink} to="/about">About</Link>
            </div>
        </div>
    )
}

export default NavBar