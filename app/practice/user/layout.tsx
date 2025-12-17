export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            User layout Header
            {children}
            User layout Footer
        </section>
    );
}