
    import styles from './Button.module.css'
    

    // Reusable button component
    export default function Button({children,onClick, type = "button" }){
        return(
            <button className={styles.button} onClick={onClick} type={type} >  {children} </button>


        )
    }