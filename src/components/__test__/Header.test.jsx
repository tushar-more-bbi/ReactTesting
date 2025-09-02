import { Header } from "../Header";
import { render, screen } from '@testing-library/react';

describe('Testing header component', () => {

    test('header text', () => {
        render(<Header heading={'Word Counter'} />);
        const headerText = screen.getByTestId('heading');
        expect(headerText.innerHTML).toBe('Word Counter');
    })

    test('Sub-header text', () => {
        render(<Header subHeading={'tushar'} />);
        const subheadertext = screen.getByTestId('subHeading');
        expect(subheadertext.innerHTML).toBe('tushar');
    }
    )


}) 