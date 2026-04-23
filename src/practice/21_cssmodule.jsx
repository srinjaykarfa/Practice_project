import React from 'react'
import styles from '../css/21_style.module.css'

const CssModule = () => {
  return (
    <>
        <div className={styles.container}>
            <h1 className={styles.heading}>CSS Modules in React</h1>
            <p className={styles.description}>This is an example of using CSS Modules in a React component.</p>
        </div>
    </>
  )
}

export default CssModule