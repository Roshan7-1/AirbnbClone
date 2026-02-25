import React from "react";
import { differenceInCalendarDays, format } from "date-fns";

const BookingDates = ({ booking, className = "" }) => {
  return (
    <div className={"flex gap-1 " + className}>
      {/* Nights count */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752"
        />
      </svg>

      {differenceInCalendarDays(
        new Date(booking.checkOut),
        new Date(booking.checkIn)
      )}{" "}
      nights:

      {/* Check-in */}
      <div className="ml-2 flex items-center gap-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-6 w-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6.75 3v2.25M17.25 3v2.25M3.75 8.25h16.5M6.75 12h.008v.008H6.75V12zm3.75 0h.008v.008H10.5V12zm3.75 0h.008v.008H14.25V12zm-7.5 3h.008v.008H6.75V15zm3.75 0h.008v.008H10.5V15zm3.75 0h.008v.008H14.25V15z"
          />
        </svg>

        {format(new Date(booking.checkIn), "dd-MM-yyyy")} &rarr;
      </div>

      {/* Check-out */}
      <div className="flex items-center gap-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-6 w-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6.75 3v2.25M17.25 3v2.25M3.75 8.25h16.5M6.75 12h.008v.008H6.75V12zm3.75 0h.008v.008H10.5V12zm3.75 0h.008v.008H14.25V12zm-7.5 3h.008v.008H6.75V15zm3.75 0h.008v.008H10.5V15zm3.75 0h.008v.008H14.25V15z"
          />
        </svg>

        {format(new Date(booking.checkOut), "dd-MM-yyyy")}
      </div>
    </div>
  );
};

export default BookingDates;