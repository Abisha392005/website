
import { useState } from "react";
import {CartContext} from"./createContexxt";


export const CartProvider=({children})=>{
    const[cart,setCart]=useState([]);

    const addToCart=(item)=>{
       
            const exist=cart.find((x)=>x.id===item.id);
            if(exist){
              
                 return setCart((cart).map((x)=>
                    x.id===item.id?{...x,quantity:x.quantity+1} :x
                ));
            }else{
                
                 return setCart([...cart,{...item,quantity:1}]);
                
            }
            
       
                
    };
       
    const increase=(id)=>{
        setCart(
            cart.map((x)=>
                x.id===id?{...x,quantity:x.quantity+1}:x
            )
        );
    };
    const decrease=(id)=>{
        setCart(
            cart.map((x)=>
              x.id===id && x.quantity>1
              ?{...x,quantity:x.quantity-1}:x
            )
        );
    };
    const removeItem=(id)=>{
        setCart(cart.filter((x)=>x.id!==id));
    };
    return(
        <CartContext.Provider
        value={{cart,addToCart,increase,decrease,removeItem}}>
            {children}
        </CartContext.Provider>
    );
};