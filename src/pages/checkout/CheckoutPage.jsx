import axios from 'axios';
import { useState, useEffect } from 'react';
import { CheckoutHeader } from './CheckoutHeader';
import './CheckoutPage.css';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';





export function CheckoutPage({ cart , loadCart}) {

    const [deliveryOptions, setdDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);

    useEffect(() => {
        
        const fetchCheckout = async() => {
          let response = await  axios.get(
            '/api/delivery-options?expand=estimatedDeliveryTime'
        )
           
                setdDeliveryOptions(response.data)
         

         response = await axios.get('/api/payment-summary')
            
                setPaymentSummary(response.data)
          
        }

        fetchCheckout();
    }, [])

    return (
        <>
            <title>Checkout</title>
            <CheckoutHeader />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
               <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart}/>
                    <PaymentSummary paymentSummary={paymentSummary}/>
                </div>
            </div>
        </>
    );
}