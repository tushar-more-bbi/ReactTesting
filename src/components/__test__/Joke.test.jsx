import { Joke } from '../Joke';
import {render,screen,waitFor} from '@testing-library/react'

describe('Testing Joke Component', () => {

    test('api text', async () => {
      
        render(<Joke />);
        const apiText = screen.getByTestId('jokeHeadline');
        await waitFor(() => {expect(apiText.innerHTML).toBeTruthy()});
    })
})