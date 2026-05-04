import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const MAPBOX_TOKEN = "enter your token here";
mapboxgl.accessToken = MAPBOX_TOKEN;

function Orders() {

    const navigate = useNavigate();
    const controllerRef = useRef(null);
    const mapRef = useRef(null);
    const mapContainer = useRef(null);
    const markersRef = useRef([]);

    const [order, setOrder] = useState({
        pickupAddress: '',
        pickupCoords: null,
        deliveryAddress: '',
        coords: null,
    });

    const [distance, setDistance] = useState(0);
    const [pickupSuggestions, setPickupSuggestions] = useState([]);
    const [deliverySuggestions, setDeliverySuggestions] = useState([]);
    const [pickupSearchTerm, setPickupSearchTerm] = useState("");
    const [deliverySearchTerm, setDeliverySearchTerm] = useState("");

    // ================= MAP INIT =================
    useEffect(() => {
        mapRef.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v11',
            center: [31.2357, 30.0444],
            zoom: 10
        });

        setTimeout(() => {
            mapRef.current.resize();
        }, 500);

        return () => mapRef.current.remove();
    }, []);

const [step, setStep] = useState(0);

const [orderDetails, setOrderDetails] = useState({
    category: '',
    weight: '',
    description: '',
    payment: 'CASH'
});

const categories = ["Food", "Electronics", "Clothes", "Documents"];





const createOrder = async () => {
    try {

        const res = await fetch("http://localhost:8080/onlinedelivery/order/create", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                userId: localStorage.getItem("userId"),
                pickupAddress: order.pickupAddress,
                deliveryAddress: order.deliveryAddress,
                weight: orderDetails.weight,
                description: orderDetails.description,
                category: orderDetails.category,
                distance: distance
            })
        });

        const txt = await res.text();

        if (res.ok) {
            navigate("/my-orders");
        } else {
            alert(txt);
        }

    } catch (err) {
        console.error(err);
    }
};





const handleNext = () => {

    if (step === 0) {
        if (!order.pickupCoords || !order.coords) {
            alert("اختار العنوانين ❌");
            return;
        }
        setStep(1);
        return;
    }

    if (step === 1) {
        if (!orderDetails.weight || !orderDetails.category) {
            alert("كمل البيانات ❌");
            return;
        }
        createOrder();
    }
};

    // ================= AUTOCOMPLETE =================
    const getSuggestions = async (value, setFn) => {

        if (!value || value.length < 3) {
            setFn([]);
            return;
        }

        if (controllerRef.current) {
            controllerRef.current.abort();
        }

        controllerRef.current = new AbortController();

        try {
            const res = await fetch(
                `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(value)}.json?access_token=${MAPBOX_TOKEN}&limit=5&country=eg`,
                { signal: controllerRef.current.signal }
            );

            const data = await res.json();
            setFn(data.features || []);

        } catch (err) {
            if (err.name !== "AbortError") console.error(err);
        }
    };

    useEffect(() => {
        const t = setTimeout(() => {
            getSuggestions(pickupSearchTerm, setPickupSuggestions);
        }, 400);
        return () => clearTimeout(t);
    }, [pickupSearchTerm]);

    useEffect(() => {
        const t = setTimeout(() => {
            getSuggestions(deliverySearchTerm, setDeliverySuggestions);
        }, 400);
        return () => clearTimeout(t);
    }, [deliverySearchTerm]);

    // ================= DRAW ROUTE =================
    const drawRoute = async (from, to) => {

        const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${from[0]},${from[1]};${to[0]},${to[1]}?geometries=geojson&access_token=${MAPBOX_TOKEN}`;

        const res = await fetch(url);
        const data = await res.json();

        const route = data.routes[0].geometry;
        const dist = data.routes[0].distance / 1000;
        setDistance(dist);

        const map = mapRef.current;

        // remove old markers
        markersRef.current.forEach(m => m.remove());
        markersRef.current = [];

        // draw route
        if (map.getSource('route')) {
            map.getSource('route').setData({
                type: 'Feature',
                geometry: route
            });
        } else {
            map.addSource('route', {
                type: 'geojson',
                data: {
                    type: 'Feature',
                    geometry: route
                }
            });

            map.addLayer({
                id: 'route',
                type: 'line',
                source: 'route',
                paint: {
                    'line-color': '#ff7a00',
                    'line-width': 4
                }
            });
        }

        // markers
        markersRef.current.push(
            new mapboxgl.Marker({ color: "green" }).setLngLat(from).addTo(map),
            new mapboxgl.Marker({ color: "red" }).setLngLat(to).addTo(map)
        );

        map.fitBounds([from, to], { padding: 100 });
    };

    // ================= WHEN SELECT =================
    useEffect(() => {
        if (order.pickupCoords && order.coords) {
            drawRoute(order.pickupCoords, order.coords);
        }
    }, [order.pickupCoords, order.coords]);

    return (
        <div style={styles.wrapper}>
            <div className="container">
                <h2 style={styles.title}>Place Your Order</h2>
                <div style={styles.content}>
                    <div style={styles.formCard}>
                        {step === 0 && (
                            <>
                                {/* FROM */}
                                <input
                                    className="form-input"
                                    placeholder="From"
                                    value={order.pickupAddress}
                                    onChange={(e) => {
                                        const v = e.target.value;
                                        setOrder(prev => ({ ...prev, pickupAddress: v, pickupCoords: null }));
                                        setPickupSearchTerm(v);
                                    }}
                                />
                                {pickupSuggestions.map((s, i) => (
                                    <div key={i} onClick={() => {
                                        setOrder(prev => ({
                                            ...prev,
                                            pickupAddress: s.place_name,
                                            pickupCoords: s.center
                                        }));
                                        setPickupSuggestions([]);
                                    }}>{s.place_name}</div>
                                ))}
                                {/* TO */}
                                <input
                                    className="form-input"
                                    placeholder="To"
                                    value={order.deliveryAddress}
                                    onChange={(e) => {
                                        const v = e.target.value;
                                        setOrder(prev => ({ ...prev, deliveryAddress: v, coords: null }));
                                        setDeliverySearchTerm(v);
                                    }}
                                />
                                {deliverySuggestions.map((s, i) => (
                                    <div key={i} onClick={() => {
                                        setOrder(prev => ({
                                            ...prev,
                                            deliveryAddress: s.place_name,
                                            coords: s.center
                                        }));
                                        setDeliverySuggestions([]);
                                    }}>{s.place_name}</div>
                                ))}
                            </>
                        )}
                        {step === 1 && (
                            <>
                                <select
                                    className="form-input"
                                    value={orderDetails.category}
                                    onChange={(e) => setOrderDetails({ ...orderDetails, category: e.target.value })}
                                >
                                    <option>Select Category</option>
                                    {categories.map(c => (
                                        <option key={c}>{c}</option>
                                    ))}
                                </select>
                                <input
                                    className="form-input"
                                    placeholder="Weight (kg)"
                                    value={orderDetails.weight}
                                    onChange={(e) => setOrderDetails({ ...orderDetails, weight: e.target.value })}
                                />
                                <input
                                    className="form-input"
                                    placeholder="Description"
                                    value={orderDetails.description}
                                    onChange={(e) => setOrderDetails({ ...orderDetails, description: e.target.value })}
                                />
                                <div style={{ marginTop: "10px" }}>
                                    <p>Payment:</p>
                                    <button style={{ marginRight: "10px" }}>Cash</button>
                                    <button disabled>Visa (Soon)</button>
                                </div>
                            </>
                        )}
                        <button style={{ marginTop: 24, width: '100%', background: '#e8722a', color: '#fff', border: 'none', borderRadius: 6, padding: '12px 0', fontSize: 18, cursor: 'pointer' }} onClick={handleNext}>
                            {step === 0 ? "Next" : "Confirm Order"}
                        </button>
                    </div>
                    <div style={styles.sidebar}>
                        <p>From: {order.pickupAddress || "-"}</p>
                        <p>To: {order.deliveryAddress || "-"}</p>
                        <p>{distance.toFixed(2)} km</p>
                        {step === 1 && (
                            <>
                                <p>Category: {orderDetails.category || '-'}</p>
                                <p>Weight: {orderDetails.weight || '-'} kg</p>
                                <p>Description: {orderDetails.description || '-'}</p>
                            </>
                        )}
                    </div>
                </div>
                <div
                    ref={mapContainer}
                    style={{
                        height: "350px",
                        marginTop: "20px",
                        borderRadius: "10px"
                    }}
                />
            </div>
        </div>
    );
}

const styles = {
    wrapper: {
        padding: '100px 0 60px',
        background: 'var(--gradient-bg)',
        minHeight: '100vh',
    },
    title: {
        fontSize: '2rem',
        marginBottom: '20px'
    },
    content: {
        display: 'grid',
        gridTemplateColumns: '1fr 340px',
        gap: '24px',
    },
    formCard: {
        padding: '20px',
        background: '#1a1f5a',
        borderRadius: '10px'
    },
    sidebar: {
        padding: '20px',
        background: '#1a1f5a',
        borderRadius: '10px'
    }
};

export default Orders;