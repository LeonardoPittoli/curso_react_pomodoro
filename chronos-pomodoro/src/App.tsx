import { TimerIcon } from 'lucide-react';
import { Heading } from './components/Heading';
import './styles/global.css';
import './styles/theme.css';

export function App() {
  return (
    <>
      <Heading>
        Chronos
        <button>
          <TimerIcon />
        </button>
      </Heading>
      <p>
        lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
      </p>
    </>
  );
}
