import './App.css';
import React from "react";
import GroceryList from './React_Files1/question1';
import Car from './React_Files1/question2';
import Phone from './React_Files1/question3';
import SweetsList from './React_Files1/question4';
import Electronics from './React_Files1/question5';
import CanteenMenu from './React_Files1/question6';
import JuiceList from './React_Files1/question7';
import Restaurant from './React_Files1/question8';
import TempleList from './React_Files1/question9';
import TailorShop from './React_Files1/question10';

import Fruits from './React_Files2/question1';
import TelevisionManager from './React_Files2/question2';
import MarriageForm from './React_Files2/question3';
import AccessoriesForm from './React_Files2/question4a';
import BakingItemManager from './React_Files2/question4b';
import Main from './React_Files2/question5';
import MovieForm from './React_Files2/question6';
import MainComponent from './React_Files2/question7';
import MainApp from './React_Files2/question8';




function App() {
  const groceriesItems = ["Rice", "Wheat", "Sugar", "Milk", "Oil"];

  return (
    <div className="App">


{ /* Question1 */}   
      <div>
        {/* Passing grocery items as prop */}
        <GroceryList items={groceriesItems} />
      </div>
<br></br>
<br></br>




{ /* Question2 */}  
      <div>
        <Car brand="Toyota" model="Fortuner" color="Black" year="2022" />
      </div>
<br></br>
<br></br>




{ /* Question3 */}  
      <div>
        <Phone />
      </div>
<br></br>
<br></br>



{ /* Question4 */}  
      <div>
        <SweetsList />
      </div>
<br></br>
<br></br>



{ /* Question5 */}  
      <div>
        <Electronics />
      </div>
<br></br>
<br></br>

{ /* Question6 */}  
    <div>
      <CanteenMenu />
    </div>

<br></br>
<br></br>


{ /* Question7 */} 
 <div>
      <JuiceList />
    </div>

<br></br>
<br></br>



{ /* Question8 */}  
    <div>
      <Restaurant />
    </div>
<br></br>
<br></br>



{ /* Question9 */}  
<div >
      <TempleList />
    </div>

<br></br>
<br></br>

{ /* Question10 */}  
<div >
      <TailorShop />
    </div>

<br></br>
<br></br>


{ /* Question11 */} 
<div>
      <Fruits />
</div>
<br></br>
<br></br>



{ /* Question12 */}  
<div >
      <TelevisionManager />
    </div>
<br></br>
<br></br>


{ /* Question13 */}  
<div >
      <MarriageForm />
    </div>
<br></br>
<br></br>



{ /* Question14a */}  
<div>
      <AccessoriesForm />
    </div>


{ /* Question14b */}  
<div>
      <BakingItemManager />
    </div>
<br></br>
<br></br>



{ /* Question15 */}  
<div>
    <Main/>
</div>

<br></br>
<br></br>



{ /* Question16 */}  
<div>
    <MovieForm/>
</div>
<br></br>
<br></br>



{ /* Question17 */}  
<div>
    <MainComponent/>
</div>


<br></br>
<br></br>


{ /* Question18 */}  
<div>
    <MainApp/>
</div>






    </div>
  );
}

export default App;

