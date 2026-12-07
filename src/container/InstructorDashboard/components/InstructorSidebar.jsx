
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LogoutUser } from '../../../redux/slice/auth.slice';

function InstructorSidebar() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  const user = auth?.user?.data || auth?.user || {};
  const isAdmin = ['admin', 'Admin'].includes(user?.role);

  const [unreadQueries, setUnreadQueries] = useState(0);

  useEffect(() => {
    if (!isAdmin) return;

    let isMounted = true;

    const fetchContactNotifications = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/v2/contact/all',
          {
            method: 'GET',
            credentials: 'include',
            headers: {
              Accept: 'application/json'
            }
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Failed to fetch queries');
        }

        const contacts = Array.isArray(result.data)
          ? result.data
          : [];

        const unreadCount = contacts.filter(
          (contact) =>
            contact.isRead === false &&
            contact.status !== 'Resolved'
        ).length;

        if (isMounted) {
          setUnreadQueries(unreadCount);
        }
      } catch (error) {
        console.error('Contact notification error:', error);
      }
    };

    fetchContactNotifications();

    const interval = setInterval(fetchContactNotifications, 30000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [isAdmin]);

  const handleLogout = () => {
    const userId = auth?.user?.data?._id || auth?.user?._id;

    if (userId) {
      dispatch(LogoutUser(userId));
    }
  };

  const getLinkClass = ({ isActive }) =>
    `list-group-item${isActive ? ' active' : ''}`;

  return (
    <div className="col-xl-3">
      <nav className="navbar navbar-light navbar-expand-xl mx-0">
        <div
          className="offcanvas offcanvas-end"
          tabIndex={-1}
          id="offcanvasNavbar"
          aria-labelledby="offcanvasNavbarLabel"
        >
          <div className="offcanvas-header bg-light">
            <h5 className="offcanvas-title" id="offcanvasNavbarLabel">
              My profile
            </h5>

            <button
              type="button"
              className="btn-close text-reset"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            />
          </div>

          <div className="offcanvas-body p-3 p-xl-0">
            <div className="bg-dark border rounded-3 pb-0 p-3 w-100">
              <div className="list-group list-group-dark list-group-borderless">

                <NavLink to="/instructor-dashboard" className={getLinkClass}>
                  <i className="bi bi-ui-checks-grid fa-fw me-2" />
                  Dashboard
                </NavLink>

                <NavLink to="/Instructor_Create_Course" className={getLinkClass}>
                  <i className="bi bi-basket fa-fw me-2" />
                  My course
                </NavLink>

                <NavLink to="/Instructor_Student_list" className={getLinkClass}>
                  <i className="bi bi-people fa-fw me-2" />
                  Students
                </NavLink>

                <NavLink to="/Instructor_Review" className={getLinkClass}>
                  <i className="bi bi-star fa-fw me-2" />
                  Reviews
                </NavLink>

                {isAdmin && (
                <NavLink to="/admin/contact-queries" className={getLinkClass}>
  <i className="bi bi-envelope me-2"></i>
  Contact Queries
</NavLink>
                )}

                <NavLink to="/user-profilEdit" className={getLinkClass}>
                  <i className="bi bi-pencil-square fa-fw me-2" />
                  Edit Profile
                </NavLink>

                <NavLink to="/instructor-settings" className={getLinkClass}>
                  <i className="bi bi-gear fa-fw me-2" />
                  Settings
                </NavLink>

                <NavLink to="/instructor-delete-profile" className={getLinkClass}>
                  <i className="bi bi-trash fa-fw me-2" />
                  Delete Profile
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="list-group-item text-danger bg-danger-soft-hover border-0 text-start w-100"
                >
                  <i className="fas fa-sign-out-alt fa-fw me-2" />
                  Sign Out
                </button>

              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default InstructorSidebar;


// import React from 'react';
// import { NavLink } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { LogoutUser } from '../../../redux/slice/auth.slice';

// /**
//  * InstructorSidebar component provides the navigation menu for all 
//  * pages in the Instructor dashboard, including profile actions.
//  */
// function InstructorSidebar() {
//   const dispatch = useDispatch();
//   const auth = useSelector((state) => state.auth);

//   // Trigger Redux thunk action to log out the user
//   const handleLogout = () => {
//     const userId = auth?.user?.data?._id || auth?.user?._id;
//     if (userId) {
//       dispatch(LogoutUser(userId));
//     }
//   };

//   // Helper function to dynamically assign the active class to NavLinks
//   const getLinkClass = ({ isActive }) =>
//     `list-group-item${isActive ? ' active' : ''}`;

//   return (
//     <div className="col-xl-3">
//       {/* Responsive offcanvas container for mobile views */}
//       <nav className="navbar navbar-light navbar-expand-xl mx-0">
//         <div
//           className="offcanvas offcanvas-end"
//           tabIndex={-1}
//           id="offcanvasNavbar"
//           aria-labelledby="offcanvasNavbarLabel"
//         >
//           {/* Header on mobile screens */}
//           <div className="offcanvas-header bg-light">
//             <h5 className="offcanvas-title" id="offcanvasNavbarLabel">My profile</h5>
//             <button
//               type="button"
//               className="btn-close text-reset"
//               data-bs-dismiss="offcanvas"
//               aria-label="Close"
//             />
//           </div>

//           {/* Sidebar Menu Body */}
//           <div className="offcanvas-body p-3 p-xl-0">
//             <div className="bg-dark border rounded-3 pb-0 p-3 w-100">
//               <div className="list-group list-group-dark list-group-borderless">

//                 {/* Navigation Links */}
//                 <NavLink to="/instructor-dashboard" className={getLinkClass}>
//                   <i className="bi bi-ui-checks-grid fa-fw me-2" />Dashboard
//                 </NavLink>

//                 <NavLink to="/Instructor_Create_Course" className={getLinkClass}>
//                   <i className="bi bi-basket fa-fw me-2" />My course
//                 </NavLink>

//                 {/* <NavLink to="/Instructor_Earning" className={getLinkClass}>
//                   <i className="bi bi-graph-up fa-fw me-2" />Earnings
//                 </NavLink> */}

//                 <NavLink to="/Instructor_Student_list" className={getLinkClass}>
//                   <i className="bi bi-people fa-fw me-2" />Students
//                 </NavLink>

//                 {/* <NavLink to="/Instructor_Order" className={getLinkClass}>
//                   <i className="bi bi-folder-check fa-fw me-2" />Orders
//                 </NavLink> */}

//                 <NavLink to="/Instructor_Review" className={getLinkClass}>
//                   <i className="bi bi-star fa-fw me-2" />Reviews
//                 </NavLink>

//                 {/* <NavLink to="/Instructor_Payout" className={getLinkClass}>
//                   <i className="bi bi-wallet2 fa-fw me-2" />Payouts
//                 </NavLink> */}

//                 {/* Placeholder/Static Actions */}
//                 <NavLink to="/user-profilEdit" className={getLinkClass}>
//                   <i className="bi bi-pencil-square fa-fw me-2" />
//                   Edit Profile
//                 </NavLink>

//                 <NavLink to="/instructor-settings" className={getLinkClass}>
//                   <i className="bi bi-gear fa-fw me-2" />
//                   Settings
//                 </NavLink>

//                 <NavLink to="/instructor-delete-profile" className={getLinkClass}>
//                   <i className="bi bi-trash fa-fw me-2" />
//                   Delete Profile
//                 </NavLink>

//                 {/* Logout Trigger button */}
//                 <button
//                   onClick={handleLogout}
//                   className="list-group-item text-danger bg-danger-soft-hover border-0 text-start w-100"
//                 >
//                   <i className="fas fa-sign-out-alt fa-fw me-2" />Sign Out
//                 </button>

//               </div>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </div>
//   );
// }

// export default InstructorSidebar;
