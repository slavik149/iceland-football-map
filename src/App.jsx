import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import L from "leaflet";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
export default function App() {
const clubs = [
  {
    name: "Valur",
    stadium: "N1-völlurinn Hlíðarenda",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=ba78e821-0820-4358-bd59-8b3b5a96c1f4",
    position: [64.132798, -21.923455],
  },
  {
    name: "KR",
    stadium: "Meistaravellir",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=82b4a290-6bf0-414a-b292-bb11b2c884a6",
    position: [64.146381, -21.966789],
  },
  {
    name: "Víkingur R.",
    stadium: "Víkingsvöllur",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=b8adbd1c-b837-4f2f-8b96-b02009c26344",
    position: [64.116967, -21.852664],
  },
  {
    name: "Stjarnan",
    stadium: "Samsungvöllurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=d588827d-21f1-42d7-83c9-15dd8ab4d294",
    position: [64.087426, -21.928956],
  },
  {
    name: "Fram",
    stadium: "Lambhagavöllurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=f9e13ccb-cfd8-4d26-a479-b41230900197",
    position: [64.13141128654429, -21.734043794299055],
  },
  {
    name: "FH",
    stadium: "Kaplakrikavöllur",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=98827182-4af0-4f8b-b6f4-0aaeed8fde45",
    position: [64.075779, -21.938395],
  },
  {
    name: "ÍBV",
    stadium: "Hásteinsvöllur",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=5aa260ce-3bfa-4377-b4ee-3595207efc3a",
    position: [63.439418802535506, -20.28750494215483],
  },
  {
    name: "KA",
    stadium: "Greifavöllurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=0d23d358-dd73-4c3a-8f4e-c225e273519c",
    position: [65.676658, -18.114329],
  },
  {
    name: "ÍA",
    stadium: "ELKEM völlurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=04772e1f-0323-4dee-821c-88809b2499d4",
    position: [64.31763175164701, -22.05961559058406],
  },
  {
    name: "Þór",
    stadium: "VÍS völlurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=5580fa53-772d-4be8-8f0b-e4c26ee9ad6a",
    position: [65.690582, -18.119095],
  },
  {
    name: "Keflavík",
    stadium: "HS Orku völlurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=135b7edd-e558-4dfe-a1dd-2956ac5a4bf3",
    position: [63.99798510812401, -22.55842513411343],
  },
  {
    name: "Breiðablik",
    stadium: "Kópavogsvöllur",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=9cbcd4bf-2e6c-4e89-baa4-5323dbe60bd3",
    position: [64.104126, -21.896765],
  },
];
  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer
        center={[64.9631, -19.0208]}
        zoom={6}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="© OpenStreetMap contributors"
        />
{clubs.map((club, index) => (
  <Marker key={index} position={club.position}>
<Popup>
  <div style={{ textAlign: "center" }}>
    <img
      src={club.logo}
      alt={club.name}
      style={{ width: "60px", height: "60px", objectFit: "contain" }}
    />
    <h3> {club.name}</h3>
    <p><b>Stadium:</b> {club.stadium}</p>
    <p><b>League:</b> {club.league}</p>
  </div>
</Popup>
  </Marker>
))}


      </MapContainer>
    </div>
  );
}
