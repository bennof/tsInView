import './index.css'
import "katex/dist/katex.min.css";
import { InView } from './islands/inview.entry.tsx';
import { easy_mount } from './shared/utils.ts'


easy_mount('tsInView', InView);