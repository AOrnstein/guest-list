import { useState, useEffect } from "react";
import View from "./View";

export default function GuestListView({ setSelectedId }) {
  const [guests, setGuests] = useState([]);
  useEffect(() => {
    const syncGuest = async () => {
      const results = [
        {
          id: 1,
          name: "Penny Nickel",
          email: "penny@quarter.com",
          phone: "123-456-7890",
          bio: "oatmeal advocate",
          job: "Global Accounts Engineer",
        },
        {
          id: 2,
          name: "adfs fds",
          email: "asfd@aa.com",
          phone: "1-123-456-7890",
          bio: "text",
          job: "Job",
        },
      ];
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
