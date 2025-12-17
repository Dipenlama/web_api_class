export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            <div> My App</div>
            {children}
            <div>2025 @ MY app</div>
        </section>
    );
}