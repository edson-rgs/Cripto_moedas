import styles from "./header.module.css"
import logimg  from "../../assets/logo (1)/logo.svg"
import { Link

 } from "react-router-dom"
export function Header() {
  return (
    <div>
       <header className={styles.container}>
    <Link to="/">
       <img src={logimg} alt = "Logo Cripto moeda"/>
    
    </Link>
       </header>

    </div>
  )
}