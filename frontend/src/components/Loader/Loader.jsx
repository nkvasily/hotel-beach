// frontend/src/components/Loader/Loader.jsx

import styles from './Loader.module.css';

export default function Loader() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.spinner}></div>
        </div>
    );
}