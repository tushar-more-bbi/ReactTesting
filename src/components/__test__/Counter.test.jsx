import { render,screen } from '@testing-library/react';
import '@testing-library/jest-dom'
import '@testing-library/user-event'
import { Counter } from '../Counter';
import userEvent from '@testing-library/user-event';
import { fireEvent } from '@testing-library/react';



describe('Counter Components Testing', () => {

    test('render the text area', () => {
        // console.log(render(<Counter />));
        const { getByPlaceholderText } = render(<Counter />);
        const textArea = getByPlaceholderText('Type or paste your text');
        expect(textArea).toBeTruthy();
    })

    test('Test The Character Length Element', () => {
       const { getByTestId } = render(<Counter />);
       const charLength = getByTestId('charLength');
       expect(charLength.innerHTML).toBe('Character: 0');
    })

    test("Test The word length element", () => {
        render(<Counter />);
        const wordLength = screen.getByText('Word: 0');
        expect(wordLength).toBeInTheDocument();

    })

    test('user event on text area & update result', () => {
      render(<Counter />)
      const textArea = screen.getByTestId('textArea');
      const charLength = screen.getByTestId('charLength');
      const wordLength = screen.getByTestId('wordLength');
      const clearBtn = screen.getByTestId('clearBtn');
       
      userEvent.type(textArea,'Tushar');
      expect(charLength.innerHTML).toBe('Character: 6');
      expect(wordLength.innerHTML).toBe('Word: 1');

      
      fireEvent.click(clearBtn);
      render(<Counter />)
      expect(charLength.innerHTML).toBe('Character: 0');
      expect(wordLength.innerHTML).toBe('Word: 0');


    })

})

