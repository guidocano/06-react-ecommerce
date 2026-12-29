import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import axios from 'axios';
import { HomePage } from './HomePage';

vi.mock('axios')

describe('HomePage component', ()=> {
    let loadCart;

    beforeEach(()=> {
        loadCart = vi.fn();

        axios.get.mockImplementation(async (urlPath)=> {
            if (urlPath === '/api/products') {
                return {
                    data: [{
                    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                    image: "images/products/the-beatles-abbey-road.jpg",
                    name: "The Beatles – Abbey Road",
                    rating: {
                    stars: 4.5,
                    count: 87
                    },
                    priceCents: 3499,
                    keywords: ["rock", "vinyl", "1969"]
                },
                {
                    id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
                    image: "images/products/pink-floyd-the-dark-side-of-the-moon.jpg",
                    name: "Pink Floyd – The Dark Side of the Moon",
                    rating: {
                    stars: 4,
                    count: 127
                    },
                    priceCents: 3299,
                    keywords: ["sports", "basketballs"]
                }]
                }
            }
        });
    })

    it('displays the products correct', async ()=>{
        render(<MemoryRouter>
                    <HomePage cart={[]} loardCart={loadCart}/>
            </MemoryRouter>);

        const productContainers = await screen.findAllByTestId('product-container');
        expect(productContainers.length).toBe(2);

        expect(
        within(productContainers[0]).
            getByText('The Beatles – Abbey Road')
        ).toBeInTheDocument();

        expect(
        within(productContainers[1]).
            getByText('Pink Floyd – The Dark Side of the Moon')
        ).toBeInTheDocument();
    });
})