import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { Product } from './Product';

vi.mock('axios');

describe('Product component', () => {
    
    let product 
    let loadCart

  beforeEach(() => {
    product = {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image: "images/products/the-beatles-abbey-road.jpg",
    name: "The Beatles – Abbey Road",
    rating: {
      stars: 4.5,
      count: 87
    },
    priceCents: 3499,
    keywords: ["rock", "vinyl", "1969"]
  };

  loadCart= vi.fn()
  })


    it('displays the product details correctly', ()=> {


        render(<Product product={product} loadCart={loadCart}/>);

        expect(
            screen.getByText('The Beatles – Abbey Road')
            ).toBeInTheDocument();

        expect(
            screen.getByText('$34.99')
        ).toBeInTheDocument();

        expect(
            screen.getByTestId('product-image')

        
        ).toHaveAttribute('src', 'images/products/the-beatles-abbey-road.jpg');

        expect(
            screen.getByTestId('product-rating-stars-image')
        ).toHaveAttribute('src', 'images/ratings/rating-45.png')

        expect(
            screen.getByText('87')
        ).toBeInTheDocument();
    });



    it('adds a product to the cart', async ()=> {

        render(<Product product={product} loadCart={loadCart}/>);

        const user = userEvent.setup();
        const addToCartButton = screen.getByTestId('add-to-cart-button')
        await user.click(addToCartButton);

        expect(axios.post).toHaveBeenCalledWith(
            '/api/cart-items', 
            {
                productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity: 1
            }
        );

        expect(loadCart).toHaveBeenCalled();

    })
})