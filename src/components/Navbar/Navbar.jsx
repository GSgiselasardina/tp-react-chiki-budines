import styles from "./Navbar.module.css"
function Navbar({titulo, links}) {
    return (
        <nav className={styles.navbar}>
            <div>
                <h1>{titulo}</h1>
            </div>
            <div className={styles.link}>
            {links.map((link) => (
                <span>{link}</span>
            ))}
            </div>
        </nav>
        
    ) 
}

export default Navbar
