
import React from "react";
import { useSelector } from "react-redux";
import Carousel from "react-material-ui-carousel";
import FavoriteIcon from "@mui/icons-material/Favorite";
import {
  useGetWhistlistQuery,
  useUpdateWhistlistMutation,
} from "../../redux/Api/wishlist.api";
import { useGetallcourseQuery, } from "../../redux/Api/Course.api";
import { useGetcontentQuery } from "../../redux/Api/Content.api";
import UserHeader from "./componets/UserHeader";
import UserSildeBar from "./componets/UserSildeBar";

function UserWiishlist() {
  const auth = useSelector((state) => state.auth);

  const { data: wishlist } = useGetWhistlistQuery();
  const { data: course } = useGetallcourseQuery();
  const { data: content } = useGetcontentQuery();
  const [updateWhitlist] = useUpdateWhistlistMutation();

  const filterwishlist = wishlist?.data?.find(
    (item) => item.user_id === auth?.user?.data?._id
  );

  const filtercoure = course?.data?.filter((item) =>
    filterwishlist?.items?.some(
      (wishlistItem) => wishlistItem.course === item._id
    )
  );

  const handlewhistlist = async (course_id) => {
    const existData = filterwishlist?.items?.find(
      (item) => item.course === course_id
    );

    if (existData) {
      const deletdata = filterwishlist?.items.filter(
        (item) => item._id !== existData._id
      );

      await updateWhitlist({
        _id: filterwishlist._id,
        user_id: auth?.user?.data?._id,
        items: deletdata,
      });
    }
  };

  const handleRemoveall = async () => {
    if (!filterwishlist?._id) return;

    await updateWhitlist({
      _id: filterwishlist._id,
      user_id: auth?.user?.data?._id,
      items: [],
    });
  };

  return (
    <main>
      <UserHeader />

      <section className="pt-0">
        <div className="container">
          <div className="row">
            <UserSildeBar />

            <div className="col-xl-9">
              <div className="card border rounded-3">
                <div className="card-header border-bottom">
                  <div className="d-sm-flex justify-content-sm-between align-items-center">
                    <div>
                      <h3 className="mb-1">My Wishlist</h3>
                      <p className="mb-0">
                        You have {filtercoure?.length || 0} items in your wishlist
                      </p>
                    </div>

                    <button
                      type="button"
                      className="btn btn-danger-soft mt-3 mt-sm-0"
                      onClick={handleRemoveall}
                      disabled={!filtercoure?.length}
                    >
                      <i className="fas fa-trash me-2" />
                      Remove all
                    </button>
                  </div>
                </div>

                <div className="card-body">
                  {filtercoure?.length ? (
                    <div className="row g-4">
                      {filtercoure.map((item) => {
                        const lectureCount =
                          content?.data?.filter(
                            (lesson) =>
                              String(lesson.course_id) === String(item._id)
                          ).length || 0;

                        return (
                          <div className="col-md-6" key={item._id}>
                            <div className="card h-100 shadow-sm border rounded-3 overflow-hidden">
                              <div className="position-relative">
                                <Carousel
                                  autoPlay={false}
                                  animation="slide"
                                  indicators={(item?.course_img?.length || 0) > 1}
                                  navButtonsAlwaysInvisible={(item?.course_img?.length || 0) <= 1}
                                >
                                  {item?.course_img?.map((image, index) => (
                                    <img
                                      key={image?._id || image?.url || index}
                                      src={image?.url}
                                      className="card-img-top"
                                      alt={item?.name || "Course"}
                                      style={{
                                        height: "190px",
                                        width: "100%",
                                        objectFit: "cover",
                                      }}
                                    />
                                  ))}
                                </Carousel>

                                <button
                                  type="button"
                                  onClick={() => handlewhistlist(item._id)}
                                  aria-label="Remove course from wishlist"
                                  className="btn btn-white rounded-circle shadow position-absolute d-flex align-items-center justify-content-center"
                                  style={{
                                    top: "12px",
                                    right: "12px",
                                    width: "48px",
                                    height: "48px",
                                    zIndex: 5,
                                    border: "none",
                                  }}
                                >
                                  <FavoriteIcon
                                    style={{
                                      color: "#e63950",
                                      fontSize: "32px",
                                    }}
                                  />
                                </button>
                              </div>

                              <div className="card-body p-3">
                                <h5
                                  className="card-title mb-2"
                                  style={{
                                    fontSize: "17px",
                                    fontWeight: 600,
                                    lineHeight: "1.4",
                                  }}
                                >
                                  {item?.name}
                                </h5>

                                <p
                                  className="mb-3"
                                  style={{
                                    fontSize: "14px",
                                    lineHeight: "1.6",
                                    color: "#555555",
                                    fontWeight: 500,
                                    display: "-webkit-box",
                                    WebkitLineClamp: 3,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                  }}
                                >
                                  {item?.desciption}
                                </p>

                                <div className="d-flex align-items-center mb-2">
                                  <div className="text-warning">
                                    <i className="fas fa-star" />
                                    <i className="fas fa-star" />
                                    <i className="fas fa-star" />
                                    <i className="fas fa-star" />
                                    <i className="fas fa-star-half-alt" />
                                  </div>
                                  <span className="small ms-2">4.5/5.0</span>
                                </div>
                              </div>

                              <div className="card-footer bg-transparent pt-0 pb-3 px-3">
                                <hr className="my-2" />
                                <div className="d-flex justify-content-between flex-wrap gap-2">
                                  <span className="small">
                                    <i className="far fa-clock text-danger me-2" />
                                    {item?.duration}
                                  </span>

                                  <span className="small">
                                    <i className="fas fa-table text-orange me-2" />
                                    {lectureCount} lectures
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-5">
                      <i className="bi bi-heart display-4 text-muted" />
                      <h5 className="mt-3 mb-1">Your wishlist is empty</h5>
                      <p className="text-muted mb-0">
                        Courses added to your wishlist will appear here.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default UserWiishlist;
