import styles from './index.module.css'; 
import Botoninteractivo from './Botoninteractivo';



function ContenedorPadre(){
    return(
       <div className={styles.princ}>
            <img 
                src='https://tse3.mm.bing.net/th/id/OIP.TUSKtrbCLz8o5xEuaojuwwHaEM?pid=Api&P=0&h=180'  
                className={styles.avatar}
                alt="Avatar"
            />
            <h2 className={styles.titulo}>Victor Lobo</h2>
            <p className={styles.descripcion}>Desarrollador de software</p>
            <Botoninteractivo />
        </div>
    )
}

export default ContenedorPadre;