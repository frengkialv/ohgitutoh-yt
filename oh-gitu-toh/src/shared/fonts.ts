import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';
import {loadFont as loadNunito} from '@remotion/google-fonts/Nunito';

// Loaded once; components reference the families by name:
// 'Poppins' (headlines) and 'Nunito' (body).
loadPoppins('normal', {weights: ['700', '800'], subsets: ['latin']});
loadNunito('normal', {weights: ['600', '700', '800'], subsets: ['latin']});
