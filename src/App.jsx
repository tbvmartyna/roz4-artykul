
import './App.css'

function ArticleCard() {
    return (
        <article className="article-card">
            <h2>Tytul artykulu</h2>
            <span className="category">Kategoria</span>
            <p>Krotki opis artykulu.</p>
            <a href="https://vite.dev/" className="read-more">
                Czytaj dalej
            </a>
        </article>
    )
}

function App() {
 

    return (
        <>
          
            <section id="articles">
                <ArticleCard />
                <ArticleCard />
                <ArticleCard />
            </section>

           
        </>
    )
}

export default App
