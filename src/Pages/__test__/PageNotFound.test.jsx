import { PageNotFound } from "../PageNotFound";
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom';

describe('Testing PageNotFound Component', () => {

    test('Test pagenot found text', () => {
        render(<PageNotFound />, { wrapper: BrowserRouter });
        const pageNotFoundText = screen.getByTestId('pnfText');
        expect(pageNotFoundText.innerHTML).toBe('Oops - Page Not Found!');
    })

})