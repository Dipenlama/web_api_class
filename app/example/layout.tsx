export default function ExampleLayout({children}: {children: React.ReactNode}) {
    return (
        <section>
            Example header
            {children}
            Example footer  
        </section>
    );
}