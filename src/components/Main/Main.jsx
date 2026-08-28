import styles from "./Main.module.css"
function Main({ titulo, descripcion, items }) {
    return (
        <main className={styles.main}>
            <h2 className={styles.titulo}>{titulo}</h2> 
            <p className={styles.descripcion}>{descripcion}</p> 
             {items.map((item) => (
                <p className={styles.item}>{item}</p>
            ))}
           </main>
    )
}
export default Main  