import '../styles/home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Section 1: Our Story */}
      <section className="story-section">
        <div className="story-content">
          <h2>Our Story</h2>
          <p>
            Welcome to Pizzeria, where passion meets tradition. Since 2017, we've been 
            crafting authentic pizzas with the finest ingredients. Our commitment to quality 
            and taste has made us a favorite among pizza lovers. Every pizza we make is a 
            testament to our dedication to excellence and customer satisfaction.
          </p>
        </div>
      </section>

      {/* Section 2: Ingredients */}
      <section className="ingredients-section">
        <div className="section-content">
          <div className="section-image left">
            <div className="placeholder-image">🍅</div>
          </div>
          <div className="section-text right">
            <h2>Ingredients</h2>
            <p>
              We source only the freshest and finest ingredients from around the world. 
              Our suppliers are carefully selected to ensure that every ingredient meets our 
              high standards of quality. From authentic Italian tomatoes to premium mozzarella, 
              we spare no effort in bringing you the best pizza experience possible. Each topping 
              is hand-selected and prepared with care to ensure maximum flavor and freshness.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Our Chefs */}
      <section className="chefs-section">
        <div className="section-content">
          <div className="section-text left">
            <h2>Our Chefs</h2>
            <p>
              Our team of expert chefs brings decades of combined experience in Italian cuisine. 
              Each chef is trained in traditional pizza-making techniques and is passionate about 
              creating unforgettable culinary experiences. They work tirelessly in our kitchen to 
              ensure that every pizza is perfectly crafted, from the dough preparation to the final 
              presentation. Your satisfaction is our greatest reward.
            </p>
          </div>
          <div className="section-image right">
            <div className="placeholder-image">👨‍🍳</div>
          </div>
        </div>
      </section>

      {/* Section 4: Delivery */}
      <section className="delivery-section">
        <div className="delivery-content">
          <div className="delivery-icon">⏱️</div>
          <p className="delivery-text">45 min delivery</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <p>Copyrights © 2017 Pizzeria. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
