import MovieCard from "../components/MovieCard"
import {useState , useEffect} from "react"
import "../css/Home.css"
import { searchMovies } from "../services/api";

function Home() {

    const movies = [
    { id: 1, title: "John Wick", release_date: "2020", image: { src: "/img/John_wick.jpg" } },
    { id: 2, title: "Avengers", release_date: "2020", image: { src: "/img/Avengers.jpg" } },
    { id: 3, title: "The Matrix", release_date: "1999", image: { src: "/img/The_Matrix.png" } },
    { id: 4, title: "Inception", release_date: "2010", image: { src: "/img/Inception.jpg" } },
    { id: 5, title: "Interstellar", release_date: "2014", image: { src: "/img/Interstellar.jpg" } },
    { id: 6, title: "The Dark Knight", release_date: "2008", image: { src: "/img/The_Dark_Knight.jpg" } },
    { id: 7, title: "Titanic", release_date: "1997", image: { src: "/img/Titanic.png" } },
    { id: 8, title: "Spider-Man: No Way Home", release_date: "2021", image: { src: "/img/Spider-Man_No_Way_Home.jpg" } },
    { id: 9, title: "Guardians of the Galaxy", release_date: "2014", image: { src: "/img/Guardians_of_the_Galaxy.jpg" } },
    { id: 10, title: "Black Panther", release_date: "2018", image: { src: "/img/Black_Panther.jpg" } }
];

    const [searchQuery, setSearchQuery] = useState("");
    // const [movies,setMovies] = useState([])
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        
    }, [])

    const handleSearch = async (e) => {
       

        
    };


    return <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input
                type="text"
                placeholder="search for movie.."
                className="search-input" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-button">Search</button>
        </form>


        <div className="movies-grid">
            {movies.map((movie) => 
                movie.title.toLowerCase().startsWith(searchQuery) && (
                <MovieCard movie={movie} key={movie.id} />
                )
            )}
        </div>
    </div>
}

export default Home;