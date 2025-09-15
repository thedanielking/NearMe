import "leaflet/dist/leaflet.css";
import { Marker, MapContainer, TileLayer, Popup } from "react-leaflet";
import { useOutletContext } from "react-router-dom";


function Profile() {
 
    const {currentBusiness} = useOutletContext();
    const{name, img, lat, lng, rating} = currentBusiness;
   

    return (
       <div className="space-y-10 px-5 lg:px-30">
                <div>
                    <h2 className="font-semibold text-lg">About Us</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione qui iste mollitia recusandae animi minima quo adipisci repellat! Dolores vel sequi dicta numquam vero esse voluptatum modi possimus tempore nobis. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, maiores corporis nihil fugiat voluptatem commodi cum magni expedita. Dolor cum quis assumenda possimus natus nam ad. Consequatur sequi quos libero. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Possimus eos beatae commodi hic voluptate iste veritatis itaque consectetur. Explicabo enim sint dolorem quod quo incidunt sunt ea corporis nisi? Excepturi! Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto vel quasi ipsum natus? Impedit similique iste perspiciatis voluptas iure architecto repellendus earum officiis explicabo, vel consequatur, officia velit, odit quas! Lorem, ipsum dolor sit amet consectetur adipisicing elit. Velit sint sit praesentium. Est molestias repellat incidunt sapiente, quidem ducimus eaque similique molestiae quisquam ad modi optio, qui, hic omnis nihil? Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit dolorem earum blanditiis harum id sapiente tempore illum nisi praesentium. Enim illum animi blanditiis exercitationem. Dolor fugit soluta rerum nihil autem.</p>
                </div>

                <div>
                    <h2 className="font-semibold text-lg">Gallery</h2>
                    <div className="flex flex-col lg:flex-row lg:items-start gap-2">
                        <div className="flex-4">
                                <img src={`.${img}`} alt={name} className="w-full object-cover" />
                        </div>
                        <div className="flex flex-wrap gap-2 flex-3">
                            <div className="lg:w-[270px]">
                                <img src={`.${img}`} alt={name} className="w-full object-cover" />
                            </div>
                            <div className="lg:w-[270px]">
                                <img src={`.${img}`} alt={name} className="w-full object-cover" />
                            </div>
                            <div className="lg:w-[270px]">
                                <img src={`.${img}`} alt={name} className="w-full object-cover" />
                            </div>
                            <div className="lg:w-[270px]">
                                <img src={`.${img}`} alt={name} className="w-full object-cover" />
                            </div>
                            <div className="lg:w-[270px]">
                                <img src={`.${img}`} alt={name} className="w-full object-cover" />
                            </div>
                            <div className="lg:w-[270px]">
                                <img src={`.${img}`} alt={name} className="w-full object-cover" />
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="font-semibold text-lg">Location</h2>
                    {lat && <ShopMap lat={lat} lng={lng} rating={rating} name={name} />}
                </div>

       </div>
    )
}

function ShopMap({lat, lng, rating, name}){
    return (
        <div className="w-4/5 h-[200px] lg:h-[400px] bg-[var(--clr--secondary--100)] m-auto">
              <MapContainer center={[lat,lng]} zoom={7} scrollWheelZoom={true} className="w-screen">
                      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"/>
                       <Marker position={[lat , lng]}>
                            <Popup className="bg-red-300">
                               <div className="flex gap-2 text-[10px]">
                                 <p>{rating} Rating</p>
                                <p className="font-bold">{name}</p>
                               </div>
                            </Popup>
                       </Marker>
                </MapContainer>
            </div>
    )
}

export default Profile
