import styles from "./ErrorMessage.module.css";

export default function ErrorMessage() {
    return (
        <p className={styles.text}>
            Sorry, there was an error, please try again...
        </p>
    );
}
