import { useState, useEffect } from "react";
import View from "./View";
import { getGuests } from "./api/guests";

export default function GuestListView({ setSelectedId }) {
  const [guests, setGuests] = useState([]);
  useEffect(() => {
    const syncGuest = async () => {
      const results = await getGuests();
      console.log(results);
      setGuests(results);
    };

    syncGuest();
  }, []);
  return (
    <View title="Guest List">
      <ul className="guests">
        <li className="list-head">
          <span className="name">Name</span>
          <span className="email">Email</span>
          <span className="phone">Phone</span>
        </li>
        {guests.map((guest) => (
          <li
            key={guest.id}
            className="list-row"
            onClick={() => setSelectedId(guest.id)}
          >
            <span className="name">{guest.name}</span>
            <span className="email">{guest.email}</span>
            <span className="phone">{guest.phone}</span>
          </li>
        ))}
      </ul>

      <p>Select a guest to see more details</p>
    </View>
  );
}
