import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadNunito} from '@remotion/google-fonts/Nunito';

// Loaded once; components reference the families by name:
// 'Playfair Display' (headlines) and 'Nunito' (body).
loadPlayfair('normal', {weights: ['700', '900'], subsets: ['latin']});
loadPlayfair('italic', {weights: ['400'], subsets: ['latin']});
loadNunito('normal', {weights: ['400', '600', '800'], subsets: ['latin']});
