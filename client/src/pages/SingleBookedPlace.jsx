import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import AddressLink from "../components/ui/Addresslink";
import PlaceGallery from "../components/ui/PlaceGallery";
import BookingDates from "../components/ui/BookingDates";

export default function SingleBookedPlace() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/bookings/${id}`).then((response) => {
        setBooking(response.data);
      });
    }
  }, [id]);

  if (!booking) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div className="mt-8 px-4 md:px-0">
      <h1 className="text-3xl font-semibold">{booking.place.title}</h1>

      <AddressLink>{booking.place.address}</AddressLink>

      <PlaceGallery place={booking.place} />

      <div className="bg-gray-100 p-6 my-6 rounded-2xl flex flex-col md:flex-row justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold mb-2">Your booking information</h2>

          <BookingDates booking={booking} />
        </div>

        <div className="bg-primary text-white p-4 rounded-2xl mt-4 md:mt-0">
          <div className="text-sm">Total price</div>
          <div className="text-2xl font-bold">₹ {booking.price}</div>
        </div>
      </div>
    </div>
  );
}