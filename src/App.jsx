import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix default marker icons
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
      stadiumPhoto:
        "https://usercontent.one/wp/www.nordicstadiums.com/wp-content/uploads/2017/08/Valsv%C3%B6llur-a.jpg?media=1735041034",
      position: [64.132798, -21.923455],
    },
  {
    name: "KR",
    stadium: "Meistaravellir",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=82b4a290-6bf0-414a-b292-bb11b2c884a6",
    stadiumPhoto: "https://usercontent.one/wp/www.nordicstadiums.com/wp-content/uploads/2017/12/Alvogenv%C3%B6llurinn-Kr-d.jpg",
    position: [64.146381, -21.966789],
  },
  {
    name: "Víkingur R.",
    stadium: "Víkingsvöllur",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=b8adbd1c-b837-4f2f-8b96-b02009c26344",
    stadiumPhoto: "https://i.ytimg.com/vi/icudLQw2QLo/maxresdefault.jpg",
    position: [64.116967, -21.852664],
  },
  {
    name: "Stjarnan",
    stadium: "Samsungvöllurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=d588827d-21f1-42d7-83c9-15dd8ab4d294",
    stadiumPhoto: "https://usercontent.one/wp/www.nordicstadiums.com/wp-content/uploads/2017/10/Samsung-v%C3%B6llurinn-i.jpg",
    position: [64.087426, -21.928956],
  },
  {
    name: "Fram",
    stadium: "Lambhagavöllurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=f9e13ccb-cfd8-4d26-a479-b41230900197",
    stadiumPhoto: "https://usercontent.one/wp/www.nordicstadiums.com/wp-content/uploads/2021/12/Ulfarsardal-vollur-FRAM-22b.jpg?media=1735041034",
    position: [64.13141128654429, -21.734043794299055],
  },
  {
    name: "FH",
    stadium: "Kaplakrikavöllur",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=98827182-4af0-4f8b-b6f4-0aaeed8fde45",
    stadiumPhoto: "https://stadiumdb.com/pictures/stadiums/isl/kaplakriki/kaplakriki04.jpg",
    position: [64.075779, -21.938395],
  },
  {
    name: "ÍBV",
    stadium: "Hásteinsvöllur",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=5aa260ce-3bfa-4377-b4ee-3595207efc3a",
    stadiumPhoto: "https://www.nordicstadiums.com/wp-content/uploads/2017/12/Hasteinsvollur-22a.jpg",
    position: [63.439418802535506, -20.28750494215483],
  },
  {
    name: "KA",
    stadium: "Greifavöllurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=0d23d358-dd73-4c3a-8f4e-c225e273519c",
    stadiumPhoto: "https://www.nordicstadiums.com/wp-content/uploads/2020/11/KA-Voellurinn-KA-Akureyri-23a.jpg",
    position: [65.676658, -18.114329],
  },
  {
    name: "ÍA",
    stadium: "ELKEM völlurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=04772e1f-0323-4dee-821c-88809b2499d4",
    stadiumPhoto: "https://scontent.frkv3-1.fna.fbcdn.net/v/t39.30808-6/511119559_10162656077553609_1822037352591465835_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=aa7b47&_nc_ohc=0BXOZ8ZAYEgQ7kNvwFc4seE&_nc_oc=AdpSdn88Li8HliLi4kvj6-Wiks9Ky-kRPmXo6xy0O1Dq5aV0bklgawdopIhhDAJ9Cns&_nc_zt=23&_nc_ht=scontent.frkv3-1.fna&_nc_gid=w0pr-T1Fa7qSC8618yzuCQ&_nc_ss=7b2a8&oh=00_Af539WtISNzeGR_N3H4M5XHlxpgoZ9o5ahSh7AKSKPQRTA&oe=6A1B8078",
    position: [64.31763175164701, -22.05961559058406],
  },
  {
    name: "Þór",
    stadium: "VÍS völlurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=5580fa53-772d-4be8-8f0b-e4c26ee9ad6a",
    stadiumPhoto: "https://pbs.twimg.com/media/CiGSacjXIAA0zsR.jpg",
    position: [65.690582, -18.119095],
  },
  {
    name: "Keflavík",
    stadium: "HS Orku völlurinn",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=135b7edd-e558-4dfe-a1dd-2956ac5a4bf3",
    stadiumPhoto: "https://www.europlan-online.de/files/a8fe3eeefe9b815437da164af5a78728.jpg",
    position: [63.99798510812401, -22.55842513411343],
  },
  {
    name: "Breiðablik",
    stadium: "Kópavogsvöllur",
    league: "Besta deild karla",
    logo: "https://comet.ksi.is/file?id=9cbcd4bf-2e6c-4e89-baa4-5323dbe60bd3",
    stadiumPhoto: "https://pbs.twimg.com/media/F1Fcr70XoAY8vaX.jpg",
    position: [64.104126, -21.896765],
  },
  {
  name: "Fylkir",
  stadium: "tekk VÖLLURINN",
  league: "lengju",
  position: [64.1037, -21.8890]
},
{
  name: "Þróttur R.",
  stadium: "AVIS völlurinn",
  league: "lengju",
  position: [64.1412, -21.9110]
},
{
  name: "Afturelding",
  stadium: "Malbikstöðin að Varmá",
  league: "lengju",
  position: [64.1660, -21.7120]
},
{
  name: "HK",
  stadium: "Kórinn",
  league: "lengju",
  position: [64.1030, -21.8790]
},
{
  name: "ÍR",
  stadium: "Þarfaþingsvöllurinn",
  league: "lengju",
  position: [64.1120, -21.8550]
},
{
  name: "Grindavík",
  stadium: "Stakkavíkurvöllur",
  league: "lengju",
  position: [63.8420, -22.4330]
},
{
  name: "Vestri",
  stadium: "Kerecisvöllurinn",
  league: "lengju",
  position: [66.0370, -23.4970]
},
{
  name: "Leiknir R.",
  stadium: "Leiknisvöllur",
  league: "lengju",
  position: [64.1110, -21.8220]
},
{
  name: "Grótta",
  stadium: "Vivaldivöllurinn",
  league: "lengju",
  position: [64.1620, -22.0060]
},
{
  name: "Njarðvík",
  stadium: "JBÓ völlurinn",
  league: "lengju",
  position: [63.9480, -22.6730]
},
{
  name: "Völsungur",
  stadium: "GPG völlurinn",
  league: "lengju",
  position: [65.7460, -17.3570]
},
{
  name: "Ægir",
  stadium: "GeoSalmo völlurinn",
  league: "lengju",
  position: [63.8350, -20.3990]
}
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

        {clubs.map((club, index) => {
          const isLengju = club.league === "lengju";

          const customIcon = L.divIcon({
            className: "custom-marker",
            html: `
              <div style="position: relative; width: 35px; height: 50px;">
                <img
                  src="https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png"
                  style="
                    width: 35px;
                    height: 50px;
                    position: absolute;
                    top: 0;
                    left: 0;
                    filter: ${
                      isLengju
                        ? "hue-rotate(140deg) saturate(2)"
                        : "none"
                    };
                  "
                />

                <img
                  src="${club.logo || ""}"
                  style="
                    width: 22px;
                    height: 22px;
                    object-fit: contain;
                    background: #2b82ff;
                    padding: 2px;
                    border-radius: 50%;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -55%);
                  "
                />
              </div>
            `,
            iconSize: [35, 50],
            iconAnchor: [17, 50],
            popupAnchor: [0, -50],
          });

          return (
            <Marker key={index} position={club.position} icon={customIcon}>
              <Popup>
                <div style={{ textAlign: "center" }}>
                  <h3>⚽ {club.name}</h3>
                  <p>
                    <b>Stadium:</b> {club.stadium}
                  </p>
                  <p>
                    <b>League:</b> {club.league}
                  </p>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}