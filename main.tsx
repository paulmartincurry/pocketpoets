// Entry point for running outside Playground. Loads the bundled styles,
// then hands off to the original Playground entry file untouched.
import './styles.css';
import { startAnalytics } from './analytics';
import './index.tsx';

startAnalytics();
