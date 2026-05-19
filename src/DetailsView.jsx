import { useState, useEffect } from "react";
import View from "./View";

export default function DetailsView({ selectedId, setSelectedId }) {
  const [guest, setGuest] = useState(null);
  useEffect(() => {
    const syncGuest = async () => {
      const data = {
        id: 1,
        name: "Penny Nickel",
        email: "penny@quarter.com",
        phone: "123-456-7890",
        bio: "oatmeal advocate",
        job: "Global Accounts Engineer",
      };
      setGuest(data);
    };

    syncGuest();
  }, [selectedId]);

  if (!guest) return <p>Loading...</p>;

  return (
    <View title="Guest Details">
      <article>
        <h2>{guest.name}</h2>
        <h3>{guest.job}</h3>
        <p>{guest.email}</p>
        <p>{guest.phone}</p>
        <p>{guest.bio}</p>
        <button onClick={() => setSelectedId(null)}>Back</button>
      </article>
    </View>
  );
}
