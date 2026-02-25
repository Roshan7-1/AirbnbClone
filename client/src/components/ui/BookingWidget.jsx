import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { differenceInDays } from 'date-fns';
import { toast } from 'react-toastify';

import { useAuth } from '../../../hooks';
import axiosInstance from '@/utils/axios';
import DatePickerWithRange from './DatePickerWithRange';

const BookingWidget = ({ place }) => {
  const [dateRange, setDateRange] = useState({ from: null, to: null });

  const [bookingData, setBookingData] = useState({
    noOfGuests: 1,
    name: '',
    phone: '',
  });

  const [redirect, setRedirect] = useState('');
  const { user } = useAuth();

  const { noOfGuests, name, phone } = bookingData;
  const { _id: id, price } = place;

  // Auto fill name if user logged in
  useEffect(() => {
    if (user) {
      setBookingData(prev => ({ ...prev, name: user.name }));
    }
  }, [user]);

  // Calculate nights
  const numberOfNights =
    dateRange.from && dateRange.to
      ? differenceInDays(
          new Date(dateRange.to).setHours(0, 0, 0, 0),
          new Date(dateRange.from).setHours(0, 0, 0, 0)
        )
      : 0;

  // Handle input
  const handleBookingData = e => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle booking
  const handleBooking = async () => {
    if (!user) return setRedirect('/login');

    if (numberOfNights < 1) {
      return toast.error('Please select valid dates');
    }
    if (noOfGuests < 1) {
      return toast.error("No. of guests can't be less than 1");
    }
    if (noOfGuests > place.maxGuests) {
      return toast.error(
        `Allowed max. no. of guests: ${place.maxGuests}`
      );
    }
    if (name.trim() === '') {
      return toast.error("Name can't be empty");
    }
    if (phone.trim() === '') {
      return toast.error("Phone can't be empty");
    }

    try {
      const response = await axiosInstance.post('/bookings', {
        place: id,
        checkIn: dateRange.from,
        checkOut: dateRange.to,
        noOfGuests,
        name,
        phone,
        price: numberOfNights * price,
      });

      setRedirect(`/account/bookings/${response.data._id}`);
    } catch (err) {
      toast.error('Booking failed');
    }
  };

  if (redirect) return <Navigate to={redirect} />;

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-md">
      <div className="text-2xl text-center">
        ₹{price} <span className="text-sm">/ per night</span>
      </div>

      <DatePickerWithRange
        dateRange={dateRange}
        setDateRange={setDateRange}
      />

      {numberOfNights > 0 && (
        <div className="mt-4 space-y-2">
          <input
            type="number"
            name="noOfGuests"
            value={noOfGuests}
            onChange={handleBookingData}
            placeholder="Number of guests"
            className="w-full rounded-lg border p-2"
          />

          <input
            type="text"
            name="name"
            value={name}
            onChange={handleBookingData}
            placeholder="Your full name"
            className="w-full rounded-lg border p-2"
          />

          <input
            type="tel"
            name="phone"
            value={phone}
            onChange={handleBookingData}
            placeholder="Phone number"
            className="w-full rounded-lg border p-2"
          />
        </div>
      )}

      <button
        onClick={handleBooking}
        className="mt-4 w-full rounded-full bg-primary p-3 text-white"
      >
        Book this place
        {numberOfNights > 0 && (
          <span> for ₹{numberOfNights * price}</span>
        )}
      </button>
    </div>
  );
};

export default BookingWidget;