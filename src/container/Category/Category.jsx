
import { useState } from "react";
import useSerch from "../../Hook/useSerch";
import withReduxFeach from "../../hoc/withReduxFeach";
import { getCategory } from "../../redux/slice/CategorySlice";
import { NavLink, useParams, useNavigate } from "react-router-dom";

function Category({ category }) {
  const params = useParams();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const { search, setSeach, filterData } = useSerch(category || [], [
    "name",
    "desciption",
  ]);

  let filteredCategories = filterData || [];

  if (params._id) {
    filteredCategories = filteredCategories.filter(
      (v) =>
        String(v.parent_id?._id ?? v.parent_id) === String(params._id)
    );
  }

  const totalPages = Math.ceil(
    filteredCategories.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentCategories = filteredCategories.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleSearch = (value) => {
    setSeach(value);
    setCurrentPage(1);
  };

  const handleClick = (_id) => {
    const hasChildren = category.some(
      (v) =>
        String(v.parent_id?._id ?? v.parent_id) === String(_id)
    );

    if (hasChildren) {
      navigate(`/category/${_id}`);
    } else {
      navigate(`/course/${_id}`);
    }
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <main>
      {/* Page Banner START */}
      <section
        className="bg-blue align-items-center d-flex"
        style={{
          background:
            "url(assets/images/pattern/04.png) no-repeat center center",
          backgroundSize: "cover",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <h1 className="text-white">Categories</h1>

              <div className="d-flex justify-content-center">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb breadcrumb-dark breadcrumb-dots mb-0">
                    <li className="breadcrumb-item">
                      <NavLink to="/">Home</NavLink>
                    </li>
                    <li
                      className="breadcrumb-item active"
                      aria-current="page"
                    >
                      Categories classic
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Page Banner END */}

      {/* Page Content START */}
      <section className="py-5">
        <div className="container px-4 px-lg-5">
          <div className="row">
            <div className="col-12">
              {/* Search START */}
              <div className="row mb-4 align-items-center">
                <div className="col-xl-6">
                  <form
                    className="bg-body shadow rounded p-2"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <div className="input-group input-borderless">
                      <input
                        className="form-control me-1"
                        type="search"
                        placeholder="Find your categories"
                        value={search || ""}
                        onChange={(e) =>
                          handleSearch(e.target.value)
                        }
                      />

                      <button
                        type="button"
                        className="btn btn-primary mb-0 rounded z-index-1"
                      >
                        <i className="fas fa-search" />
                      </button>
                    </div>
                  </form>
                </div>

                <div className="col-xl-3 mt-3 mt-xl-0">
                  <form className="bg-body shadow rounded p-2 input-borderless">
                    <select
                      className="form-select form-select-sm js-choice border-0"
                      aria-label="Category sorting"
                    >
                      <option value="">Most Viewed</option>
                      <option>Recently search</option>
                      <option>Most popular</option>
                      <option>Top rated</option>
                    </select>
                  </form>
                </div>

                <div className="col-12 col-xl-3 d-flex justify-content-end align-items-center mt-3 mt-xl-0">
                  <p className="mb-0 text-end">
                    Showing{" "}
                    {filteredCategories.length === 0
                      ? 0
                      : startIndex + 1}
                    -
                    {Math.min(
                      startIndex + itemsPerPage,
                      filteredCategories.length
                    )}{" "}
                    of {filteredCategories.length} results
                  </p>
                </div>
              </div>
              {/* Search END */}

              {/* Category Grid START */}
              <div className="row g-4">
                {currentCategories.length > 0 ? (
                  currentCategories.map((v) => (
                    <div
                      className="col-sm-6 col-md-4 col-xl-3"
                      key={v._id}
                      onClick={() => handleClick(v._id)}
                      style={{ cursor: "pointer" }}
                    >
                      <div className="text-decoration-none">
                        <div className="card shadow h-100">
                          <img
                            src={
                              v?.category_img?.[0]?.url ||
                              "/assets/images/default-category.jpg"
                            }
                            className="card-img-top"
                            alt={v.name}
                            style={{
                              height: "180px",
                              objectFit: "cover",
                            }}
                          />

                          <div className="card-body pb-0">
                            <div className="d-flex justify-content-between mb-2">
                              <span className="badge bg-purple bg-opacity-10 text-purple">
                                Category
                              </span>

                              <span className="h6 fw-light mb-0">
                                <i className="far fa-heart" />
                              </span>
                            </div>

                            <h5 className="card-title">
                              {v.name}
                            </h5>
                          </div>

                          <div className="card-footer pt-0 pb-3">
                            <div className="d-flex justify-content-between">
                              <span className="h6 fw-light mb-0">
                                {v.desciption}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-12 text-center py-5">
                    <h4>No Categories Found</h4>
                    <p className="text-muted mb-0">
                      Please try another search.
                    </p>
                  </div>
                )}
              </div>
              {/* Category Grid END */}

              {/* Pagination START */}
              {totalPages > 1 && (
                <div className="col-12">
                  <nav
                    className="mt-4 d-flex justify-content-center"
                    aria-label="Category pagination"
                  >
                    <ul className="pagination pagination-primary-soft rounded mb-0">
                      <li
                        className={`page-item mb-0 ${
                          currentPage === 1 ? "disabled" : ""
                        }`}
                      >
                        <button
                          type="button"
                          className="page-link"
                          disabled={currentPage === 1}
                          onClick={() =>
                            handlePageChange(currentPage - 1)
                          }
                        >
                          <i className="fas fa-angle-double-left" />
                        </button>
                      </li>

                      {Array.from(
                        { length: totalPages },
                        (_, i) => i + 1
                      ).map((page) => (
                        <li
                          key={page}
                          className={`page-item mb-0 ${
                            currentPage === page ? "active" : ""
                          }`}
                        >
                          <button
                            type="button"
                            className="page-link"
                            onClick={() =>
                              handlePageChange(page)
                            }
                          >
                            {page}
                          </button>
                        </li>
                      ))}

                      <li
                        className={`page-item mb-0 ${
                          currentPage === totalPages
                            ? "disabled"
                            : ""
                        }`}
                      >
                        <button
                          type="button"
                          className="page-link"
                          disabled={currentPage === totalPages}
                          onClick={() =>
                            handlePageChange(currentPage + 1)
                          }
                        >
                          <i className="fas fa-angle-double-right" />
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              )}
              {/* Pagination END */}
            </div>
          </div>
        </div>
      </section>
      {/* Page Content END */}

      {/* Newsletter START */}
      <section className="pt-0">
        <div className="container position-relative overflow-hidden">
          <figure className="position-absolute top-50 start-50 translate-middle ms-3">
            <svg>
              <path
                d="m496 22.999c0 10.493-8.506 18.999-18.999 18.999s-19-8.506-19-18.999 8.507-18.999 19-18.999 18.999 8.506 18.999 18.999z"
                fill="#fff"
                fillRule="evenodd"
                opacity=".502"
              />
              <path
                d="m775 102.5c0 5.799-4.701 10.5-10.5 10.5-5.798 0-10.499-4.701-10.499-10.5 0-5.798 4.701-10.499 10.499-10.499 5.799 0 10.5 4.701 10.5 10.499z"
                fill="#fff"
                fillRule="evenodd"
                opacity=".102"
              />
              <path
                d="m192 102c0 6.626-5.373 11.999-12 11.999s-11.999-5.373-11.999-11.999c0-6.628 5.372-12 11.999-12s12 5.372 12 12z"
                fill="#fff"
                fillRule="evenodd"
                opacity=".2"
              />
              <path
                d="m20.499 10.25c0 5.66-4.589 10.249-10.25 10.249-5.66 0-10.249-4.589-10.249-10.249-0-5.661 4.589-10.25 10.249-10.25 5.661-0 10.25 4.589 10.25 10.25z"
                fill="#fff"
                fillRule="evenodd"
                opacity=".2"
              />
            </svg>
          </figure>

          <figure className="position-absolute bottom-0 end-0 mb-5 d-none d-sm-block">
            <svg
              className="rotate-130"
              width="258.7px"
              height="86.9px"
              viewBox="0 0 258.7 86.9"
            >
              <path
                stroke="white"
                fill="none"
                strokeWidth={2}
                d="M0,7.2c16,0,16,25.5,31.9,25.5c16,0,16-25.5,31.9-25.5c16,0,16,25.5,31.9,25.5c16,0,16-25.5,31.9-25.5 c16,0,16,25.5,31.9,25.5c16,0,16-25.5,31.9-25.5c16,0,16,25.5,31.9,25.5s16-25.5,31.9-25.5"
              />
              <path
                stroke="white"
                fill="none"
                strokeWidth={2}
                d="M0,57c16,0,16,25.5,31.9,25.5c16,0,16-25.5,31.9-25.5c16,0,16,25.5,31.9,25.5c16,0,16-25.5,31.9-25.5 c16,0,16,25.5,31.9,25.5c16,0,16-25.5,31.9-25.5c16,0,16,25.5,31.9,25.5s16-25.5,31.9-25.5"
              />
            </svg>
          </figure>

          <div className="bg-grad-pink p-3 p-sm-5 rounded-3">
            <div className="row justify-content-center position-relative">
              <figure className="fill-white opacity-1 position-absolute top-50 start-0 translate-middle-y">
                <svg width="141px" height="141px">
                  <path d="M140.520,70.258 C140.520,109.064 109.062,140.519 70.258,140.519 C31.454,140.519 -0.004,109.064 -0.004,70.258 C-0.004,31.455 31.454,-0.003 70.258,-0.003 C109.062,-0.003 140.520,31.455 140.520,70.258 Z" />
                </svg>
              </figure>

              <div className="col-12 position-relative my-2 my-sm-3">
                <div className="row align-items-center">
                  <div className="col-lg-6">
                    <h3 className="text-white mb-3 mb-lg-0">
                      Are you ready for a more great Conversation?
                    </h3>
                  </div>

                  <div className="col-lg-6 text-lg-end">
                    <form
                      className="bg-body rounded p-2"
                      onSubmit={(e) => e.preventDefault()}
                    >
                      <div className="input-group">
                        <input
                          className="form-control border-0 me-1"
                          type="email"
                          placeholder="Type your email here"
                        />

                        <button
                          type="button"
                          className="btn btn-dark mb-0 rounded"
                        >
                          Subscribe
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Newsletter END */}
    </main>
  );
}

export default withReduxFeach(
  Category,
  getCategory,
  (state) => state.category
);
