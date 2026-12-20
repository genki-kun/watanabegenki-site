import ToolCard from '@/components/ToolCard';
import styles from './page.module.css';

export default function AppsPage() {
    const apps = [
        {
            name: 'MEET AT SIN’S EDGE',
            tagline: 'A First-Person Reversi Game',
            description: '「一局どうだ。勝ったら、ここを出ていい」霧に包まれた山小屋で、男の独白に耳を傾けながらオセロを打つ、PS1風の短編ゲームです。',
            url: '/apps/meet-at-sins-edge.html',
            image: '/apps/meet-at-sins-edge.webp'
        },
        {
            name: 'AntiReality',
            tagline: 'Rendering Truth Fictional',
            description: 'AntiRealityは実際に撮った写真や非AI生成物にウォーターマークを付与することで真実性を歪めるアプリケーションです。',
            url: 'https://antireality.jp/',
            image: '/apps/antireality_image.png'
        }
    ];

    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <h1 className={styles.title}>Apps</h1>

                <div className={styles.grid}>
                    {apps.map((app) => (
                        <ToolCard
                            key={app.name}
                            name={app.name}
                            tagline={app.tagline}
                            description={app.description}
                            url={app.url}
                            image={app.image}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}
