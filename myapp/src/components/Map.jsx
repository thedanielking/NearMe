import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react"
import { Marker, MapContainer, TileLayer, Popup } from "react-leaflet";
import PopupDetails from "./PopupDetails";


 export default function Map(){

  

  const [businesses, setBusinesses] = useState([{}]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(function(){
    async function fetchWards(){
      try{
        setIsLoading(true)
        const response = await fetch("http://localhost:8000/businesses");
        const data = await response.json();
        setIsLoading(false)
        setBusinesses(data);
      // console.log(data)
      }catch(error){
        console.log(error.message)
      }
    }
    fetchWards();
  },[])


  // console.log(wards.map(i=> i.Longitude)) 

  const mapPosition = [4.8242, 7.0336];






  return (
    <div className="max-w-screen h-[400px] lg:h-[500px] bg-[var(--clr--secondary--100)]">
      {isLoading ? "Loading" :<MapContainer center={mapPosition} zoom={15} scrollWheelZoom={true} className="w-screen">
              <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"/>
                  {businesses.map((business)=> (
                      <Marker position={[business.lat, business.lng]} key={business.id}>
                        <Popup>
                          <PopupDetails business={business} />
                        </Popup>
                      </Marker>
                  ))}                    
      </MapContainer>}
    </div>
    )
 }

 






























