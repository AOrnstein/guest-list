import { useState } from "react";
import GuestListView from "./GuestListView";
import DetailsView from "./DetailsView";

export default function App() {
  const [selectedId, setSelectedId] = useState(null);

  if (selectedId === null)
    return <GuestListView setSelectedId={setSelectedId} />;
  return <DetailsView selectedId={selectedId} setSelectedId={setSelectedId} />;
}
