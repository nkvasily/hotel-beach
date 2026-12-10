// frontend/src/components/Input/Input.jsx

import styles from './Input.module.css';

export default function Input({ label, error, ...props }) {
    return (
        <div className={styles.wrapper}>
            {label && <label className={styles.label}>{label}</label>}
            <input className={styles.input} {...props} />
            {error && <span className={styles.error}>{error}</span>}
        </div>
    );
}