import { useState, useEffect } from "react";
import View from "./View";
import { getGuest } from "./api/guests";

export default function DetailsView({ selectedId, setSelectedId }) {
  const [guest, setGuest] = useState(null);
  useEffect(() => {
    const syncGuest = async () => {
      const data = await getGuest(selectedId);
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
