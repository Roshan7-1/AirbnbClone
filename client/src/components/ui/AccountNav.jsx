import { Link, useLocation } from "react-router-dom";

const AccountNav = () => {
  const { pathname } = useLocation();
  let subpage = pathname.split('/')?.[2];

  if (subpage === undefined) {
    subpage = 'profile';
  }

  const linkClasses = (type = null) => {
    let classes =
      'flex justify-center mx-10 md:mx-0 gap-1 py-2 px-6 rounded-full';

    if (type === subpage) {
      classes += ' bg-primary text-white';
    } else {
      classes += ' bg-gray-200';
    }

    return classes;
  };

  return (
    <nav className="mt-24 mb-8 flex w-full flex-col justify-center gap-2 md:flex-row md:p-0">
      <Link className={linkClasses('profile')} to={'/account'}>
        Profile
      </Link>

      <Link className={linkClasses('bookings')} to={'/account/bookings'}>
        Bookings
      </Link>

      <Link className={linkClasses('places')} to={'/account/places'}>
        Places
      </Link>
    </nav>
  );
};

export default AccountNav;
