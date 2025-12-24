import React, { useEffect, useState } from "react";
import Home from "./pages/Home";
import TvShows from "./pages/TvShows";
import { Route, Routes, useLocation } from "react-router-dom";
import Movies from "./pages/Movies";
import Navbar from "./components/Navbar";
import SearchResults from "./components/SearchResults";
import LoadingOverlay from "./components/LoadingOverlay";
import Footer from "./components/Footer";
import MovieOverlay from "./components/MovieOverlay";
import TvOverlay from "./components/TvOverlay";
// Redux
import { useDispatch, useSelector } from "react-redux";
import {AppDispatch, RootState } from "./store/store";
import { setQuery, clearSearch, fetchSearchResults } from "./store/searchSlice";
import { openModal, closeModal } from "./store/modalSlice"; 
import Counter from "./components/Counter";

const App = () => {
 const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();

  // ---------- Redux States ----------
  const { searchQuery, searchResults, isSearching } = useSelector(
    (state: RootState) => state.search
  );

  const { selectedId, isModalOpen } = useSelector(
    (state: RootState) => state.modal
  );

  // ---------- Local UI states ----------
  const [buffering, setBuffering] = useState(false);

  // Modal movie click
  const handleMovieClick = (movieId: number) => {
    dispatch(openModal(movieId));
  };
  
  const handleTvClick = (tvId: number) => {
    dispatch(openModal(tvId));
  };

  // Page transition loading
  useEffect(() => {
    setBuffering(true);

    const timeout = setTimeout(() => {
      setBuffering(false);
    }, 1000);

    window.scrollTo(0, 0);

    return () => {
      clearTimeout(timeout);
      dispatch(clearSearch());
    };
  }, [location.pathname]);

  // Search fetch
  useEffect(() => {
    if (!searchQuery) return;

    dispatch(fetchSearchResults(searchQuery));
  }, [searchQuery, dispatch]);

  return (
    <>
      {buffering ? (
        <div className="flex justify-center items-center h-[59rem] loadingOverlay">
          <LoadingOverlay />
        </div>
      ) : (
        <>
          <Navbar
            onSearch={(value: string) => dispatch(setQuery(value))}
            isSearching={isSearching}
          />

          {isSearching ? (
            <SearchResults searchResults={searchResults} />
          ) : (
            <>
              <Routes>
                <Route path="/" element={<Counter/>} />
                {/* <Route path="/" element={<Home handleMovieClick={handleMovieClick} />} /> */}
                <Route path="movies" element={<Movies handleMovieClick={handleMovieClick} />} />
                <Route path="tvshows" element={<TvShows handleTvClick={handleTvClick} />} />
              </Routes>

              {/* Movie modal */}
              <MovieOverlay
                movieId={selectedId}
                isOpen={isModalOpen}
                onClose={() => dispatch(closeModal())}
              />

              {/* TV modal */}
              <TvOverlay
                tvId={selectedId}
                isOpen={isModalOpen}
                onClose={() => dispatch(closeModal())}
              />
            </>
          )}

          <Footer />
        </>
      )}
    </>
  );
};

export default App;



















// import Home from "./pages/Home";
// import TvShows from "./pages/TvShows";
// import { Route, Routes, useLocation } from "react-router-dom";
// import Movies from "./pages/Movies";
// import Counter from "./components/Counter";
// import Navbar from "./components/Navbar";
// import React, { useEffect, useState } from "react";
// import { DataTypes } from "./modules/types_file";
// import { baseUrl, apiKey } from "./modules/ApiLiks";
// import SearchResults from "./components/SearchResults";
// import LoadingOverlay from "./components/LoadingOverlay";
// import Footer from "./components/Footer";
// import MovieOverlay from "./components/MovieOverlay";
// import axios from "axios";
// import TvOverlay from "./components/TvOverlay";
// import ListView from "./components/List";
// import { AddItem } from "./components/AddItem";

// const App = () => {
//   const [searchResults, setSearchResults] = useState<DataTypes[]>([]); //* to store the searched results from api
//   const [isSearching, setIsSearching] = useState(false); //* searching state true/false , also used to choose what to display in Cover when search is triggered
//   const [buffering, setBuffering] = useState<boolean>(false); //* loading before fetching movies
//   const [searchQuery, setSearchQuery] = React.useState("");
//   const [selectedId, setSelectedId] = useState<number | null>(null);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const location = useLocation(); //* To track the current route

//   // Handle modal movie click
//   const handleMovieClick = (movieId: number) => {
//     setSelectedId(movieId);
//     setIsModalOpen(true);
//   };
//   const handleTvClick = (tvId: number) => {
//     setSelectedId(tvId);
//     setIsModalOpen(true);
//   };

//   useEffect(() => {
//     setBuffering(true); // Show loading overlay
//     const timeout = setTimeout(() => {
//       setBuffering(false); // Hide loading overlay after 1 second
//     }, 1000);
//     window.scrollTo(0, 0); // Scroll to top
//     return () => {
//       clearTimeout(timeout); // Cleanup timeout on component unmount
//       setSearchQuery(""); //clear search input when page changes
//     };
//   }, [location.pathname, location]); //

//   useEffect(() => {
//     const fetchSearchResults = async () => {
//       if (!searchQuery) {
//         setIsSearching(false); // Reset state if search query is empty
//         return;
//       }

//       setIsSearching(true); // Indicate searching
//       try {
//         const searchUrl = `${baseUrl}/search/multi?query=${searchQuery}&api_key=${apiKey}`;
//         const response = await axios.get(searchUrl);
//         const data = await response.data;
//         setTimeout(() => {
//           setSearchResults(data.results || []);
//         });
//       } catch (error) {
//         console.error("Error fetching search results:", error);
//       }
//     };

//     fetchSearchResults(); // Trigger search whenever searchQuery changes
//   }, [searchQuery]);

//   return (
//     <>
//       {buffering ? (
//         <div className="flex justify-center items-center h-[59rem] loadingOverlay">
//           <LoadingOverlay />
//         </div>
//       ) : (
//         <>
//           <Navbar onSearch={setSearchQuery} isSearching={isSearching} />
//           {isSearching ? (
//             <SearchResults searchResults={searchResults} />
//           ) : (
//             <>
//             <Routes>
//               <Route path="/" element={<Home handleMovieClick={handleMovieClick}/>} />
//               {/* <Route path="movies" element={
//                  <div className="p-10">
//                   <AddItem />
//                   <ListView />
//                   </div>
//               } /> */}
//               {/* <Route path="movies" element={<Counter />} /> */}
//               <Route path="movies" element={<Movies handleMovieClick={handleMovieClick}/>} />
//               <Route path="tvshows" element={<TvShows handleTvClick={handleTvClick}/>} />
//             </Routes>
//             <MovieOverlay
//                 movieId={selectedId}
//                 isOpen={isModalOpen}
//                 onClose={() => setIsModalOpen(false)}
//               />
//             <TvOverlay
//                 tvId={selectedId}
//                 isOpen={isModalOpen}
//                 onClose={() => setIsModalOpen(false)}
//               />
//             </> 
//           )}
//           <Footer />
//         </>
//       )}
//     </>
//   );
// };

// export default App;
