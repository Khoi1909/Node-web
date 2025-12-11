import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          Chào mừng đến với Next.js
        </h1>
        <p className={styles.description}>
          Website đơn giản được xây dựng với Next.js và TypeScript
        </p>
        <div className={styles.grid}>
          <div className={styles.card}>
            <h2>Nhanh chóng</h2>
            <p>Next.js cung cấp hiệu suất tối ưu với SSR và SSG</p>
          </div>
          <div className={styles.card}>
            <h2>Dễ sử dụng</h2>
            <p>API đơn giản và trực quan, dễ dàng phát triển</p>
          </div>
          <div className={styles.card}>
            <h2>Hiện đại</h2>
            <p>Sử dụng các công nghệ web mới nhất</p>
          </div>
          <div className={styles.card}>
            <h2>Linh hoạt</h2>
            <p>Hỗ trợ nhiều cách triển khai và hosting</p>
          </div>
        </div>
      </div>
    </main>
  )
}

