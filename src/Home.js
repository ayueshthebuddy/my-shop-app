import React from "react";
import "./Home.css"
import Product from "./Product";
function Home() {
    return(
        <div>
            <div className="home">
                <div className="home__container">
                    <img src="https://st5.depositphotos.com/18433260/70197/i/450/depositphotos_701976084-stock-photo-commerce-online-shopping-concept-digital.jpg" alt="" className="home__image" />
               <div className="home__row">
              
                <Product
                id="1"
                title="Luious Vitton Premium bag[Black]"
                price={19.99}
                rating={5}
                image="https://i.pinimg.com/originals/43/1c/c5/431cc58b651d7f77ba520ef6784999d4.jpg"

                />
                
                 <Product
                  id="2"
                title="BAJAJ Minor 1000 Watts Radiant Room Heater"
                price={23.88}
                rating={4}
                image="https://rukminim2.flixcart.com/image/612/612/xif0q/room-heater/q/v/u/minor-1000-watts-radiant-room-heater-steel-bajaj-1000-original-imahg3pazajpewcf.jpeg?q=70"
                
                />
                

               </div>
                
                 <div className="home__row">
                   
                     <Product
                      id="3"
                title="Digital Smart clock Back Light "
                price={20.49}
                rating={3}
                image="https://m.media-amazon.com/images/I/51oLzuUTmmL.jpg"
                     />
                     
                      <Product
                       id="4"
                title="Dove Beauty Bar Soap"
                price={9.99}
                rating={4}
                image="https://m.media-amazon.com/images/I/613nQN7LXrL.jpg"
                />
                      
                       <Product
                        id="5"
                title="Lenovo IdeaPad Slim 3"
                price={149.99}
                rating={4.1}
                image="https://assets.aboutamazon.com/dims4/default/82b4954/2147483647/strip/true/crop/1280x720+0+0/resize/1280x720!/quality/90/?url=https://amazon-blogs-brightspot.s3.amazonaws.com/5b/5c/2da7bd954b55aafd8e212df234e1/lenovo-ideapad.jpg"
                      
                
                
                />
                      
               </div>
                
                 <div className="home__row">
                    <Product
                      id="6"
                title="LG 108cm (43) Smart FHD TV (LR5600), AI Processor Gen6, Active HDR"
                price={299.99}
                rating={4}
                image="https://www.lg.com/content/dam/channel/wcms/in/images/tvs/43lm5650pta_atr_eail_in_c/gallery/43LM5650PTA-DZ-02.jpg"
                
                /></div>
              
                </div>

            </div>

        </div>
    )
}

export default Home