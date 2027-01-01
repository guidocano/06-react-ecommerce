import dayjs from "dayjs";
import axios from "axios"
import { Link, useParams} from "react-router"
import { useEffect, useState } from "react"
import { Header } from "../components/Header"
import "./TrackingPage.css"

export function TrackingPage( {cart}) {

    const { orderId, productId } = useParams()
    const [ orderData, setOrderData ] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(`/api/orders/${orderId}?expand=products`);
            setOrderData(response.data);
        }
        fetchData()
    }, [orderId]
    )

    if (!orderData) {
        return null
    }

    const orderProduct = orderData.products.find((orderProduct) => {
        return orderProduct.productId === productId
    })

    const orderTotalTime = orderProduct.estimatedDeliveryTimeMs - orderData.orderTimeMs
    const orderPassedTime = Date.now() - orderData.orderTimeMs
    const progressPercent = Math.min(orderPassedTime / orderTotalTime * 100, 100)

 

    return (
        <>
            <title>Tracking</title>
            <Header cart={cart}/>

            <div className="tracking-page">
            <div className="order-tracking">
                <Link className="back-to-orders-link link-primary" to="/orders">
                View all orders
                </Link>

                <div className="delivery-date">
                Arriving on {dayjs(orderProduct.estimatedDeliveryTimeMs).format("dddd, MMMM D")}
                </div>


                <div className="product-info">
                {orderProduct.product.name}
                </div>

                <div className="product-info">
                Quantity: {orderProduct.quantity}
                </div>

                <img className="product-image" src={orderProduct.product.image} />

                <div className="progress-labels-container">
                <div className={`progress-label ${progressPercent < 50? "current-status" : ""}`}>
                    Preparing
                </div>
                <div className={`progress-label ${progressPercent >= 50 && progressPercent < 100 ? "current-status" : ""} `}>
                    Shipped
                </div>
                <div className={`progress-label ${progressPercent === 100 ? "current-status" : ""} `}>
                    Delivered
                </div>
                </div>

                <div className="progress-bar-container">
                <div className="progress-bar" style={{width: `${progressPercent}%`}}></div>
                </div>
            </div>
            </div>
        </>
    )
}