import { Header } from "../../components/Header"
import { Link } from "react-router"

export function TrackingNotFound ({cart}) {
    return (
            <>
                <title>Order not found</title>
                <Header cart={cart} />
                <div className="tracking-page">
                    <div className="order-tracking">
                        <div className="delivery-date">
                            Order not found
                        </div>
                        <Link className="back-to-orders-link link-primary" to="/orders">
                            View all orders
                        </Link>
                    </div>
                </div>
            </>
    )

}