import heroimg from '../../assets/heroimg.svg'
import styles from './Hero.module.css'
const Hero = () => {
    return (
        <>
            <main className={styles.heroSection}>
                <div>
                    <h1 className={styles.heroHeading}>The <span className={styles.secendText}>#1</span>  Job Board for Hiring or Find your next job in <span className={styles.secendText}>Egypt</span></h1>
                    <p className={styles.heroParagra}>Each month, more than 3 million job seekers turn to website in their search for work, making over 140,000 applications every single day</p>
                </div>
                <div className={styles.heroimg}>
                    <img src={heroimg} alt="" />
                </div>

            </main>
        </>
    )
}

export default Hero