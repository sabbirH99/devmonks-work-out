import "./Hero.css"
import hero_image from "../../assets/images/hero/hero.jpg"
import truck from "../../assets/icons/truck.svg"

function Hero() {
    return (
        <header className="hero">
            <div className="section-padding">
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-eyebrow">New season - Up to 30% off</div>
                        <h1 className="hero-heading">Upgrade the way you live, shop & play.</h1>
                        <p>Discover thoughtfully designed electronics, fashion and home essentials. Premium quality, fair prices and free delivery on orders over $75.</p>
                        <div className="button-group">
                            <div className="button-container">
                                <a href="#" className="button-primary">Explore Collection</a>
                            </div>
                            <div className="button-container">
                                <a href="#" className="button-secondary">Learn More</a>
                            </div>

                            <div className="hero-stats_wrapper">
                                <div className="hero-stats_item">
                                    <div className="hero-stats_number">50k+</div>
                                    <div className="hero-stats_text">Happy Customer</div>
                                </div>
                                <div className="hero-stats_item">
                                    <div className="hero-stats_number">5.9/5</div>
                                    <div className="hero-stats_text">Average rating</div>
                                </div>
                                <div className="hero-stats_item">
                                    <div className="hero-stats_number">30 days</div>
                                    <div className="hero-stats_text">Free returns</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="hero_image_wrapper">
                        <img src={hero_image} alt="" />
                        <div className="free-shipping-badge">
                            <img src={truck} alt="" />
                            <div className="free-shipping-badge_texts">
                                <div>Free shipping</div>
                                <div>On orders over $75</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Hero;