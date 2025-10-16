import imgFacebook from '../../assets/facebook.png';
import imgTwitter from '../../assets/twitter.png';
import imgInstagram from '../../assets/instagram.png';
import imgYoutube from '../../assets/youtube.png';
import './Footer.css'; 

const Footer = () => {
    return (
        <footer>
            <div className="containerFooter">
                <div className="containerfooters">
                    <h4>Síguenos</h4>
                    <div className="social-media">
                        <a href="#"><img src={imgFacebook} alt="Facebook" className="social-icon" /></a>
                        <a href="#"><img src={imgTwitter} alt="Twitter" className="social-icon" /></a>
                        <a href="#"><img src={imgInstagram} alt="Instagram" className="social-icon" /></a>
                        <a href="#"><img src={imgYoutube} alt="YouTube" className="social-icon" /></a>
                    </div>
                </div>
                
                <div className="containerfooters">
                    <h4>Nosotros</h4>
                    <ul>
                        <li><a href="#">Conócenos</a></li>
                        <li><a href="#">Responsabilidad social</a></li>
                        <li><a href="#">Nuestras tiendas</a></li>
                    </ul>
                </div>

                <div className="containerfooters">
                    <h4>Atención al cliente</h4>
                    <ul>
                        <li><a href="#">Atención al cliente</a></li>
                        <li><a href="#">Horarios de atención</a></li>
                        <li><a href="#">Preguntas frecuentes</a></li>
                    </ul>
                </div>
                
                <div className="containerfooters">
                    <h4>Políticas y condiciones</h4>
                    <ul>
                        <li><a href="#">Políticas de datos personales</a></li>
                        <li><a href="#">Condición de promociones</a></li>
                        <li><a href="#">Términos y condiciones</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;