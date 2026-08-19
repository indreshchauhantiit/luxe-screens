import { useState } from "react";
import TheatreCard from "./TheatreCard";
import theatres from "./theatres";

function Gallery() {

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [sort, setSort] = useState("default");


  let filteredTheatres = theatres.filter((theatre) => {

    const matchesSearch =
      theatre.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      theatre.category === category;

    return matchesSearch && matchesCategory;

  });


  if (sort === "low") {

    filteredTheatres.sort(
      (a, b) => a.price - b.price
    );

  }

  if (sort === "high") {

    filteredTheatres.sort(
      (a, b) => b.price - a.price
    );

  }


  return (

    <section className="gallery-page">

      <div className="gallery-header">

        <p>OUR COLLECTION</p>

        <h1>
          Theatre <span>Gallery</span>
        </h1>

        <p>
          Explore our premium private theatres.
        </p>

      </div>


      {/* SEARCH */}

      <div className="search-container">

        <input
          type="text"
          placeholder="Search Theatre..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* FILTER */}

      <div className="filter-container">

        <div className="categories">

          {[
            "All",
            "Couple",
            "Birthday",
            "Luxury",
          ].map((item) => (

            <button
              key={item}
              className={
                category === item
                  ? "filter-active"
                  : ""
              }
              onClick={() =>
                setCategory(item)
              }
            >
              {item}
            </button>

          ))}

        </div>


        {/* SORT */}

        <div className="sort-container">

          <label>Sort:</label>

          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value)
            }
          >

            <option value="default">
              Default
            </option>

            <option value="low">
              Price Low → High
            </option>

            <option value="high">
              Price High → Low
            </option>

          </select>

        </div>

      </div>


      {/* RESULTS */}

      <div className="gallery-grid">

        {filteredTheatres.length > 0 ? (

          filteredTheatres.map((theatre) => (

            <TheatreCard
              key={theatre.id}
              theatre={theatre}
            />

          ))

        ) : (

          <div className="no-result">

            <h2>
              No Theatre Found
            </h2>

            <p>
              Try another search or category.
            </p>

          </div>

        )}

      </div>

    </section>

  );
}

export default Gallery;